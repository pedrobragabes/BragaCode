import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { sendContactEmail } from "@/lib/mail";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const MAX_TRACKED_CLIENTS = 5_000;
const MAX_BODY_BYTES = 16_000;
const MIN_FILL_MS = 2_000;

const ipBuckets = new Map<string, { count: number; resetAt: number }>();

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
} as const;

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status, headers: NO_STORE_HEADERS });
}

function getClientIp(request: NextRequest): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }

  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipBuckets.get(ip);

  if (entry && now <= entry.resetAt) {
    if (entry.count >= RATE_MAX_REQUESTS) {
      return true;
    }
    entry.count += 1;
    return false;
  }

  if (ipBuckets.size >= MAX_TRACKED_CLIENTS) {
    for (const [key, bucket] of ipBuckets) {
      if (now > bucket.resetAt) {
        ipBuckets.delete(key);
      }
    }
    if (ipBuckets.size >= MAX_TRACKED_CLIENTS) {
      return true;
    }
  }

  ipBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
  return false;
}

async function readBoundedJson(
  request: NextRequest,
): Promise<
  { status: "ok"; data: unknown } | { status: "tooLarge" } | { status: "invalid" }
> {
  const reader = request.body?.getReader();
  if (!reader) return { status: "invalid" };

  const decoder = new TextDecoder();
  let totalBytes = 0;
  let text = "";

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > MAX_BODY_BYTES) {
        await reader.cancel();
        return { status: "tooLarge" };
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    return { status: "ok", data: JSON.parse(text) as unknown };
  } catch {
    return { status: "invalid" };
  } finally {
    reader.releaseLock();
  }
}

async function verifyTurnstile(
  token: string | undefined,
  ip: string,
): Promise<"ok" | "invalid" | "unavailable"> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();

  if (!secret) {
    return siteKey ? "invalid" : "ok";
  }
  if (!token) {
    return "invalid";
  }

  const formBody = new URLSearchParams({ secret, response: token });
  if (ip !== "unknown") {
    formBody.set("remoteip", ip);
  }

  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: formBody,
        signal: AbortSignal.timeout(5_000),
      },
    );
    if (!response.ok) return "unavailable";
    const result = (await response.json()) as { success?: boolean };
    return result.success === true ? "ok" : "invalid";
  } catch {
    return "unavailable";
  }
}

export async function POST(request: NextRequest) {
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return jsonResponse({ ok: false, message: "Origem não permitida." }, 403);
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, message: "Requisição muito grande." }, 413);
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return jsonResponse(
      {
        ok: false,
        message:
          "Muitas tentativas em sequência. Aguarde alguns minutos ou chame direto no WhatsApp.",
      },
      429,
    );
  }

  const bodyResult = await readBoundedJson(request);
  if (bodyResult.status === "tooLarge") {
    return jsonResponse({ ok: false, message: "Requisição muito grande." }, 413);
  }
  if (bodyResult.status === "invalid") {
    return jsonResponse(
      { ok: false, message: "Formato de dados inválido." },
      400,
    );
  }

  const body = bodyResult.data;

  // Honeypot: descarta silenciosamente envios automatizados sem disparar e-mail
  if (
    body &&
    typeof body === "object" &&
    "website" in body &&
    typeof (body as { website?: unknown }).website === "string" &&
    (body as { website: string }).website.trim().length > 0
  ) {
    return jsonResponse({
      ok: true,
      mode: "email",
      message: "Mensagem recebida.",
    });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return jsonResponse(
      {
        ok: false,
        message: "Verifique os campos destacados e tente novamente.",
        fieldErrors,
      },
      400,
    );
  }

  const {
    name,
    email,
    whatsapp,
    service,
    message,
    startedAt,
    turnstileToken,
    submissionId,
  } = parsed.data;

  if (
    typeof startedAt === "number" &&
    startedAt > 0 &&
    Date.now() - startedAt < MIN_FILL_MS
  ) {
    return jsonResponse(
      {
        ok: false,
        message: "Envio muito rápido. Revise sua mensagem e tente novamente.",
      },
      400,
    );
  }

  const turnstileStatus = await verifyTurnstile(turnstileToken, ip);
  if (turnstileStatus === "invalid") {
    return jsonResponse(
      {
        ok: false,
        message: "Confirme a verificação de segurança antes de enviar.",
      },
      400,
    );
  }
  if (turnstileStatus === "unavailable") {
    return jsonResponse(
      {
        ok: false,
        mode: "error",
        message:
          "A verificação de segurança está indisponível agora. Tente novamente ou envie pelo WhatsApp.",
      },
      502,
    );
  }

  const mailResult = await sendContactEmail({
    name,
    email,
    whatsapp: whatsapp || undefined,
    service,
    message,
    submissionId,
  });

  if (mailResult.sent) {
    return jsonResponse({
      ok: true,
      mode: "email",
      message:
        "Mensagem enviada. Recebi seu contato e retorno em breve por e-mail ou WhatsApp.",
    });
  }

  // Nunca simula envio bem-sucedido quando o provedor de e-mail não está configurado
  if (mailResult.reason === "unconfigured") {
    return jsonResponse(
      {
        ok: false,
        mode: "unconfigured",
        message:
          "O envio automático por e-mail ainda não foi ativado neste ambiente. Sua mensagem foi validada e você pode enviá-la agora pelo WhatsApp.",
      },
      503,
    );
  }

  return jsonResponse(
    {
      ok: false,
      mode: "error",
      message:
        "Não foi possível enviar o e-mail agora. Você pode enviar essa mesma mensagem pelo WhatsApp.",
    },
    502,
  );
}
