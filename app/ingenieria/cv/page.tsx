import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageIntro from "@/components/engineering/PageIntro";
import PlaceholderNote from "@/components/ui/PlaceholderNote";
import CvActions from "@/components/engineering/CvActions";
import { engineeringProfile, engineeringProjects, skillGroups } from "@/data/engineering";

export const metadata: Metadata = {
  title: "CV",
  description: "Currículum de Antonio J. Monge, ingeniero de sistemas.",
  alternates: { canonical: "/ingenieria/cv" },
};

export default function CvPage() {
  return (
    <Container className="py-16 sm:py-20">
      <PageIntro kicker="Currículum" title="CV">
        Versión web del currículum. La versión PDF está pendiente de carga.
      </PageIntro>

      <CvActions />
      <div className="mt-4">
        <PlaceholderNote>CV en PDF pendiente de carga</PlaceholderNote>
      </div>

      <section className="engineering-card mt-12 max-w-3xl space-y-8 p-8">
        <header>
          <h2 className="font-title text-3xl font-semibold">
            {engineeringProfile.name}
          </h2>
          <p className="mt-1 font-ui text-sm text-[var(--accent)]">
            {engineeringProfile.role}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-body">
            {engineeringProfile.intro}
          </p>
        </header>

        <div>
          <h3 className="font-ui text-xs uppercase tracking-[0.25em] text-muted">
            Proyectos
          </h3>
          <ul className="mt-3 space-y-2">
            {engineeringProjects.map((project) => (
              <li key={project.slug} className="text-sm text-body">
                <span className="font-semibold text-foreground">
                  {project.name}
                </span>{" "}
                — {project.subtitle}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-ui text-xs uppercase tracking-[0.25em] text-muted">
            Tecnologías
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {skillGroups.flatMap((group) => group.items).map((item) => (
              <li
                key={item}
                className="rounded border border-theme px-2.5 py-1 font-ui text-xs text-body"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-ui text-xs uppercase tracking-[0.25em] text-muted">
            Experiencia y formación
          </h3>
          <div className="mt-3">
            <PlaceholderNote>
              Pendiente de completar
            </PlaceholderNote>
          </div>
        </div>
      </section>
    </Container>
  );
}
