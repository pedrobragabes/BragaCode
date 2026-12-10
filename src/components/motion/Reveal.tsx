"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
};

/**
 * Reveal resiliente a F5 / restauração de scroll do navegador:
 * verifica imediatamente se o elemento já está visível ou acima da dobra
 * no mount e no load, garantindo que nada fique preso invisível.
 */
export function Reveal({
  children,
  delay = 0,
  y = 14,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    const node = ref.current;
    if (!node) return;

    const revealIfInOrAboveViewport = () => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 1.04) {
        setVisible(true);
        return true;
      }
      return false;
    };

    // Checagem imediata e pós-restauração de scroll (F5 no início ou no meio da página)
    if (revealIfInOrAboveViewport()) return;

    let observer: IntersectionObserver | null = null;
    const cleanupScrollChecks = () => {
      window.removeEventListener("load", handleCheck);
      window.removeEventListener("pageshow", handleCheck);
      window.removeEventListener("scroll", handleCheck);
      observer?.disconnect();
    };

    const handleCheck = () => {
      if (revealIfInOrAboveViewport()) {
        cleanupScrollChecks();
      }
    };

    const rafId = requestAnimationFrame(handleCheck);
    const timerId = window.setTimeout(handleCheck, 180);

    window.addEventListener("load", handleCheck, { once: true });
    window.addEventListener("pageshow", handleCheck);
    window.addEventListener("scroll", handleCheck, { passive: true });

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top <= window.innerHeight * 1.02
          ) {
            setVisible(true);
            cleanupScrollChecks();
            break;
          }
        }
      },
      { rootMargin: "90px 0px -16px 0px", threshold: 0.01 },
    );

    observer.observe(node);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      cleanupScrollChecks();
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate3d(0, 0, 0)" : `translate3d(0, ${y}px, 0)`,
        transition: `opacity 420ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 480ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
        willChange: visible ? "auto" : "opacity, transform",
      }}
      className={className}
    >
      {children}
    </div>
  );
}

export function ScrollProgressBar() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#0066FF] via-[#0A84FF] to-[#00D1FF]"
    />
  );
}
