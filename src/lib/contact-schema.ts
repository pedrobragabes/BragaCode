import { z } from "zod";

export const SERVICE_OPTIONS = [
  "Site profissional",
  "Loja virtual ou catálogo",
  "Sistema ou integração",
  "Automação ou WhatsApp",
  "Ainda não sei — preciso de orientação",
  "Outro projeto",
] as const;

export function resolveServiceOption(param?: string | null): string {
  if (!param) return SERVICE_OPTIONS[0];
  const normalized = param.trim().toLowerCase();

  if (
    normalized === "orientacao" ||
    normalized.includes("orienta") ||
    normalized.includes("não sei") ||
    normalized.includes("nao sei")
  ) {
    return "Ainda não sei — preciso de orientação";
  }

  const exact = SERVICE_OPTIONS.find(
    (option) => option.toLowerCase() === normalized,
  );
  if (exact) return exact;

  if (normalized.includes("site")) return "Site profissional";
  if (
    normalized.includes("loja") ||
    normalized.includes("catálogo") ||
    normalized.includes("catalogo")
  ) {
    return "Loja virtual ou catálogo";
  }
  if (normalized.includes("sistema") || normalized.includes("integra")) {
    return "Sistema ou integração";
  }
  if (normalized.includes("automa") || normalized.includes("whatsapp")) {
    return "Automação ou WhatsApp";
  }

  return SERVICE_OPTIONS[0];
}

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe seu nome (mínimo 2 caracteres).")
    .max(80, "Nome muito longo."),
  email: z
    .string()
    .trim()
    .email("Informe um e-mail válido para retorno.")
    .max(120, "E-mail muito longo."),
  whatsapp: z
    .string()
    .trim()
    .max(30, "Número muito longo.")
    .optional()
    .or(z.literal("")),
  service: z.string().trim().min(2, "Selecione um tipo de serviço.").max(80),
  message: z
    .string()
    .trim()
    .min(10, "Conte um pouco sobre o que você precisa (mínimo 10 caracteres).")
    .max(2000, "Mensagem muito longa (máximo 2000 caracteres)."),
  consent: z.boolean().refine((value) => value === true, {
    message: "Confirme o consentimento para que possamos responder ao seu contato.",
  }),
  website: z.string().max(0).optional().or(z.literal("")),
  startedAt: z.number().finite().nonnegative().optional(),
  turnstileToken: z.string().trim().max(4096).optional(),
  submissionId: z.string().uuid().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
