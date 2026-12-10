import { Suspense } from "react";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { company, getWhatsAppUrl } from "@/data/company";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contato",
  description:
    "Fale com a BragaCode pelo WhatsApp ou envie uma mensagem pelo formulário.",
  path: "/contato",
});

export default function ContatoPage() {
  return (
    <div className="pb-24">
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Contato", path: "/contato" },
        ])}
      />
      <section className="border-b border-white/[0.08] pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-6xl 2xl:max-w-[1360px] px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl">
              Contato
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#cbd5e1] sm:text-xl">
              Chame diretamente pelo WhatsApp ou envie uma mensagem pelo formulário.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pt-14 sm:pt-20">
        <div className="mx-auto max-w-6xl 2xl:max-w-[1360px] px-5 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-5 space-y-10">
              <div className="border-t border-white/[0.11] pt-6 space-y-2">
                <p className="text-xs font-medium text-[#94a3b8]">WhatsApp</p>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 font-display text-2xl font-semibold text-white transition hover:text-[#38bdf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                >
                  <span>{company.phoneDisplay}</span>
                  <ArrowUpRight className="h-5 w-5 text-[#0a7bff] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              <div className="border-t border-white/[0.11] pt-6 space-y-2">
                <p className="text-xs font-medium text-[#94a3b8]">E-mail</p>
                <a
                  href={`mailto:${company.email}`}
                  className="block font-display text-xl font-medium text-white transition hover:text-[#38bdf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                >
                  {company.email}
                </a>
              </div>

              <div className="border-t border-white/[0.11] pt-6 space-y-1.5">
                <p className="text-xs font-medium text-[#94a3b8]">Localização</p>
                <p className="text-sm font-medium text-white">{company.location}</p>
                <p className="text-sm text-[#cbd5e1]">{company.serviceArea}</p>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-[460px] rounded-xl border border-white/[0.11] bg-[#0d1117]" />
                }
              >
                <ContactForm />
              </Suspense>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
