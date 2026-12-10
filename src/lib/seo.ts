import type { Metadata } from "next";
import { company } from "@/data/company";
import type { ProjectCase } from "@/data/projects";

export const DEFAULT_OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${company.name} — ${company.tagline}`,
} as const;

export function getSiteUrl(): string {
  return company.url.replace(/\/$/, "");
}

export function absoluteUrl(path = "/"): string {
  const base = getSiteUrl();
  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function createPageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; width?: number; height?: number; alt?: string };
}): Metadata {
  const ogImage = image
    ? {
        url: image.url,
        width: image.width ?? 1200,
        height: image.height ?? 630,
        alt: image.alt ?? title,
      }
    : DEFAULT_OG_IMAGE;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: absoluteUrl(path),
      siteName: company.name,
      title: `${title} · ${company.name}`,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${company.name}`,
      description,
      images: [ogImage.url],
    },
  };
}

export function getOrganizationJsonLd(): Record<string, unknown>[] {
  const siteUrl = getSiteUrl();
  const orgId = `${siteUrl}/#organization`;
  const serviceId = `${siteUrl}/#professional-service`;
  const personId = `${siteUrl}/#founder`;
  const websiteId = `${siteUrl}/#website`;

  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": orgId,
      name: company.name,
      url: `${siteUrl}/`,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/icon-512.png`,
        width: 512,
        height: 512,
      },
      image: `${siteUrl}/og.png`,
      email: company.email,
      telephone: "+55-16-99623-4322",
      founder: { "@id": personId },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Boa Esperança do Sul",
        addressRegion: "SP",
        addressCountry: "BR",
      },
      areaServed: {
        "@type": "Country",
        name: "Brasil",
      },
      sameAs: [company.links.github, company.links.linkedin],
    },
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": serviceId,
      name: company.name,
      url: `${siteUrl}/`,
      image: `${siteUrl}/og.png`,
      description:
        "Desenvolvimento de sites profissionais, lojas virtuais, sistemas sob medida e automação pelo WhatsApp.",
      email: company.email,
      telephone: "+55-16-99623-4322",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Boa Esperança do Sul",
        addressRegion: "SP",
        addressCountry: "BR",
      },
      areaServed: {
        "@type": "Country",
        name: "Brasil",
      },
      serviceType: [
        "Sites profissionais",
        "Lojas virtuais e catálogos",
        "Sistemas e integrações",
        "Automações e WhatsApp",
      ],
      parentOrganization: { "@id": orgId },
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": personId,
      name: company.founder,
      jobTitle: company.role,
      url: company.links.personalSite,
      worksFor: { "@id": orgId },
      sameAs: [
        company.links.github,
        company.links.linkedin,
        company.links.personalSite,
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": websiteId,
      name: company.name,
      url: `${siteUrl}/`,
      inLanguage: "pt-BR",
      publisher: { "@id": orgId },
    },
  ];
}

export function getBreadcrumbJsonLd(
  items: { name: string; path: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function getProjectJsonLd(
  project: ProjectCase,
): Record<string, unknown>[] {
  const siteUrl = getSiteUrl();
  const projectUrl = absoluteUrl(`/projetos/${project.slug}`);

  return [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.name,
      headline: project.headline,
      description: project.summary,
      url: projectUrl,
      image: absoluteUrl(project.coverImage.src),
      inLanguage: "pt-BR",
      creator: {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: company.name,
      },
      keywords: project.technicalDetails.technologies.join(", "),
      ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
    },
    getBreadcrumbJsonLd([
      { name: "Início", path: "/" },
      { name: "Projetos", path: "/projetos" },
      { name: project.name, path: `/projetos/${project.slug}` },
    ]),
  ];
}
