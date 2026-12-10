"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

/**
 * Ponto único de configuração do símbolo oficial da marca.
 */
export const OFFICIAL_LOGO_SYMBOL_SRC = "/images/brand/logo-symbol.png";

type BragaLogoProps = {
  size?: "sm" | "md" | "hero";
  layout?: "horizontal" | "stacked";
  showWordmark?: boolean;
  animated?: boolean;
  className?: string;
};

const sizeStyles = {
  sm: {
    imgWrap: "h-7 w-[43px]",
    text: "text-[17px]",
    gap: "gap-2.5",
  },
  md: {
    imgWrap: "h-12 w-[74px] sm:h-[58px] sm:w-[89px]",
    text: "text-2xl sm:text-[32px]",
    gap: "gap-3 sm:gap-3.5",
  },
  hero: {
    imgWrap:
      "h-[64px] w-[98px] sm:h-[84px] sm:w-[129px] lg:h-[96px] lg:w-[147px]",
    text: "text-[33px] sm:text-[45px] lg:text-[52px]",
    gap: "gap-3.5 sm:gap-4 lg:gap-5",
  },
} as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export function BragaLogo({
  size = "md",
  layout = "horizontal",
  showWordmark = true,
  animated = false,
  className = "",
}: BragaLogoProps) {
  const shouldReduceMotion = useReducedMotion();
  const runAnim = animated && !shouldReduceMotion;
  const isStacked = layout === "stacked";

  return (
    <span
      className={`inline-flex items-center select-none ${
        isStacked ? "flex-col text-center" : "flex-row"
      } ${sizeStyles[size].gap} ${className}`}
      aria-label="BragaCode"
    >
      <motion.span
        initial={runAnim ? { opacity: 0, scale: 0.95 } : false}
        animate={runAnim ? { opacity: 1, scale: 1 } : undefined}
        transition={{ duration: 0.48, ease: EASE }}
        className={`relative inline-flex shrink-0 items-center justify-center ${sizeStyles[size].imgWrap}`}
      >
        {/* Separação discreta de figura-fundo para manter leitura do azul-marinho no escuro */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute rounded-full bg-[radial-gradient(closest-side,rgba(226,238,255,0.22)_0%,rgba(148,163,184,0.08)_58%,transparent_100%)] ${
            size === "sm" ? "-inset-1.5 blur-[4px]" : "-inset-4 blur-lg"
          }`}
        />
        <Image
          src={OFFICIAL_LOGO_SYMBOL_SRC}
          alt="Logo oficial BragaCode"
          width={152}
          height={99}
          priority
          unoptimized
          className="relative h-full w-full object-contain"
        />
      </motion.span>

      {showWordmark && (
        <motion.span
          className={`font-display font-extrabold tracking-[-0.03em] leading-none translate-y-[1px] ${sizeStyles[size].text}`}
          initial={
            runAnim
              ? { opacity: 0, y: isStacked ? 6 : 0, x: isStacked ? 0 : -4 }
              : false
          }
          animate={runAnim ? { opacity: 1, y: 0, x: 0 } : undefined}
          transition={{ duration: 0.45, delay: 0.1, ease: EASE }}
        >
          <span className="text-[#f5f7fa]">Braga</span>
          <span className="text-brand-gradient">Code</span>
        </motion.span>
      )}
    </span>
  );
}
