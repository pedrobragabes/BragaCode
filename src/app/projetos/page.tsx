import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { CtaCardSection } from "@/components/sections/CtaCardSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { clientProjects, ownProducts, type ProjectCase } from "@/data/projects";
import { createPageMetadata, getBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Projetos",
  description:
    "Projetos comerciais e produtos digitais desenvolvidos pela BragaCode.",
  path: "/projetos",
});

function ProjectListingRow({
  project,
  index,
}: {
  project: ProjectCase;
  index: number;
}) {
  return (
    <Reveal delay={index * 0.05}>
      <Link
        href={`/projetos/${project.slug}`}
        className="group grid items-center gap-8 border-b border-white/[0.08] pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-xl"
      >
        <div className="lg:col-span-7">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/[0.11] bg-[#0d1117] transition-colors group-hover:border-white/25">
            <Image
              src={project.coverImage.src}
              alt={project.coverImage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
            {project.mobilePreview && (
              <div className="hidden sm:block absolute right-4 bottom-4 w-[19%] overflow-hidden rounded-xl border border-white/20 bg-[#07090d] shadow-[0_20px_50px_rgba(0,0,0,0.75)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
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
        </div>

        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs sm:text-sm font-medium text-[#94a3b8]">
            {project.category} · {project.year}
          </p>
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-white transition-colors group-hover:text-[#38bdf8] sm:text-4xl">
            {project.name}
          </h2>
          <p className="text-base leading-relaxed text-[#cbd5e1]">
            {project.summary}
          </p>

          <div className="pt-2">
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white">
              <span>Ver projeto</span>
              <ArrowUpRight className="h-4 w-4 text-[#0a7bff] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export default function ProjetosPage() {
  return (
    <div>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Início", path: "/" },
          { name: "Projetos", path: "/projetos" },
        ])}
      />
      <section className="border-b border-white/[0.08] pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-6xl xl:max-w-[1320px] 2xl:max-w-[1440px] px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl">
              Projetos
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#cbd5e1] sm:text-xl">
              Soluções desenvolvidas para empresas em lojas virtuais, integrações e portais de conteúdo.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Projetos desenvolvidos para clientes */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl xl:max-w-[1320px] 2xl:max-w-[1440px] px-5 sm:px-8 space-y-16">
          {clientProjects.map((project, index) => (
            <ProjectListingRow key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      {/* Produto próprio claramente separado */}
      {ownProducts.length > 0 && (
        <section className="border-t border-white/[0.08] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl xl:max-w-[1320px] 2xl:max-w-[1440px] px-5 sm:px-8 space-y-12">
            <Reveal className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                Produto próprio
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#94a3b8]">
                Projeto independente criado e mantido pela BragaCode.
              </p>
            </Reveal>

            <div className="space-y-16">
              {ownProducts.map((project, index) => (
                <ProjectListingRow key={project.slug} project={project} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaCardSection />
    </div>
  );
}
