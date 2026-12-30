import Link from "next/link";
import type { EngineeringProject } from "@/data/engineering";

export default function ProjectCard({
  project,
}: {
  project: EngineeringProject;
}) {
  return (
    <article className="engineering-card flex flex-col gap-4 p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="font-ui text-[10px] uppercase tracking-[0.25em] text-[var(--accent)]">
          {project.status}
        </span>
        {project.year && (
          <span className="font-ui text-xs text-faint">{project.year}</span>
        )}
      </div>

      <h3 className="font-title text-3xl font-semibold">{project.name}</h3>
      <p className="text-sm leading-relaxed text-body">{project.summary}</p>

      <ul className="flex flex-wrap gap-2" aria-label="Tecnologías">
        {project.stack.map((tech) => (
          <li
            key={tech}
            className="rounded border border-theme px-2 py-1 font-ui text-[11px] uppercase tracking-wider text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>

      <Link
        href={`/ingenieria/proyectos/${project.slug}`}
        className="mt-auto inline-flex items-center gap-2 font-ui text-[11px] uppercase tracking-[0.25em] text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
      >
        Ver caso de estudio <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
