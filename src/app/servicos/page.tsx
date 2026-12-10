import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { CtaCardSection } from "@/components/sections/CtaCardSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { ServicesShowcaseGrid } from "@/components/services/ServicesShowcaseGrid";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Serviços",
  description:
    "Sites profissionais, lojas virtuais e catálogos, sistemas e integrações, automações e WhatsApp.",
  path: "/servicos",
});

export default function ServicosPage() {
  return (
    <div>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Serviços", path: "/servicos" },
        ])}
      />
      <section className="border-b border-white/[0.08] pt-28 pb-12 sm:pt-36 sm:pb-14">
        <div className="mx-auto max-w-6xl xl:max-w-[1320px] 2xl:max-w-[1440px] px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl">
              Serviços
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#cbd5e1] sm:text-xl">
              Sites profissionais, lojas virtuais, sistemas sob medida e automações.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl xl:max-w-[1320px] 2xl:max-w-[1440px] px-5 sm:px-8">
          <ServicesShowcaseGrid />
        </div>
      </section>

      <CtaCardSection
        description="Não sabe qual serviço precisa? Conte o que sua empresa precisa resolver."
        contactHref="/contato?servico=orientacao"
        contactLabel="Pedir orientação"
      />
    </div>
  );
}
