import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { company } from "@/data/company";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Termos de Uso",
  description:
    "Condições de uso do site institucional e portfólio comercial da BragaCode.",
  path: "/termos-de-uso",
});

const sections = [
  { id: "finalidade", number: "01", label: "Finalidade" },
  { id: "conteudo", number: "02", label: "Propriedade intelectual" },
  { id: "propostas", number: "03", label: "Orçamentos" },
  { id: "uso", number: "04", label: "Uso aceitável" },
  { id: "links", number: "05", label: "Links externos" },
  { id: "responsabilidade", number: "06", label: "Responsabilidade" },
  { id: "contato", number: "07", label: "Contato" },
] as const;

export default function TermosDeUsoPage() {
  return (
    <article className="pb-24">
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Termos de Uso", path: "/termos-de-uso" },
        ])}
      />

      <section className="border-b border-white/[0.08] pt-28 pb-14 sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-5xl 2xl:max-w-[1200px] px-5 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-[#cbd5e1] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Voltar ao início</span>
          </Link>

          <Reveal className="mt-8 max-w-3xl space-y-4">
            <p className="font-mono text-xs text-[#94a3b8]">
              Atualizados em dezembro de 2026
            </p>
            <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Termos de Uso
            </h1>
            <p className="text-base leading-relaxed text-[#cbd5e1] sm:text-lg">
              Condições para navegar pelo conteúdo, consultar projetos e entrar em
              contato pelo site da {company.name}.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pt-14 sm:pt-20">
        <div className="mx-auto max-w-5xl 2xl:max-w-[1200px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <nav
                aria-label="Seções dos Termos de Uso"
                className="lg:sticky lg:top-28 space-y-2"
              >
                <p className="text-xs font-medium text-[#94a3b8] pb-2">
                  Nesta página
                </p>
                {sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block py-1 text-sm text-[#cbd5e1] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                  >
                    <span className="font-mono text-xs text-[#64748b] mr-2">
                      {section.number}
                    </span>
                    {section.label}
                  </a>
                ))}
              </nav>
            </aside>

            <div className="lg:col-span-9 space-y-12 text-sm sm:text-base leading-relaxed text-[#cbd5e1]">
              <section id="finalidade" className="scroll-mt-28 space-y-3">
                <p className="font-mono text-xs text-[#38bdf8]">01</p>
                <h2 className="font-display text-2xl font-semibold text-white">
                  Finalidade do site
                </h2>
                <p>
                  Este site tem finalidade institucional e comercial: apresentar a{" "}
                  <strong className="text-white">{company.name}</strong>, os
                  serviços de desenvolvimento de software prestados por{" "}
                  {company.founder} e projetos selecionados para portfólio.
                </p>
                <p>
                  O acesso ao site ou o envio de mensagem pelo formulário ou
                  WhatsApp não constitui, por si só, contrato de prestação de
                  serviços.
                </p>
              </section>

              <section
                id="conteudo"
                className="scroll-mt-28 space-y-3 border-t border-white/[0.08] pt-10"
              >
                <p className="font-mono text-xs text-[#38bdf8]">02</p>
                <h2 className="font-display text-2xl font-semibold text-white">
                  Conteúdo e propriedade intelectual
                </h2>
                <p>
                  A marca BragaCode, textos, layout, ilustrações de interface e
                  código próprio deste site são protegidos pela legislação de
                  propriedade intelectual.
                </p>
                <p>
                  Nomes, logotipos, marcas e produtos de clientes ou tecnologias
                  mencionadas nos projetos pertencem aos seus respectivos titulares
                  e são apresentados em caráter demonstrativo de portfólio.
                </p>
              </section>

              <section
                id="propostas"
                className="scroll-mt-28 space-y-3 border-t border-white/[0.08] pt-10"
              >
                <p className="font-mono text-xs text-[#38bdf8]">03</p>
                <h2 className="font-display text-2xl font-semibold text-white">
                  Orçamentos e contratação
                </h2>
                <p>
                  As descrições de serviços exibidas neste site têm caráter
                  informativo. Escopo detalhado, prazos, valores, licenciamento ou
                  cessão de código, garantias e suporte são formalizados apenas em
                  proposta comercial ou contrato aprovado pelas partes.
                </p>
              </section>

              <section
                id="uso"
                className="scroll-mt-28 space-y-3 border-t border-white/[0.08] pt-10"
              >
                <p className="font-mono text-xs text-[#38bdf8]">04</p>
                <h2 className="font-display text-2xl font-semibold text-white">
                  Uso aceitável
                </h2>
                <p>
                  Ao utilizar este site, você concorda em não tentar comprometer
                  sua disponibilidade, explorar vulnerabilidades, enviar spam
                  automatizado ou transmitir conteúdo ilícito por meio do
                  formulário de contato. Solicitações abusivas podem ser
                  bloqueadas automaticamente.
                </p>
              </section>

              <section
                id="links"
                className="scroll-mt-28 space-y-3 border-t border-white/[0.08] pt-10"
              >
                <p className="font-mono text-xs text-[#38bdf8]">05</p>
                <h2 className="font-display text-2xl font-semibold text-white">
                  Links e serviços de terceiros
                </h2>
                <p>
                  Links para WhatsApp, GitHub, LinkedIn e sites de projetos
                  direcionam para ambientes administrados por terceiros, sujeitos
                  aos seus próprios termos e políticas de privacidade.
                </p>
              </section>

              <section
                id="responsabilidade"
                className="scroll-mt-28 space-y-3 border-t border-white/[0.08] pt-10"
              >
                <p className="font-mono text-xs text-[#38bdf8]">06</p>
                <h2 className="font-display text-2xl font-semibold text-white">
                  Disponibilidade e responsabilidade
                </h2>
                <p>
                  Mantemos esforços contínuos para conservar as informações
                  precisas e o site acessível, sem garantia de operação
                  ininterrupta ou isenta de manutenções programadas.
                </p>
              </section>

              <section
                id="contato"
                className="scroll-mt-28 space-y-3 border-t border-white/[0.08] pt-10"
              >
                <p className="font-mono text-xs text-[#38bdf8]">07</p>
                <h2 className="font-display text-2xl font-semibold text-white">
                  Contato e alterações
                </h2>
                <p>
                  Dúvidas sobre estes Termos de Uso podem ser enviadas para{" "}
                  <a
                    href={`mailto:${company.email}`}
                    className="text-[#38bdf8] underline underline-offset-4 hover:text-white"
                  >
                    {company.email}
                  </a>
                  . Consulte também nossa{" "}
                  <Link
                    href="/politica-de-privacidade"
                    className="text-[#38bdf8] underline underline-offset-4 hover:text-white"
                  >
                    Política de Privacidade
                  </Link>
                  .
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
