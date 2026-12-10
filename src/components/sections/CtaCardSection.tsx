"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { getWhatsAppUrl } from "@/data/company";

type CtaCardSectionProps = {
  description?: string;
  contactHref?: string;
  contactLabel?: string;
};

export function CtaCardSection({
  description = "Fale sobre o que você precisa desenvolver ou integrar para a sua empresa.",
  contactHref = "/contato",
  contactLabel = "Enviar mensagem",
}: CtaCardSectionProps) {
  return (
    <section className="border-t border-white/[0.08] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl xl:max-w-[1320px] 2xl:max-w-[1440px] px-5 sm:px-8">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              Vamos conversar.
            </h2>
            <p className="text-base leading-relaxed text-[#cbd5e1] sm:text-lg">
              {description}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row shrink-0">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#07090d] transition hover:bg-[#0a7bff] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span>Falar no WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <Link
              href={contactHref}
              className="group inline-flex items-center justify-center gap-2 rounded-lg border border-white/18 px-6 py-3.5 text-sm font-medium text-white transition hover:border-white/40 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span>{contactLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
