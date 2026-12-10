"use client";

import {
  ArrowRight,
  Check,
  Globe,
  MessageCircle,
  RefreshCw,
  ShoppingBag,
  SlidersHorizontal,
} from "lucide-react";

type ServiceVisualProps = {
  slug: string;
};

const FRAME_CLASSES =
  "relative flex h-[206px] sm:h-[220px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.1] bg-[#0a0f18] p-4 sm:p-5 transition-colors duration-300 group-hover:border-white/[0.22]";

function IllustrativeFooter() {
  return (
    <div className="flex justify-end pt-1.5">
      <span className="text-[10px] tracking-wide text-[#8c99ab]">
        Exemplo ilustrativo
      </span>
    </div>
  );
}

export function ServiceVisualFrame({ slug }: ServiceVisualProps) {
  if (slug === "sites-profissionais") {
    return (
      <div
        aria-label="Exemplo ilustrativo de composição de site em computador e celular"
        className={FRAME_CLASSES}
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="ml-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#a8b3c2]">
              <Globe className="h-3 w-3 text-[#38bdf8]" />
              <span>Desktop e celular</span>
            </span>
          </div>
          <span className="font-mono text-[10px] text-[#38bdf8]">
            Responsivo
          </span>
        </div>

        {/* Composição desktop + celular sobreposto */}
        <div className="relative my-auto flex items-end gap-3 pt-3">
          {/* Quadro desktop */}
          <div className="flex-1 rounded-lg border border-white/[0.09] bg-[#0f1623] p-3 transition-transform duration-300 group-hover:translate-x-0.5">
            <div className="flex items-center justify-between border-b border-white/[0.07] pb-2">
              <span className="h-2 w-14 rounded-sm bg-white/25" />
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-7 rounded-sm bg-white/15" />
                <span className="h-1.5 w-7 rounded-sm bg-white/15" />
                <span className="h-1.5 w-9 rounded-sm bg-[#0a7bff]/60" />
              </div>
            </div>

            <div className="mt-3 grid grid-cols-12 items-center gap-2.5">
              <div className="col-span-7 space-y-2">
                <div className="h-2.5 w-4/5 rounded-sm bg-white/75" />
                <div className="h-1.5 w-full rounded-sm bg-white/20" />
                <div className="h-1.5 w-2/3 rounded-sm bg-white/15" />
                <div className="flex gap-1.5 pt-1">
                  <span className="h-4 w-14 rounded bg-[#0a7bff]/85" />
                  <span className="h-4 w-12 rounded border border-white/15 bg-white/[0.03]" />
                </div>
              </div>
              <div className="col-span-5 grid gap-1.5">
                <div className="h-9 rounded border border-white/[0.08] bg-white/[0.03]" />
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="h-5 rounded border border-white/[0.07] bg-white/[0.02]" />
                  <div className="h-5 rounded border border-[#0a7bff]/25 bg-[#0a7bff]/[0.08]" />
                </div>
              </div>
            </div>
          </div>

          {/* Miniatura celular */}
          <div className="w-[74px] sm:w-[82px] shrink-0 rounded-xl border border-white/[0.16] bg-[#0b111c] p-2 shadow-[0_14px_30px_rgba(0,0,0,0.55)] transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:border-[#0a7bff]/45">
            <div className="mx-auto mb-2 h-1 w-6 rounded-full bg-white/20" />
            <div className="space-y-1.5">
              <div className="h-2 w-4/5 rounded-sm bg-white/70" />
              <div className="h-1.5 w-full rounded-sm bg-white/20" />
              <div className="h-3.5 w-full rounded bg-[#0a7bff]/80" />
              <div className="grid grid-cols-2 gap-1 pt-0.5">
                <div className="h-6 rounded border border-white/[0.08] bg-white/[0.03]" />
                <div className="h-6 rounded border border-white/[0.08] bg-white/[0.03]" />
              </div>
            </div>
          </div>
        </div>

        <IllustrativeFooter />
      </div>
    );
  }

  if (slug === "lojas-virtuais") {
    return (
      <div
        aria-label="Exemplo ilustrativo de loja virtual com catálogo de produtos e estoque"
        className={FRAME_CLASSES}
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
          <div className="flex items-center gap-2 text-[11px] font-medium text-[#e2e8f0]">
            <ShoppingBag className="h-3.5 w-3.5 text-[#0a7bff]" />
            <span>Catálogo e pedidos</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>Estoque ativo</span>
          </span>
        </div>

        <div className="my-auto space-y-2.5 pt-3">
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Produto A", status: "Em estoque" },
              { label: "Produto B", status: "Em estoque" },
              { label: "Produto C", status: "Catálogo" },
            ].map((item, idx) => (
              <div
                key={item.label}
                className="rounded-lg border border-white/[0.08] bg-[#0f1623] p-2.5 transition-all duration-300 group-hover:border-white/[0.16] group-hover:-translate-y-0.5"
                style={{ transitionDelay: `${idx * 40}ms` }}
              >
                <div className="mb-2 h-8 rounded border border-white/[0.06] bg-gradient-to-br from-white/[0.05] to-[#0a7bff]/[0.08]" />
                <p className="truncate text-[11px] font-medium text-white">
                  {item.label}
                </p>
                <p className="mt-0.5 text-[10px] text-[#94a3b8]">
                  {item.status}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-lg border border-[#0a7bff]/25 bg-[#0a7bff]/[0.08] px-3 py-1.5 text-[11px]">
            <span className="text-[#e2e8f0]">Pagamento, frete e pedido</span>
            <span className="inline-flex items-center gap-1 font-medium text-[#38bdf8]">
              <span>Integrado</span>
              <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>

        <IllustrativeFooter />
      </div>
    );
  }

  if (slug === "sistemas-e-integracoes") {
    return (
      <div
        aria-label="Exemplo ilustrativo de painel de gestão e integração entre sistemas"
        className={FRAME_CLASSES}
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
          <div className="flex items-center gap-2 text-[11px] font-medium text-[#e2e8f0]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#0a7bff]" />
            <span>Painel de gestão</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#38bdf8]">
            <RefreshCw className="h-3 w-3 transition-transform duration-500 group-hover:rotate-180" />
            <span>Sincronizado</span>
          </span>
        </div>

        <div className="my-auto grid gap-2 pt-3">
          <div className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#0f1623] px-3 py-2 transition-transform duration-300 group-hover:translate-x-0.5">
            <div>
              <p className="text-xs font-medium text-white">
                Catálogo e preços
              </p>
              <p className="text-[10px] text-[#94a3b8]">
                ERP da empresa → Loja virtual
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-300">
              <Check className="h-3.5 w-3.5" /> Atualizado
            </span>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#0f1623] px-3 py-2 transition-transform duration-300 delay-75 group-hover:translate-x-0.5">
            <div>
              <p className="text-xs font-medium text-white">
                Pedidos e relatórios internos
              </p>
              <p className="text-[10px] text-[#94a3b8]">
                Controle centralizado da rotina
              </p>
            </div>
            <span className="font-mono text-[11px] text-[#38bdf8]">
              Automático
            </span>
          </div>
        </div>

        <IllustrativeFooter />
      </div>
    );
  }

  return (
    <div
      aria-label="Exemplo ilustrativo de atendimento automatizado pelo WhatsApp conectado a sistemas"
      className={FRAME_CLASSES}
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
        <div className="flex items-center gap-2 text-[11px] font-medium text-[#e2e8f0]">
          <MessageCircle className="h-3.5 w-3.5 text-[#0a7bff]" />
          <span>Atendimento e fluxo integrado</span>
        </div>
        <span className="font-mono text-[10px] text-[#a8b3c2]">WhatsApp</span>
      </div>

      <div className="my-auto grid gap-3 sm:grid-cols-12 items-center pt-3">
        <div className="sm:col-span-7 space-y-2">
          <div className="max-w-[92%] rounded-lg rounded-tl-none border border-white/[0.08] bg-[#111827] px-2.5 py-1.5 text-[11px] leading-snug text-[#e2e8f0]">
            Olá! Quero consultar disponibilidade e fazer um pedido.
          </div>
          <div className="ml-auto max-w-[94%] rounded-lg rounded-tr-none border border-[#0a7bff]/35 bg-[#0a7bff]/15 px-2.5 py-1.5 text-[11px] leading-snug text-white transition-transform duration-300 group-hover:-translate-y-0.5">
            Consultei no catálogo e já organizei os dados do pedido.
          </div>
        </div>

        <div className="hidden sm:flex sm:col-span-5 flex-col gap-2 border-l border-white/[0.08] pl-3">
          <div className="flex items-center gap-1.5 text-[11px] text-[#cbd5e1]">
            <span className="font-mono text-[#38bdf8]">01</span>
            <span>Triagem rápida</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[#cbd5e1]">
            <span className="font-mono text-[#38bdf8]">02</span>
            <span>Dados no sistema</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-white">
            <ArrowRight className="h-3.5 w-3.5 text-[#0a7bff] transition-transform duration-200 group-hover:translate-x-0.5" />
            <span>Equipe avisada</span>
          </div>
        </div>
      </div>

      <IllustrativeFooter />
    </div>
  );
}
