import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import PlaceholderNote from "@/components/ui/PlaceholderNote";
import ProjectCard from "@/components/engineering/ProjectCard";
import JsonLd from "@/components/shared/JsonLd";
import { personJsonLd } from "@/lib/seo";
import { engineeringProfile, engineeringProjects } from "@/data/engineering";

export const metadata: Metadata = {
  title: { absolute: "Ingeniería de Sistemas — Luis Jara M." },
  description:
    "Inicio del portafolio de ingeniería de sistemas de Antonio J. Monge: proyectos, habilidades y contacto.",
  alternates: { canonical: "/ingenieria" },
};

const quickLinks = [
  { href: "/ingenieria/sobre-mi", label: "Sobre mí" },
  { href: "/ingenieria/experiencia", label: "Experiencia" },
  { href: "/ingenieria/habilidades", label: "Habilidades" },
  { href: "/ingenieria/formacion", label: "Formación" },
  { href: "/ingenieria/cv", label: "CV" },
  { href: "/ingenieria/contacto", label: "Contacto" },
];

export default function IngenieriaPage() {
  return (
    <Container className="py-16 sm:py-20">
      <JsonLd data={personJsonLd("Luis Jara M.")} />

      <section className="max-w-3xl">
        <p className="font-ui text-[11px] uppercase tracking-[0.3em] text-[var(--accent)]">
          Ingeniería de Sistemas
        </p>
        <h1 className="mt-3 font-title text-5xl font-bold tracking-[0.02em] sm:text-7xl">
          {engineeringProfile.name}
        </h1>
        <p className="mt-4 font-ui text-lg text-body sm:text-xl">
          {engineeringProfile.tagline}
        </p>
        <p className="mt-5 text-base leading-relaxed text-body">
          {engineeringProfile.intro}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/ingenieria/proyectos"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-[#04141a] transition-colors hover:bg-[var(--accent-hover)]"
          >
            Ver proyectos <span aria-hidden="true">→</span>
          </Link>
          <Link
            href="/ingenieria/contacto"
            className="inline-flex items-center gap-2 rounded-lg border border-theme px-6 py-3 font-ui text-xs uppercase tracking-[0.2em] text-body transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Contacto
          </Link>
        </div>
      </section>

      <section className="mt-20" aria-labelledby="proyectos-destacados">
        <div className="flex items-end justify-between gap-4">
          <h2
            id="proyectos-destacados"
            className="font-title text-3xl font-semibold"
          >
            Proyectos destacados
          </h2>
          <Link
            href="/ingenieria/proyectos"
            className="font-ui text-[11px] uppercase tracking-[0.25em] text-[var(--accent)]"
          >
            Todos →
          </Link>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {engineeringProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="mt-20" aria-labelledby="explorar">
        <h2 id="explorar" className="font-title text-3xl font-semibold">
          Explorar el portafolio
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="engineering-card flex items-center justify-between gap-3 p-5 font-ui text-sm uppercase tracking-[0.18em] text-body"
            >
              {item.label}
              <span aria-hidden="true" className="text-[var(--accent)]">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-12">
        <PlaceholderNote>
          Biografía, experiencia y formación en proceso de documentación
        </PlaceholderNote>
      </div>
    </Container>
  );
}
