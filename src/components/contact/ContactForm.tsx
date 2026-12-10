"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Script from "next/script";
import { ArrowUpRight, CheckCircle2, Info, Loader2 } from "lucide-react";
import { trackContactSubmission } from "@/components/analytics/AnalyticsEvents";
import { getWhatsAppUrl } from "@/data/company";
import { resolveServiceOption, SERVICE_OPTIONS } from "@/lib/contact-schema";

type FormState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "unconfigured"; message: string; whatsappHref: string }
  | {
      status: "error";
      message: string;
      fieldErrors?: Record<string, string>;
      whatsappHref?: string;
    };

type TurnstileApi = {
  render(
    container: HTMLElement,
    options: {
      sitekey: string;
      theme: "dark";
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    },
  ): string;
  reset(widgetId: string): void;
  remove(widgetId: string): void;
};

function getTurnstile(): TurnstileApi | undefined {
  return (window as Window & { turnstile?: TurnstileApi }).turnstile;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const servicoParam = searchParams.get("servico");
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const service = selectedService ?? resolveServiceOption(servicoParam);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [turnstileReady, setTurnstileReady] = useState(false);
  const [state, setState] = useState<FormState>({ status: "idle" });

  const startedAtRef = useRef<number>(0);
  const submissionIdRef = useRef<string>("");
  const turnstileTokenRef = useRef<string>("");
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetRef = useRef<string | null>(null);

  useEffect(() => {
    const turnstile = getTurnstile();
    if (
      !turnstileReady ||
      !turnstile ||
      !turnstileContainerRef.current ||
      !turnstileSiteKey
    ) {
      return;
    }

    const widgetId = turnstile.render(turnstileContainerRef.current, {
      sitekey: turnstileSiteKey,
      theme: "dark",
      callback: (token) => {
        turnstileTokenRef.current = token;
      },
      "expired-callback": () => {
        turnstileTokenRef.current = "";
      },
      "error-callback": () => {
        turnstileTokenRef.current = "";
      },
    });
    turnstileWidgetRef.current = widgetId;

    return () => {
      turnstile.remove(widgetId);
      turnstileWidgetRef.current = null;
      turnstileTokenRef.current = "";
    };
  }, [turnstileReady, turnstileSiteKey]);

  function markInteractionStart() {
    if (startedAtRef.current === 0) {
      startedAtRef.current = Date.now();
    }
  }

  function buildWhatsAppFallback() {
    const composed = [
      `Olá! Me chamo ${name || "um visitante"} e vim pelo site da BragaCode.`,
      `Assunto: ${service}`,
      email ? `E-mail: ${email}` : "",
      whatsapp ? `WhatsApp: ${whatsapp}` : "",
      "",
      message ? `Detalhes: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return getWhatsAppUrl(composed);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ status: "submitting" });

    if (!submissionIdRef.current && typeof crypto !== "undefined" && "randomUUID" in crypto) {
      submissionIdRef.current = crypto.randomUUID();
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          whatsapp,
          service,
          message,
          consent,
          website,
          startedAt: startedAtRef.current,
          turnstileToken: turnstileTokenRef.current || undefined,
          submissionId: submissionIdRef.current || undefined,
        }),
      });

      const data = await response.json();
      const whatsappHref = buildWhatsAppFallback();

      if (response.ok && data.ok) {
        trackContactSubmission("/contato", service);
        setState({
          status: "success",
          message: data.message,
        });
        setName("");
        setEmail("");
        setWhatsapp("");
        setMessage("");
        setConsent(false);
        startedAtRef.current = 0;
        submissionIdRef.current = "";
        return;
      }

      if (data.mode === "unconfigured") {
        setState({
          status: "unconfigured",
          message: data.message,
          whatsappHref,
        });
        return;
      }

      setState({
        status: "error",
        message:
          data.message ||
          "Não foi possível enviar agora. Você pode falar comigo pelo WhatsApp.",
        fieldErrors: data.fieldErrors,
        whatsappHref,
      });
    } catch {
      setState({
        status: "error",
        message:
          "Erro de conexão ao enviar. Você pode enviar essa mensagem pelo WhatsApp.",
        whatsappHref: buildWhatsAppFallback(),
      });
    } finally {
      if (turnstileWidgetRef.current !== null) {
        getTurnstile()?.reset(turnstileWidgetRef.current);
        turnstileTokenRef.current = "";
      }
    }
  }

  const fieldErrors = state.status === "error" ? state.fieldErrors : undefined;

  return (
    <form
      onSubmit={handleSubmit}
      onFocusCapture={markInteractionStart}
      onPointerDown={markInteractionStart}
      noValidate
      className="rounded-xl border border-white/[0.11] bg-[#0d1117] p-6 sm:p-8 space-y-5"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Não preencha este campo</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-xs font-medium text-[#cbd5e1]"
          >
            Nome *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(fieldErrors?.name)}
            aria-describedby={fieldErrors?.name ? "contact-name-error" : undefined}
            placeholder="Seu nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-white/15 bg-[#07090d] px-4 py-3 text-sm text-white placeholder:text-[#64748b] outline-none transition focus:border-[#38bdf8] focus:ring-2 focus:ring-[#0a7bff]/25"
          />
          {fieldErrors?.name && (
            <p id="contact-name-error" className="mt-1.5 text-xs text-rose-300">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-xs font-medium text-[#cbd5e1]"
          >
            E-mail *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(fieldErrors?.email)}
            aria-describedby={
              fieldErrors?.email ? "contact-email-error" : undefined
            }
            placeholder="voce@empresa.com.br"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-white/15 bg-[#07090d] px-4 py-3 text-sm text-white placeholder:text-[#64748b] outline-none transition focus:border-[#38bdf8] focus:ring-2 focus:ring-[#0a7bff]/25"
          />
          {fieldErrors?.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs text-rose-300">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-whatsapp"
            className="mb-2 block text-xs font-medium text-[#cbd5e1]"
          >
            WhatsApp (opcional)
          </label>
          <input
            id="contact-whatsapp"
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            placeholder="(16) 99999-9999"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            className="w-full rounded-lg border border-white/15 bg-[#07090d] px-4 py-3 text-sm text-white placeholder:text-[#64748b] outline-none transition focus:border-[#38bdf8] focus:ring-2 focus:ring-[#0a7bff]/25"
          />
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="mb-2 block text-xs font-medium text-[#cbd5e1]"
          >
            Serviço *
          </label>
          <select
            id="contact-service"
            name="service"
            value={service}
            onChange={(e) => setSelectedService(e.target.value)}
            className="w-full rounded-lg border border-white/15 bg-[#07090d] px-4 py-3 text-sm text-white outline-none transition focus:border-[#38bdf8] focus:ring-2 focus:ring-[#0a7bff]/25"
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option} className="bg-[#0d1117]">
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-2 block text-xs font-medium text-[#cbd5e1]"
        >
          Mensagem *
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          aria-invalid={Boolean(fieldErrors?.message)}
          aria-describedby={
            fieldErrors?.message ? "contact-message-error" : undefined
          }
          placeholder="Conte o que sua empresa precisa resolver..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full resize-y rounded-lg border border-white/15 bg-[#07090d] px-4 py-3 text-sm text-white placeholder:text-[#64748b] outline-none transition focus:border-[#38bdf8] focus:ring-2 focus:ring-[#0a7bff]/25"
        />
        {fieldErrors?.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs text-rose-300">
            {fieldErrors.message}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            id="contact-consent"
            name="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={Boolean(fieldErrors?.consent)}
            aria-describedby={
              fieldErrors?.consent ? "contact-consent-error" : undefined
            }
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/25 bg-[#07090d] accent-[#0a7bff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          />
          <span className="text-xs leading-relaxed text-[#94a3b8]">
            Concordo com o uso destes dados para retorno do meu contato, conforme
            a{" "}
            <Link
              href="/politica-de-privacidade"
              className="text-[#cbd5e1] underline underline-offset-2 transition hover:text-white"
            >
              Política de Privacidade
            </Link>
            . *
          </span>
        </label>
        {fieldErrors?.consent && (
          <p id="contact-consent-error" className="mt-1.5 text-xs text-rose-300">
            {fieldErrors.consent}
          </p>
        )}
      </div>

      {turnstileSiteKey && (
        <div>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            strategy="afterInteractive"
            onReady={() => setTurnstileReady(true)}
          />
          <div ref={turnstileContainerRef} className="min-h-[65px]" />
        </div>
      )}

      {state.status === "success" && (
        <div
          role="status"
          className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-100"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <p>{state.message}</p>
          </div>
        </div>
      )}

      {state.status === "unconfigured" && (
        <div
          role="status"
          className="rounded-lg border border-sky-400/30 bg-sky-500/10 p-4 text-sm text-slate-100 space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
            <p>{state.message}</p>
          </div>

          <a
            href={state.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-white px-4 py-2 text-xs font-semibold text-[#07090d] transition hover:bg-[#0a7bff] hover:text-white"
          >
            <span>Enviar mensagem pelo WhatsApp</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}

      {state.status === "error" && (
        <div
          role="alert"
          className="rounded-lg border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-100 space-y-3"
        >
          <p>{state.message}</p>
          {state.whatsappHref && !state.fieldErrors && (
            <a
              href={state.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              <span>Enviar pelo WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={state.status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#07090d] transition hover:bg-[#0a7bff] hover:text-white disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
      >
        {state.status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Enviando...</span>
          </>
        ) : (
          <span>Enviar mensagem</span>
        )}
      </button>
    </form>
  );
}
