import Link from "next/link";
import PlaceholderNote from "@/components/ui/PlaceholderNote";
import type { EngineeringProject } from "@/data/engineering";

function Field({
  label,
  value,
  pending,
}: {
  label: string;
  value: string | null;
  pending: string;
}) {
  return (
    <div>
      <h2 className="mb-3 font-ui text-sm uppercase tracking-[0.25em] text-[var(--accent)]">
        {label}
      </h2>
      {value ? (
        <p className="text-base leading-relaxed text-body">{value}</p>
      ) : (
        <PlaceholderNote>{pending}</PlaceholderNote>
      )}
    </div>
  );
}

export default function ProjectCaseStudy({
  project,
}: {
  project: EngineeringProject;
}) {
  return (
    <article className="space-y-12">
      <header>
        <Link
          href="/ingenieria/proyectos"
          className="font-ui text-[11px] uppercase tracking-[0.25em] text-muted transition-colors hover:text-[var(--accent)]"
        >
          ← Proyectos
        </Link>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-[var(--accent)] px-3 py-1 font-ui text-[10px] uppercase tracking-[0.25em] text-[var(--accent)]">
            {project.status}
          </span>
          {project.year && (
            <span className="font-ui text-xs text-faint">{project.year}</span>
          )}
        </div>
        <h1 className="mt-4 font-title text-5xl font-bold tracking-[0.02em] sm:text-6xl">
          {project.name}
        </h1>
        <p className="mt-2 font-ui text-lg text-body">{project.subtitle}</p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-body">
          {project.summary}
        </p>
      </header>

      <section aria-label="Tecnologías" className="space-y-3">
        <h2 className="font-ui text-sm uppercase tracking-[0.25em] text-[var(--accent)]">
          Tecnologías
        </h2>
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded border border-theme px-3 py-1.5 font-ui text-xs uppercase tracking-wider text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-10 md:grid-cols-3">
        <Field
          label="Problema"
          value={project.problem}
          pending="Pendiente de documentar"
        />
        <Field
          label="Solución"
          value={project.solution}
          pending="Pendiente de documentar"
        />
        <Field
          label="Arquitectura"
          value={project.architecture}
          pending="Pendiente de documentar"
        />
      </div>

      <section className="grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="mb-3 font-ui text-sm uppercase tracking-[0.25em] text-[var(--accent)]">
            Participación
          </h2>
          {project.participation ? (
            <p className="text-base leading-relaxed text-body">
              {project.participation}
            </p>
          ) : (
            <PlaceholderNote>Pendiente de documentar</PlaceholderNote>
          )}
        </div>

        <div>
          <h2 className="mb-3 font-ui text-sm uppercase tracking-[0.25em] text-[var(--accent)]">
            Objetivos
          </h2>
          {project.objectives.length > 0 ? (
            <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-body">
              {project.objectives.map((objective) => (
                <li key={objective}>{objective}</li>
              ))}
            </ul>
          ) : (
            <PlaceholderNote>Pendiente de documentar</PlaceholderNote>
          )}
        </div>
      </section>

      <section>
        <h2 className="mb-3 font-ui text-sm uppercase tracking-[0.25em] text-[var(--accent)]">
          Resultados verificables
        </h2>
        {project.results.length > 0 ? (
          <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed text-body">
            {project.results.map((result) => (
              <li key={result}>{result}</li>
            ))}
          </ul>
        ) : (
          <PlaceholderNote>Pendiente de documentar</PlaceholderNote>
        )}
      </section>

      <section>
        <h2 className="mb-3 font-ui text-sm uppercase tracking-[0.25em] text-[var(--accent)]">
          Capturas
        </h2>
        {project.screenshots.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2">
            {project.screenshots.map((src) => (
              <li
                key={src}
                className="overflow-hidden rounded-xl border border-theme"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`Captura de ${project.name}`}
                  className="h-auto w-full"
                  loading="lazy"
                  decoding="async"
                />
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex aspect-video max-w-2xl items-center justify-center rounded-xl border border-dashed border-theme">
            <PlaceholderNote>Capturas pendientes de añadir</PlaceholderNote>
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-3 font-ui text-sm uppercase tracking-[0.25em] text-[var(--accent)]">
          Enlaces
        </h2>
        {project.repoUrl || project.demoUrl ? (
          <div className="flex flex-wrap gap-4">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-theme px-4 py-2 font-ui text-xs uppercase tracking-[0.2em] text-body transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Repositorio <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-theme px-4 py-2 font-ui text-xs uppercase tracking-[0.2em] text-body transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Demostración <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        ) : (
          <PlaceholderNote>Repositorio y demostración pendientes</PlaceholderNote>
        )}
      </section>
    </article>
  );
}
