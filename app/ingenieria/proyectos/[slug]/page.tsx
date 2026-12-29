import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import ProjectCaseStudy from "@/components/engineering/ProjectCaseStudy";
import {
  engineeringProjects,
  getProjectBySlug,
} from "@/data/engineering";

export function generateStaticParams() {
  return engineeringProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Proyecto no encontrado" };
  }

  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/ingenieria/proyectos/${project.slug}` },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <Container className="py-16 sm:py-20">
      <ProjectCaseStudy project={project} />
    </Container>
  );
}
