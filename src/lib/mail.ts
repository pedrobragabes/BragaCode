import { Resend } from "resend";

export type ContactEmailPayload = {
  name: string;
  email: string;
  whatsapp?: string;
  service: string;
  message: string;
  submissionId?: string;
};

export type SendMailResult =
  | { sent: true; id?: string }
  | { sent: false; reason: "unconfigured" | "provider_error" };

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getRecipients(): string[] {
  const raw =
    process.env.CONTACT_TO_EMAILS ||
    process.env.CONTACT_TO_EMAIL ||
    "contato@bragacode.dev,pedrobraga855@gmail.com";

  return raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export async function sendContactEmail(
  payload: ContactEmailPayload,
): Promise<SendMailResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();

  if (!apiKey) {
    return { sent: false, reason: "unconfigured" };
  }

  const from =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "BragaCode <contato@bragacode.dev>";
  const to = getRecipients();

  const resend = new Resend(apiKey);

  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeWhatsapp = payload.whatsapp
    ? escapeHtml(payload.whatsapp)
    : "Não informado";
  const safeService = escapeHtml(payload.service);
  const safeMessage = escapeHtml(payload.message).replaceAll("\n", "<br />");

  const textBody = [
    "Novo contato pelo site BragaCode",
    "--------------------------------",
    `Nome: ${payload.name}`,
    `E-mail: ${payload.email}`,
    `WhatsApp: ${payload.whatsapp || "Não informado"}`,
    `Serviço: ${payload.service}`,
    "",
    "Mensagem:",
    payload.message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #040a14; color: #f8fafc; padding: 32px; border-radius: 12px;">
      <div style="max-width: 560px; margin: 0 auto; background: #0b1629; border: 1px solid #1e293b; border-radius: 12px; padding: 28px;">
        <p style="margin: 0 0 8px; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #38bdf8;">BragaCode · Novo Lead</p>
        <h1 style="margin: 0 0 20px; font-size: 20px; color: #ffffff;">Novo pedido de contato</h1>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr>
            <td style="padding: 8px 0; color: #94a3b8; width: 110px;">Nome</td>
            <td style="padding: 8px 0; color: #f8fafc; font-weight: 600;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94a3b8;">E-mail</td>
            <td style="padding: 8px 0; color: #f8fafc;"><a href="mailto:${safeEmail}" style="color: #38bdf8;">${safeEmail}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94a3b8;">WhatsApp</td>
            <td style="padding: 8px 0; color: #f8fafc;">${safeWhatsapp}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #94a3b8;">Serviço</td>
            <td style="padding: 8px 0; color: #f8fafc;">${safeService}</td>
          </tr>
        </table>
        <div style="background: #040a14; border: 1px solid #1e293b; border-radius: 8px; padding: 16px; color: #e2e8f0; line-height: 1.6;">
          ${safeMessage}
        </div>
        <p style="margin: 20px 0 0; font-size: 12px; color: #64748b;">
          Basta clicar em <strong>Responder</strong> para falar diretamente com ${safeName}.
        </p>
      </div>
    </div>
  `;

  try {
    const { data, error } = await resend.emails.send(
      {
        from,
        to,
        replyTo: payload.email,
        subject: `[BragaCode] ${payload.service} — ${payload.name}`,
        text: textBody,
        html: htmlBody,
      },
      payload.submissionId
        ? { idempotencyKey: `contact/${payload.submissionId}` }
        : undefined,
    );

    if (error) {
      console.error("[contact] Erro Resend:", error.message);
      return { sent: false, reason: "provider_error" };
    }

    return { sent: true, id: data?.id };
  } catch (error) {
    console.error("[contact] Falha inesperada ao enviar e-mail:", error);
    return { sent: false, reason: "provider_error" };
  }
}
