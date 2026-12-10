"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { TechIcon } from "@/components/shared/TechIcons";
import type { ProjectTechnicalDetails } from "@/data/projects";

export function TechnicalDetailsAccordion({
  details,
  repositoryUrl,
}: {
  details: ProjectTechnicalDetails;
  repositoryUrl?: string;
}) {
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="border-y border-white/[0.1]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="technical-details-panel"
        className="group flex w-full items-center justify-between gap-4 py-6 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
      >
        <div>
          <span className="font-display text-lg font-semibold text-white transition-colors group-hover:text-[#38bdf8] sm:text-xl">
            Detalhes técnicos
          </span>
          <p className="mt-1 text-xs sm:text-sm text-[#a8b3c2]">
            Tecnologias utilizadas, arquitetura e decisões de engenharia
          </p>
        </div>

        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/12 text-[#cbd5e1] transition group-hover:border-white/30 group-hover:text-white">
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="technical-details-panel"
            initial={shouldReduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="space-y-8 pb-8 pt-2">
              <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-[#cbd5e1]">
                {details.overview}
              </p>

              <div className="grid gap-8 md:grid-cols-12">
                <div className="md:col-span-5 space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#a8b3c2]">
                    Tecnologias utilizadas
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {details.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-2 rounded-md border border-white/[0.11] bg-[#0d1117] px-3 py-1.5 font-mono text-xs text-[#e2e8f0]"
                      >
                        <TechIcon
                          name={tech}
                          className="h-3.5 w-3.5 shrink-0 text-[#9fb0c6]"
                        />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-7 space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#a8b3c2]">
                    Arquitetura e integrações
                  </h3>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-[#cbd5e1]">
                    {details.architecture.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0a7bff]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {(details.engineeringNotes.length > 0 || repositoryUrl) && (
                <div className="border-t border-white/[0.07] pt-5 space-y-3">
                  {details.engineeringNotes.length > 0 && (
                    <div className="space-y-2">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#a8b3c2]">
                        Notas de engenharia
                      </h3>
                      <div className="space-y-2 text-sm leading-relaxed text-[#a8b3c2]">
                        {details.engineeringNotes.map((note) => (
                          <p key={note}>{note}</p>
                        ))}
                      </div>
                    </div>
                  )}

                  {repositoryUrl && (
                    <div className="pt-1">
                      <a
                        href={repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 text-sm text-[#cbd5e1] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                      >
                        <span>Ver código no GitHub</span>
                        <ArrowUpRight className="h-4 w-4 text-[#0a7bff] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
