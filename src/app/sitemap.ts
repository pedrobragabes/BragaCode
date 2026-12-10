import type { MetadataRoute } from "next";
import { company } from "@/data/company";
import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = company.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = [
    { path: "", priority: 1 },
    { path: "/servicos", priority: 0.8 },
    { path: "/projetos", priority: 0.8 },
    { path: "/sobre", priority: 0.8 },
    { path: "/contato", priority: 0.8 },
    { path: "/politica-de-privacidade", priority: 0.3 },
    { path: "/termos-de-uso", priority: 0.3 },
  ].map(({ path, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority,
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${baseUrl}/projetos/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
