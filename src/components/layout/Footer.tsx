import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BragaLogo } from "@/components/brand/BragaLogo";
import { company, getWhatsAppUrl, navLinks } from "@/data/company";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#07090d]">
      <div className="mx-auto max-w-6xl xl:max-w-[1320px] 2xl:max-w-[1440px] px-5 sm:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <BragaLogo size="sm" />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#cbd5e1]">
              {company.tagline}. {company.location}.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-medium text-[#94a3b8]">Páginas</p>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#cbd5e1] transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-medium text-[#94a3b8]">Contato</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white transition hover:text-[#38bdf8]"
                >
                  {company.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="text-[#cbd5e1] transition hover:text-white"
                >
                  {company.email}
                </a>
              </li>
              <li className="flex items-center gap-5 pt-2">
                <a
                  href={company.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-xs text-[#cbd5e1] transition hover:text-white"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={company.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-xs text-[#cbd5e1] transition hover:text-white"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.08] pt-6 text-xs text-[#94a3b8] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {company.name} · {company.founder}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/politica-de-privacidade"
              className="text-[#94a3b8] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
            >
              Privacidade
            </Link>
            <Link
              href="/termos-de-uso"
              className="text-[#94a3b8] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
            >
              Termos de uso
            </Link>
            <span className="text-[#64748b]">{company.domain}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
