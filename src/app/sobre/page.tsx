import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { TechLogosGrid } from "@/components/about/TechLogos";
import { Reveal } from "@/components/motion/Reveal";
import { CtaCardSection } from "@/components/sections/CtaCardSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { company, getWhatsAppUrl } from "@/data/company";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Sobre",
  description:
    "Conheça a BragaCode e Pedro Braga — empresa de desenvolvimento de software em Boa Esperança do Sul, SP.",
  path: "/sobre",
});

export default function SobrePage() {
  return (
    <div>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Sobre", path: "/sobre" },
        ])}
      />
      {/* Abertura objetiva da empresa */}
      <section className="border-b border-white/[0.08] pt-28 pb-12 sm:pt-36 sm:pb-14">
        <div className="mx-auto max-w-6xl xl:max-w-[1320px] 2xl:max-w-[1440px] px-5 sm:px-8">
          <Reveal className="max-w-3xl space-y-4">
            <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl">
              {company.name}
            </h1>
            <p className="text-base leading-relaxed text-[#d5dde8] sm:text-xl">
              Empresa de desenvolvimento de software localizada em Boa Esperança
              do Sul, São Paulo, com atendimento remoto para todo o Brasil.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Quem está por trás */}
      <section className="border-b border-white/[0.08] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl xl:max-w-[1320px] 2xl:max-w-[1440px] px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                  {company.founder}
                </h2>
                <p className="mt-1.5 text-sm sm:text-base text-[#b8c4d4]">
                  {company.role}
                </p>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-[#d5dde8] sm:text-lg">
                <p>
                  Desenvolvo sites, lojas virtuais, sistemas personalizados e
                  automações.
                </p>
                <p>
                  Além dos projetos para empresas, mantenho o JoysticKnights,
                  portal próprio no ar desde 2020.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.1] pt-5 text-sm text-[#cbd5e1]">
                <span>Engenharia de Computação · UNIVESP</span>
                <span aria-hidden="true" className="hidden sm:inline text-white/25">
                  ·
                </span>
                <span>Inglês C1 (EF SET)</span>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-1">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#07090d] transition hover:bg-[#0a7bff] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <span>Falar no WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={company.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-sm font-medium text-[#d5dde8] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={company.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-sm font-medium text-[#d5dde8] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={company.links.personalSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-sm font-medium text-[#d5dde8] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                >
                  <span>Portfólio pessoal</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-5">
              <div className="mx-auto max-w-sm overflow-hidden rounded-xl border border-white/[0.11] bg-[#0d1117]">
                <Image
                  src="/images/pedro-braga.jpg"
                  alt="Pedro Braga, fundador da BragaCode"
                  width={900}
                  height={900}
                  priority
                  className="aspect-square w-full object-cover object-top"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Tecnologias */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl xl:max-w-[1320px] 2xl:max-w-[1440px] px-5 sm:px-8 space-y-7">
          <Reveal>
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
              Tecnologias
            </h2>
          </Reveal>

          <TechLogosGrid />
        </div>
      </section>

      <CtaCardSection />
    </div>
  );
}
