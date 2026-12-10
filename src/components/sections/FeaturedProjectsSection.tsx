"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { featuredProjects, type ProjectCase } from "@/data/projects";

function ProjectMediaFrame({ project }: { project: ProjectCase }) {
  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/[0.11] bg-[#0d1117] transition-colors duration-300 group-hover:border-white/25">
      <Image
        src={project.coverImage.src}
        alt={project.coverImage.alt}
        fill
        sizes="(max-width: 1024px) 100vw, 48vw"
        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />

      {project.mobilePreview && (
        <div className="hidden sm:block absolute right-4 bottom-4 w-[19%] overflow-hidden rounded-xl border border-white/20 bg-[#07090d] shadow-[0_20px_50px_rgba(0,0,0,0.75)] transition-all duration-500 ease-out group-hover:-translate-y-2 group-hover:border-white/35">
          <Image
            src={project.mobilePreview.src}
            alt={project.mobilePreview.alt}
            width={project.mobilePreview.width}
            height={project.mobilePreview.height}
            className="h-auto w-full object-cover"
          />
        </div>
      )}
    </div>
  );
}

export function FeaturedProjectsSection() {
  return (
    <section className="border-t border-white/[0.08] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl xl:max-w-[1320px] 2xl:max-w-[1440px] px-5 sm:px-8">
        <Reveal className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
            Projetos
          </h2>
          <Link
            href="/projetos"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#cbd5e1] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md px-1"
          >
            <span>Todos os projetos</span>
            <ArrowUpRight className="h-4 w-4 text-[#0a7bff] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>

        {/* Dois projetos comerciais em destaque com composição equilibrada e limpa */}
        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-10 2xl:gap-12">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.06}>
              <Link
                href={`/projetos/${project.slug}`}
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-xl"
              >
                <ProjectMediaFrame project={project} />

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-[#94a3b8]">
                      {project.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] text-white transition-colors group-hover:text-[#38bdf8] sm:text-3xl">
                      {project.name}
                    </h3>
                  </div>
                  <ArrowUpRight className="mt-1.5 h-5 w-5 shrink-0 text-[#94a3b8] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#cbd5e1]">
                  {project.summary}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
