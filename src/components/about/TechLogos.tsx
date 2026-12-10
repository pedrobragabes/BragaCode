"use client";

import { Reveal } from "@/components/motion/Reveal";
import { TechIcon } from "@/components/shared/TechIcons";

type TechItem = {
  name: string;
  accentClass: string;
};

const technologies: TechItem[] = [
  { name: "Next.js", accentClass: "group-hover:text-white" },
  { name: "React", accentClass: "group-hover:text-[#61DAFB]" },
  { name: "TypeScript", accentClass: "group-hover:text-[#3178C6]" },
  { name: "Python", accentClass: "group-hover:text-[#FFD43B]" },
  { name: "Node.js", accentClass: "group-hover:text-[#68A063]" },
  { name: "PostgreSQL", accentClass: "group-hover:text-[#5B9BD5]" },
  { name: "Docker", accentClass: "group-hover:text-[#2496ED]" },
  { name: "WordPress", accentClass: "group-hover:text-[#38BDF8]" },
];

export function TechLogosGrid() {
  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-8 border-t border-white/[0.1] pt-9 sm:grid-cols-4 sm:gap-y-10">
      {technologies.map((tech, index) => (
        <Reveal
          key={tech.name}
          delay={index * 0.03}
          className="group flex items-center gap-4"
        >
          <span
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.02] text-[#cbd5e1] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-white/[0.18] group-hover:bg-white/[0.05] ${tech.accentClass}`}
          >
            <TechIcon name={tech.name} className="h-6 w-6 sm:h-7 sm:w-7" />
          </span>
          <span className="font-display text-sm sm:text-base font-medium text-[#f1f5f9] transition-colors group-hover:text-white">
            {tech.name}
          </span>
        </Reveal>
      ))}
    </div>
  );
}
