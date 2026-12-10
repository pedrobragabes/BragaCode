import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { company } from "@/data/company";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Política de Privacidade",
  description:
    "Saiba quais dados a BragaCode recebe pelo site, para que são usados e como solicitar acesso, correção ou exclusão.",
  path: "/politica-de-privacidade",
});

const sections = [
  { id: "responsavel", number: "01", label: "Responsável" },
  { id: "dados", number: "02", label: "Dados recebidos" },
  { id: "uso", number: "03", label: "Finalidade" },
  { id: "compartilhamento", number: "04", label: "Fornecedores" },
  { id: "retencao", number: "05", label: "Retenção" },
  { id: "direitos", number: "06", label: "Seus direitos" },
  { id: "seguranca", number: "07", label: "Segurança" },
] as const;

export default function PoliticaDePrivacidadePage() {
  return (
    <article className="pb-24">
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Política de Privacidade", path: "/politica-de-privacidade" },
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
              Atualizada em dezembro de 2026
            </p>
            <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              Política de Privacidade
            </h1>
            <p className="text-base leading-relaxed text-[#cbd5e1] sm:text-lg">
              Explicação direta sobre os dados enviados pelo formulário de contato
              e os recursos técnicos utilizados para operar este site.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pt-14 sm:pt-20">
        <div className="mx-auto max-w-5xl 2xl:max-w-[1200px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <nav
                aria-label="Seções da Política de Privacidade"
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
              <section id="responsavel" className="scroll-mt-28 space-y-3">
                <p className="font-mono text-xs text-[#38bdf8]">01</p>
                <h2 className="font-display text-2xl font-semibold text-white">
                  Responsável pelo tratamento
                </h2>
                <p>
                  A <strong className="text-white">{company.name}</strong>, operação
                  de desenvolvimento de software fundada por {company.founder}, é
                  responsável pelos dados pessoais enviados diretamente por meio
                  deste site.
                </p>
                <p>
                  O canal de contato para solicitações relacionadas à privacidade é{" "}
                  <a
                    href={`mailto:${company.email}`}
                    className="text-[#38bdf8] underline underline-offset-4 hover:text-white"
                  >
                    {company.email}
                  </a>
                  .
                </p>
              </section>

              <section
                id="dados"
                className="scroll-mt-28 space-y-3 border-t border-white/[0.08] pt-10"
              >
                <p className="font-mono text-xs text-[#38bdf8]">02</p>
                <h2 className="font-display text-2xl font-semibold text-white">
                  Dados que podem ser recebidos
                </h2>
                <p>
                  Ao preencher o formulário de contato, você informa nome, e-mail,
                  WhatsApp (opcional), tipo de serviço desejado e a descrição do
                  projeto.
                </p>
                <p>
                  Para proteger o site contra spam e abuso, o servidor também pode
                  processar metadados técnicos estritamente necessários, como
                  endereço IP, horário de envio e resultado de verificação antispam
                  quando ativada.
                </p>
                <p className="text-[#94a3b8]">
                  Não envie senhas, credenciais de acesso, dados bancários ou
                  informações sensíveis de terceiros pelo formulário público.
                </p>
              </section>

              <section
                id="uso"
                className="scroll-mt-28 space-y-3 border-t border-white/[0.08] pt-10"
              >
                <p className="font-mono text-xs text-[#38bdf8]">03</p>
                <h2 className="font-display text-2xl font-semibold text-white">
                  Finalidade e base legal
                </h2>
                <p>
                  Os dados informados são utilizados exclusivamente para responder
                  à sua mensagem, compreender a demanda comercial, elaborar uma
                  proposta solicitada e proteger o formulário contra envios
                  automatizados abusivos.
                </p>
                <p>
                  O tratamento ocorre com base no seu consentimento e na execução
                  de procedimentos preliminares relacionados a eventual contrato de
                  prestação de serviços, nos termos da Lei Geral de Proteção de
                  Dados (LGPD — Lei nº 13.709/2018).
                </p>
              </section>

              <section
                id="compartilhamento"
                className="scroll-mt-28 space-y-3 border-t border-white/[0.08] pt-10"
              >
                <p className="font-mono text-xs text-[#38bdf8]">04</p>
                <h2 className="font-display text-2xl font-semibold text-white">
                  Fornecedores e compartilhamento
                </h2>
                <p>
                  A BragaCode não vende nem cede dados pessoais a terceiros para
                  fins de publicidade. Os dados do formulário podem trafegar por
                  provedores técnicos essenciais à operação do site, como
                  hospedagem web, serviço de envio de e-mail transacional (Resend)
                  e verificação antispam (Cloudflare Turnstile), quando configurados.
                </p>
                <p>
                  Quando uma ferramenta de análise de audiência estiver ativa
                  (como Plausible ou Google Analytics), são medidos apenas acessos
                  e eventos agregados de navegação — sem envio de nome, e-mail,
                  telefone ou conteúdo da mensagem.
                </p>
              </section>

              <section
                id="retencao"
                className="scroll-mt-28 space-y-3 border-t border-white/[0.08] pt-10"
              >
                <p className="font-mono text-xs text-[#38bdf8]">05</p>
                <h2 className="font-display text-2xl font-semibold text-white">
                  Retenção e exclusão
                </h2>
                <p>
                  As mensagens recebidas são mantidas pelo período necessário para
                  responder ao contato, conduzir eventual negociação e cumprir
                  obrigações legais ou regulatórias aplicáveis. Contatos sem
                  continuidade comercial são revisados e excluídos periodicamente.
                </p>
              </section>

              <section
                id="direitos"
                className="scroll-mt-28 space-y-3 border-t border-white/[0.08] pt-10"
              >
                <p className="font-mono text-xs text-[#38bdf8]">06</p>
                <h2 className="font-display text-2xl font-semibold text-white">
                  Seus direitos
                </h2>
                <p>
                  Você pode solicitar confirmação da existência de tratamento,
                  acesso aos dados, correção de informações incompletas ou
                  desatualizadas, revogação do consentimento ou eliminação dos
                  dados fornecidos.
                </p>
                <p>
                  Para exercer esses direitos, envie um e-mail para{" "}
                  <a
                    href={`mailto:${company.email}`}
                    className="text-[#38bdf8] underline underline-offset-4 hover:text-white"
                  >
                    {company.email}
                  </a>
                  . Podemos solicitar confirmação básica de identidade antes de
                  atender ao pedido.
                </p>
              </section>

              <section
                id="seguranca"
                className="scroll-mt-28 space-y-3 border-t border-white/[0.08] pt-10"
              >
                <p className="font-mono text-xs text-[#38bdf8]">07</p>
                <h2 className="font-display text-2xl font-semibold text-white">
                  Segurança e atualizações
                </h2>
                <p>
                  Adotamos medidas técnicas compatíveis com a natureza dos dados
                  recebidos, incluindo conexão HTTPS, validação no servidor,
                  limitação de envios e proteção de credenciais em variáveis de
                  ambiente.
                </p>
                <p>
                  Esta política pode ser atualizada quando houver alterações nos
                  serviços, integrações ou estrutura societária. A data no topo da
                  página indica a versão vigente.
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
