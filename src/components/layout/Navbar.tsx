"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BragaLogo } from "@/components/brand/BragaLogo";
import { getWhatsAppUrl, navLinks } from "@/data/company";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showHeaderBrand, setShowHeaderBrand] = useState(pathname !== "/");

  useEffect(() => {
    const isHome = pathname === "/";

    const syncState = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      if (!isHome) {
        setShowHeaderBrand(true);
        return;
      }

      const brandAnchor = document.getElementById("hero-brand-anchor");
      if (brandAnchor) {
        const brandRect = brandAnchor.getBoundingClientRect();
        // Exibe a marca compacta no cabeçalho assim que a logo do Hero cruza a barra superior
        setShowHeaderBrand(brandRect.bottom <= 78);
        return;
      }

      const heroEl = document.getElementById("hero-section");
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setShowHeaderBrand(rect.bottom <= window.innerHeight * 0.42);
      } else {
        setShowHeaderBrand(y > 160);
      }
    };

    const handleStateEvent = () => syncState();

    syncState();
    const rafId = requestAnimationFrame(syncState);
    const timerId = window.setTimeout(syncState, 160);
    window.addEventListener("load", syncState, { once: true });
    window.addEventListener("pageshow", syncState);
    window.addEventListener("scroll", syncState, { passive: true });
    window.addEventListener("resize", syncState, { passive: true });
    window.addEventListener("bc:intro-state", handleStateEvent);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      window.removeEventListener("load", syncState);
      window.removeEventListener("pageshow", syncState);
      window.removeEventListener("scroll", syncState);
      window.removeEventListener("resize", syncState);
      window.removeEventListener("bc:intro-state", handleStateEvent);
    };
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "border-b border-white/[0.09] bg-[#07090d]/88 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-20 max-w-6xl xl:max-w-[1320px] 2xl:max-w-[1440px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className={`transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md ${
            showHeaderBrand
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 -translate-y-1 scale-95 pointer-events-none"
          }`}
          tabIndex={showHeaderBrand ? 0 : -1}
        >
          <BragaLogo size="sm" />
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm ${
                  active
                    ? "text-white font-medium"
                    : "text-[#b4becb] hover:text-white"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute right-0 -bottom-0.5 left-0 h-px bg-[#0a7bff]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-white transition hover:text-[#38bdf8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md px-1"
          >
            <span>WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 text-[#0a7bff] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-100 transition hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#07090d]/95 backdrop-blur-xl md:hidden"
          >
            <nav
              aria-label="Menu mobile"
              className="mx-auto flex max-w-6xl flex-col px-5 py-6"
            >
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`border-b border-white/[0.07] py-3.5 text-lg font-medium transition ${
                      active ? "text-white" : "text-[#b4becb] hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-6 inline-flex items-center justify-between rounded-lg bg-white px-5 py-3.5 text-sm font-semibold text-[#07090d]"
              >
                <span>Falar no WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
