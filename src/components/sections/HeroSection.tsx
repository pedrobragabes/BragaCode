"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
} from "motion/react";
import {
  AppWindow,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  RotateCcw,
  Settings,
  ShoppingCart,
} from "lucide-react";
import { BragaLogo } from "@/components/brand/BragaLogo";
import { company, getWhatsAppUrl } from "@/data/company";
import { services, type ServiceIconKey } from "@/data/services";

const INTRO_STORAGE_KEY = "bc_intro_seen_v3";
const IS_DEV = process.env.NODE_ENV === "development";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const serviceIcons: Record<ServiceIconKey, typeof AppWindow> = {
  site: AppWindow,
  store: ShoppingCart,
  system: Settings,
  automation: MessageCircle,
};

function HeroServicesStrip() {
  return (
    <div className="w-full border-t border-white/[0.12] pt-6 sm:pt-7">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/[0.12]">
        {services.map((service, idx) => {
          const Icon = serviceIcons[service.icon];

          return (
            <div
              key={service.slug}
              className={
                idx === 0
                  ? "lg:pr-5 xl:pr-7"
                  : idx === services.length - 1
                    ? "lg:pl-5 xl:pl-7"
                    : "lg:px-5 xl:px-7"
              }
            >
              <Link
                href={`/servicos#${service.slug}`}
                className="group flex items-start gap-3.5 rounded-xl py-2.5 px-1 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.03] text-[#0a7bff] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[#0a7bff]/45 group-hover:bg-[#0a7bff]/12 group-hover:text-[#38bdf8]">
                  <Icon
                    aria-hidden="true"
                    className="h-5 w-5 transition-transform duration-200 group-hover:scale-105"
                  />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-display text-[15px] xl:text-base font-semibold leading-snug text-[#f8fafc] transition-colors duration-200 group-hover:text-[#38bdf8]">
                      {service.title}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#94a3b8] opacity-65 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#38bdf8]" />
                  </span>
                  <span className="mt-1 block text-xs sm:text-[13px] leading-snug text-[#a8b3c2] transition-colors duration-200 group-hover:text-[#d5dde8]">
                    {service.heroCaption}
                  </span>
                </span>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Composição única do conteúdo do Hero compartilhada entre primeira abertura e pós-F5,
 * garantindo dimensões, alinhamento e proporções idênticas em ambos os estados.
 */
function HeroStageContent({
  logoSlotRef,
  logoStyle,
  textStyle,
  stripStyle,
  animatedLogo = false,
}: {
  logoSlotRef?: RefObject<HTMLDivElement | null>;
  logoStyle?: MotionStyle;
  textStyle?: MotionStyle;
  stripStyle?: MotionStyle;
  animatedLogo?: boolean;
}) {
  return (
    <div className="relative z-10 mx-auto flex w-full max-w-6xl xl:max-w-[1320px] 2xl:max-w-[1440px] flex-1 flex-col justify-between gap-10">
      <div className="my-auto max-w-5xl space-y-6 sm:space-y-7">
        <div
          id="hero-brand-anchor"
          ref={logoSlotRef}
          className="inline-flex"
        >
          <motion.div
            style={logoStyle}
            className="origin-center will-change-transform"
          >
            <BragaLogo
              size="hero"
              layout="horizontal"
              animated={animatedLogo}
            />
          </motion.div>
        </div>

        <motion.div
          style={textStyle}
          className="space-y-6 sm:space-y-7 will-change-transform"
        >
          <h1 className="font-display text-[clamp(2.35rem,5.6vw,5.25rem)] font-bold tracking-[-0.03em] text-white leading-[1.03]">
            {company.tagline}.
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-[#cbd5e1] sm:text-xl lg:text-[22px]">
            Desenvolvimento de sites, lojas virtuais, sistemas e automações.
          </p>

          <div className="flex w-full flex-col gap-3.5 pt-2 sm:w-auto sm:flex-row">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-3.5 text-sm sm:text-[15px] font-semibold text-[#07090d] transition hover:bg-[#0a7bff] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span>Falar no WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <Link
              href="/projetos"
              className="group inline-flex items-center justify-center gap-2 rounded-lg border border-white/18 bg-white/[0.02] px-7 py-3.5 text-sm sm:text-[15px] font-medium text-white transition hover:border-white/40 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span>Ver projetos</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </motion.div>
      </div>

      <motion.div style={stripStyle} className="will-change-transform">
        <HeroServicesStrip />
      </motion.div>
    </div>
  );
}

const HERO_STAGE_CLASSES =
  "flex min-h-[min(100svh,980px)] flex-col justify-between overflow-x-clip px-5 sm:px-8 pt-24 sm:pt-28 pb-8 sm:pb-12";

function DevReplayButton({ onReplayDev }: { onReplayDev?: () => void }) {
  if (!IS_DEV || !onReplayDev) return null;

  return (
    <button
      type="button"
      onClick={onReplayDev}
      title="Reiniciar abertura (somente desenvolvimento)"
      className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#0d1117]/90 px-3 py-1.5 text-xs text-[#cbd5e1] backdrop-blur-md transition hover:border-sky-400/50 hover:text-white"
    >
      <RotateCcw className="h-3.5 w-3.5" />
      <span>Replay abertura (dev)</span>
    </button>
  );
}

/**
 * Estado estabilizado (pós-F5, retorno de páginas internas ou reduced-motion):
 * preserva exatamente a mesma geometria do palco da abertura e mantém animações
 * suaves e reversíveis vinculadas ao scroll na saída do Hero.
 */
function HeroSettledStage({
  reducedMotion,
  onReplayDev,
}: {
  reducedMotion: boolean;
  onReplayDev?: () => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    mass: 0.2,
  });

  const logoScale = useTransform(smooth, [0, 0.52], [1, 0.88]);
  const logoY = useTransform(smooth, [0, 0.52], [0, -14]);
  const logoOpacity = useTransform(smooth, [0.16, 0.52], [1, 0.22]);

  const textY = useTransform(smooth, [0, 0.85], [0, -18]);
  const textOpacity = useTransform(smooth, [0.35, 0.95], [1, 0.8]);

  return (
    <section
      id="hero-section"
      ref={sectionRef}
      className="relative border-b border-white/[0.08] bg-[#07090d]"
    >
      <div className={`relative ${HERO_STAGE_CLASSES}`}>
        <HeroStageContent
          logoStyle={
            reducedMotion
              ? undefined
              : { scale: logoScale, y: logoY, opacity: logoOpacity }
          }
          textStyle={
            reducedMotion ? undefined : { y: textY, opacity: textOpacity }
          }
        />
      </div>
      <DevReplayButton onReplayDev={onReplayDev} />
    </section>
  );
}

/**
 * Abertura da sessão: logo em destaque centralizada que diminui suavemente e se
 * assenta na posição exata do Hero conforme o scroll, mantendo reversibilidade.
 */
function HeroUnifiedScrollIntro({
  onReplayDev,
}: {
  onReplayDev?: () => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const logoSlotRef = useRef<HTMLDivElement>(null);

  const [metrics, setMetrics] = useState({
    x: 0,
    y: 120,
    initialScale: 1.44,
    ready: false,
  });

  useIsomorphicLayoutEffect(() => {
    const measure = () => {
      const slot = logoSlotRef.current;
      const stage = stageRef.current;
      if (!slot || !stage) return;

      const slotRect = slot.getBoundingClientRect();
      const stageRect = stage.getBoundingClientRect();

      const targetCenterX = stageRect.left + stageRect.width / 2;
      const targetCenterY = stageRect.top + stageRect.height / 2;
      const slotCenterX = slotRect.left + slotRect.width / 2;
      const slotCenterY = slotRect.top + slotRect.height / 2;

      const isNarrow = window.innerWidth < 640;
      const isTablet = window.innerWidth < 1024;
      const initialScale = isNarrow ? 1.1 : isTablet ? 1.26 : 1.44;

      setMetrics({
        x: Math.round(targetCenterX - slotCenterX),
        y: Math.round(targetCenterY - slotCenterY),
        initialScale,
        ready: true,
      });
    };

    measure();
    const rafId = requestAnimationFrame(measure);

    const resizeObserver = new ResizeObserver(measure);
    if (stageRef.current) resizeObserver.observe(stageRef.current);
    if (logoSlotRef.current) resizeObserver.observe(logoSlotRef.current);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) measure();
    });

    window.addEventListener("resize", measure, { passive: true });
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Progresso da abertura dentro da pista sticky
  const { scrollYProgress: introProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Progresso da saída do Hero após a pista sticky (para handoff suave ao cabeçalho)
  const { scrollYProgress: exitProgress } = useScroll({
    target: sectionRef,
    offset: ["end end", "end start"],
  });

  const smoothIntro = useSpring(introProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.22,
  });

  const smoothExit = useSpring(exitProgress, {
    stiffness: 160,
    damping: 30,
    mass: 0.2,
  });

  useEffect(() => {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
    window.dispatchEvent(new Event("bc:intro-state"));
  }, []);

  const logoX = useTransform(smoothIntro, [0, 0.58], [metrics.x, 0]);
  const logoYIntro = useTransform(smoothIntro, [0, 0.58], [metrics.y, 0]);
  const logoYExit = useTransform(smoothExit, [0, 0.52], [0, -14]);
  const logoY = useTransform(
    [logoYIntro, logoYExit],
    ([yi, ye]: number[]) => yi + ye,
  );

  const logoScaleIntro = useTransform(
    smoothIntro,
    [0, 0.58],
    [metrics.initialScale, 1],
  );
  const logoScaleExit = useTransform(smoothExit, [0, 0.52], [1, 0.88]);
  const logoScale = useTransform(
    [logoScaleIntro, logoScaleExit],
    ([si, se]: number[]) => si * se,
  );
  const logoOpacity = useTransform(smoothExit, [0.16, 0.52], [1, 0.22]);

  const cueOpacity = useTransform(smoothIntro, [0, 0.16], [1, 0]);
  const cueY = useTransform(smoothIntro, [0, 0.16], [0, 10]);

  const textOpacityIntro = useTransform(smoothIntro, [0.18, 0.62], [0, 1]);
  const textOpacityExit = useTransform(smoothExit, [0.35, 0.95], [1, 0.8]);
  const textOpacity = useTransform(
    [textOpacityIntro, textOpacityExit],
    ([oi, oe]: number[]) => oi * oe,
  );

  const textYIntro = useTransform(smoothIntro, [0.18, 0.62], [24, 0]);
  const textYExit = useTransform(smoothExit, [0, 0.85], [0, -18]);
  const textY = useTransform(
    [textYIntro, textYExit],
    ([yi, ye]: number[]) => yi + ye,
  );

  const stripOpacity = useTransform(smoothIntro, [0.36, 0.78], [0, 1]);
  const stripY = useTransform(smoothIntro, [0.36, 0.78], [16, 0]);

  return (
    <section
      id="hero-section"
      ref={sectionRef}
      className="relative min-h-[min(156svh,1460px)] border-b border-white/[0.08] bg-[#07090d]"
    >
      <div ref={stageRef} className={`sticky top-0 ${HERO_STAGE_CLASSES}`}>
        <motion.div
          style={{ opacity: cueOpacity, y: cueY }}
          className="pointer-events-none absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3"
        >
          <span className="text-xs tracking-wide text-[#94a3b8]">
            Role para continuar
          </span>
          <span className="relative h-9 w-px overflow-hidden bg-white/15">
            <motion.span
              animate={{ y: ["-100%", "220%"] }}
              transition={{
                duration: 1.7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-transparent via-[#0a7bff] to-transparent"
            />
          </span>
        </motion.div>

        <HeroStageContent
          logoSlotRef={logoSlotRef}
          animatedLogo
          logoStyle={
            metrics.ready
              ? {
                  x: logoX,
                  y: logoY,
                  scale: logoScale,
                  opacity: logoOpacity,
                }
              : { opacity: 0 }
          }
          textStyle={{ opacity: textOpacity, y: textY }}
          stripStyle={{ opacity: stripOpacity, y: stripY }}
        />
      </div>

      <DevReplayButton onReplayDev={onReplayDev} />
    </section>
  );
}

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  // Inicia em "settled" para evitar placeholder vazio, deslocamento de layout no F5
  // e problemas de restauração de scroll; na primeira visita da sessão no topo,
  // useIsomorphicLayoutEffect ativa a abertura antes da primeira pintura.
  const [mode, setMode] = useState<"settled" | "intro">("settled");
  const [replayKey, setReplayKey] = useState(0);

  useIsomorphicLayoutEffect(() => {
    if (shouldReduceMotion) {
      setMode("settled");
      window.dispatchEvent(new Event("bc:intro-state"));
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const forceDevIntro = IS_DEV && params.get("intro") === "1";

    if (forceDevIntro) {
      window.sessionStorage.removeItem(INTRO_STORAGE_KEY);
      setMode("intro");
      window.dispatchEvent(new Event("bc:intro-state"));
      return;
    }

    const alreadySeen =
      window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1" ||
      window.scrollY > 20;

    setMode(alreadySeen ? "settled" : "intro");
    window.dispatchEvent(new Event("bc:intro-state"));
  }, [shouldReduceMotion]);

  const handleReplayDev = useCallback(() => {
    if (!IS_DEV) return;
    window.sessionStorage.removeItem(INTRO_STORAGE_KEY);
    window.scrollTo({ top: 0, behavior: "instant" });
    setMode("intro");
    setReplayKey((k) => k + 1);
    window.dispatchEvent(new Event("bc:intro-state"));
  }, []);

  if (shouldReduceMotion || mode === "settled") {
    return (
      <HeroSettledStage
        reducedMotion={Boolean(shouldReduceMotion)}
        onReplayDev={IS_DEV ? handleReplayDev : undefined}
      />
    );
  }

  return (
    <HeroUnifiedScrollIntro
      key={replayKey}
      onReplayDev={IS_DEV ? handleReplayDev : undefined}
    />
  );
}
