"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import type { ProjectGalleryItem } from "@/data/projects";

type ProjectGalleryProps = {
  items: ProjectGalleryItem[];
  projectName: string;
};

export function ProjectGallery({ items, projectName }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastOpenedIndexRef = useRef<number | null>(null);

  const isOpen = activeIndex !== null;
  const activeItem = isOpen ? items[activeIndex] : null;
  const hasMultiple = items.length > 1;

  const openAt = useCallback((index: number) => {
    lastOpenedIndexRef.current = index;
    setActiveIndex(index);
  }, []);

  const close = useCallback(() => {
    setActiveIndex(null);
    const idx = lastOpenedIndexRef.current;
    if (idx !== null) {
      requestAnimationFrame(() => {
        triggerRefs.current[idx]?.focus();
      });
    }
  }, []);

  const prev = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current - 1 + items.length) % items.length;
    });
  }, [items.length]);

  const next = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current + 1) % items.length;
    });
  }, [items.length]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (hasMultiple && event.key === "ArrowLeft") {
        event.preventDefault();
        prev();
      } else if (hasMultiple && event.key === "ArrowRight") {
        event.preventDefault();
        next();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, hasMultiple, close, prev, next]);

  return (
    <>
      <div className="space-y-10">
        {items.map((item, index) => (
          <Reveal key={item.src}>
            <figure className="space-y-3">
              <button
                ref={(el) => {
                  triggerRefs.current[index] = el;
                }}
                type="button"
                onClick={() => openAt(index)}
                aria-label={`Ampliar imagem: ${item.title} (${projectName})`}
                className={`group relative block w-full overflow-hidden rounded-xl border border-white/[0.1] bg-[#0d1117] text-left transition hover:border-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  item.orientation === "portrait"
                    ? "flex justify-center py-10 px-4"
                    : ""
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  className={
                    item.orientation === "portrait"
                      ? "max-h-[620px] w-auto rounded-2xl border border-white/10 transition-transform duration-300 group-hover:scale-[1.015]"
                      : "w-full h-auto transition-transform duration-300 group-hover:scale-[1.01]"
                  }
                />

                <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#07090d]/85 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5 text-[#38bdf8]" />
                  <span>Ampliar</span>
                </span>
              </button>

              <figcaption className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <span className="text-sm font-medium text-white">
                  {item.title}
                </span>
                <span className="text-xs sm:text-sm text-[#94a3b8]">
                  {item.caption}
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      {/* Visualizador acessível (Lightbox) */}
      <AnimatePresence>
        {isOpen && activeItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${projectName} — ${activeItem.title}`}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={close}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#04060a]/95 p-4 sm:p-8 backdrop-blur-md"
          >
            {/* Barra superior do visualizador */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mb-4 flex w-full max-w-6xl items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  {activeItem.title}
                </p>
                {hasMultiple && (
                  <p className="font-mono text-xs text-[#94a3b8]">
                    {activeIndex + 1} / {items.length}
                  </p>
                )}
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={close}
                aria-label="Fechar visualização ampliada"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-white transition hover:border-white/35 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Área da imagem + navegação */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[78vh] w-full max-w-6xl items-center justify-center"
            >
              {hasMultiple && (
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Imagem anterior"
                  className="absolute left-2 sm:left-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#07090d]/85 text-white transition hover:border-white/40 hover:bg-[#0d1117] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <motion.div
                key={activeItem.src}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="flex max-h-[78vh] items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-[#0d1117]"
              >
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  width={activeItem.width}
                  height={activeItem.height}
                  className="max-h-[76vh] w-auto object-contain"
                />
              </motion.div>

              {hasMultiple && (
                <button
                  type="button"
                  onClick={next}
                  aria-label="Próxima imagem"
                  className="absolute right-2 sm:right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#07090d]/85 text-white transition hover:border-white/40 hover:bg-[#0d1117] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Legenda inferior */}
            <p
              onClick={(e) => e.stopPropagation()}
              className="mt-4 max-w-3xl text-center text-xs sm:text-sm text-[#cbd5e1]"
            >
              {activeItem.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
