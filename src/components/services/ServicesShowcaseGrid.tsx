"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ServiceVisualFrame } from "@/components/services/ServiceVisuals";
import { getWhatsAppUrl } from "@/data/company";
import { services } from "@/data/services";

export function ServicesShowcaseGrid() {
  const [openSlugs, setOpenSlugs] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  // Ao chegar via âncora (ex.: /servicos#lojas-virtuais), expande automaticamente o serviço correspondente
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      const match = services.some((s) => s.slug === hash);
      if (match) {
        setOpenSlugs((prev) => ({ ...prev, [hash]: true }));
      }
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const toggle = (slug: string) => {
    setOpenSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-7">
      {services.map((service, index) => {
        const isOpen = Boolean(openSlugs[service.slug]);
        const panelId = `service-deliverables-${service.slug}`;

        return (
          <Reveal key={service.slug} delay={index * 0.04}>
            <article
              id={service.slug}
              className="group scroll-mt-28 flex flex-col rounded-2xl border border-white/[0.08] bg-[#0b0f17]/75 p-5 sm:p-6 transition-colors duration-300 hover:border-white/[0.16]"
            >
              <button
                type="button"
                onClick={() => toggle(service.slug)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="block w-full text-left rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <ServiceVisualFrame slug={service.slug} />
              </button>

              <div className="mt-5">
                <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  {service.title}
                </h2>
                <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#cbd5e1]">
                  {service.summary}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-4 text-sm">
                <button
                  type="button"
                  onClick={() => toggle(service.slug)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="inline-flex items-center gap-1.5 font-medium text-white transition hover:text-[#38bdf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                >
                  <span>{isOpen ? "Ocultar entregas" : "Ver entregas"}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#0a7bff] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Quando recolhido, oferece acesso direto; quando expandido, o CTA principal fica ao fim do checklist para evitar duplicação */}
                {!isOpen && (
                  <a
                    href={getWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/cta inline-flex items-center gap-1.5 text-[#cbd5e1] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                  >
                    <span>Falar no WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4 text-[#0a7bff] transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                  </a>
                )}
              </div>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 space-y-5">
                      <ul className="space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#e2e8f0]"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0a7bff]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                          href={getWhatsAppUrl(service.whatsappMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/wa inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#07090d] transition hover:bg-[#0a7bff] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                        >
                          <span>Solicitar pelo WhatsApp</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/wa:translate-x-0.5 group-hover/wa:-translate-y-0.5" />
                        </a>

                        <Link
                          href={`/contato?servico=${encodeURIComponent(service.contactOption)}`}
                          className="group/form inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition hover:border-white/35 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                        >
                          <span>Usar formulário</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/form:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
