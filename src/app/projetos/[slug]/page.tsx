import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { TechnicalDetailsAccordion } from "@/components/projects/TechnicalDetailsAccordion";
import { CtaCardSection } from "@/components/sections/CtaCardSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { getWhatsAppUrl } from "@/data/company";
import { getProjectBySlug, projects } from "@/data/projects";
import { createPageMetadata, getProjectJsonLd } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Projeto não encontrado" };
  }

  return createPageMetadata({
    title: project.name,
    description: project.summary,
    path: `/projetos/${project.slug}`,
    image: {
      url: project.coverImage.src,
      width: project.coverImage.width,
      height: project.coverImage.height,
      alt: project.coverImage.alt,
    },
  });
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const contactHref = `/contato?servico=${encodeURIComponent(project.contactServiceOption)}`;

  return (
    <article>
      <JsonLd data={getProjectJsonLd(project)} />
      {/* Cabeçalho comercial do case */}
      <section className="border-b border-white/[0.08] pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-5xl 2xl:max-w-[1200px] px-5 sm:px-8">
          <Link
            href="/projetos"
            className="inline-flex items-center gap-2 text-sm text-[#cbd5e1] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Projetos</span>
          </Link>

          <Reveal className="mt-10 space-y-5">
            <p className="text-sm text-[#94a3b8]">
              {project.category} · {project.status} · {project.year}
            </p>

            <h1 className="font-display text-[clamp(2.2rem,5vw,3.75rem)] font-bold tracking-[-0.03em] text-white leading-[1.06]">
              {project.name}
            </h1>

            <p className="max-w-3xl text-lg leading-relaxed text-[#cbd5e1] sm:text-xl">
              {project.headline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href={getWhatsAppUrl(project.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#07090d] transition hover:bg-[#0a7bff] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span>Quero um projeto parecido</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <Link
                href={contactHref}
                className="group inline-flex items-center gap-2 rounded-lg border border-white/18 px-5 py-3 text-sm font-medium text-white transition hover:border-white/40 hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <span>Solicitar pelo formulário</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-[#cbd5e1] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
                >
                  <span>Visitar projeto</span>
                  <ArrowUpRight className="h-4 w-4 text-[#0a7bff] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Conteúdo principal voltado a clientes */}
      <section className="mx-auto max-w-5xl 2xl:max-w-[1200px] px-5 sm:px-8 py-16 sm:py-24 space-y-20">
        {/* O desafio e A solução */}
        <div className="grid gap-12 md:grid-cols-2">
          <Reveal className="space-y-4">
            <h2 className="font-display text-xl font-semibold text-white">
              O desafio
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#cbd5e1]">
              {project.challenge.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.05} className="space-y-4">
            <h2 className="font-display text-xl font-semibold text-white">
              A solução
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#cbd5e1]">
              {project.solution.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>

        {/* O que foi entregue (checklist) e Resultados / benefícios */}
        <div className="grid gap-12 border-t border-white/[0.08] pt-16 md:grid-cols-2">
          <Reveal className="space-y-5">
            <h2 className="font-display text-xl font-semibold text-white">
              O que foi entregue
            </h2>
            <ul className="space-y-3">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#f5f7fa]"
                >
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#0a7bff]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.05} className="space-y-5">
            <h2 className="font-display text-xl font-semibold text-white">
              Benefícios para a operação
            </h2>
            <ul className="space-y-3">
              {project.outcomes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#cbd5e1]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38bdf8]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Detalhes técnicos opcionais antes da galeria (recolhidos por padrão) */}
        <Reveal>
          <TechnicalDetailsAccordion
            details={project.technicalDetails}
            repositoryUrl={project.repositoryUrl}
          />
        </Reveal>

        {/* Galeria de imagens com visualizador acessível */}
        <div className="space-y-10 pt-2">
          <Reveal className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Imagens do projeto
            </h2>
            <p className="text-xs sm:text-sm text-[#a8b3c2]">
              Clique na imagem para ampliar
            </p>
          </Reveal>

          <ProjectGallery items={project.gallery} projectName={project.name} />

          <p className="text-xs sm:text-sm text-[#a8b3c2]">
            {project.transparencyNote}
          </p>
        </div>
      </section>

      <CtaCardSection />
    </article>
  );
}
