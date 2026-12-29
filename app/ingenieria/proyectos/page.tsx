import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageIntro from "@/components/engineering/PageIntro";
import ProjectCard from "@/components/engineering/ProjectCard";
import { engineeringProjects } from "@/data/engineering";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Proyectos de ingeniería de sistemas de Antonio J. Monge: BOOKAI y BIOPUNTO.",
  alternates: { canonical: "/ingenieria/proyectos" },
};

export default function ProyectosPage() {
  return (
    <Container className="py-16 sm:py-20">
      <PageIntro kicker="Trabajo" title="Proyectos">
        Casos de estudio de proyectos de desarrollo de software y datos.
      </PageIntro>

      <div className="grid gap-6 md:grid-cols-2">
        {engineeringProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Container>
  );
}
