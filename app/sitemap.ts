import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { engineeringProjects } from "@/data/engineering";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.domain;
  const lastModified = new Date("2026-01-01");

  const routes = [
    "/",
    "/ingenieria",
    "/ingenieria/sobre-mi",
    "/ingenieria/experiencia",
    "/ingenieria/proyectos",
    "/ingenieria/habilidades",
    "/ingenieria/formacion",
    "/ingenieria/cv",
    "/ingenieria/contacto",
    "/escritor",
    "/escritor/sobre-mi",
    "/escritor/obras",
    "/escritor/publicaciones",
    "/escritor/contacto",
    ...engineeringProjects.map((project) => `/ingenieria/proyectos/${project.slug}`),
  ];

  return routes.map((path) => ({
    url: `${base}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.7,
  }));
}
