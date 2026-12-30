import PlaceholderNote from "@/components/ui/PlaceholderNote";
import type { EngineeringProject } from "@/data/engineering";

function Field({
  label,
  value,
}: {
  label: string;
  value: string | null;
}) {
  return (
    <div>
      <h4 className="mb-2 font-ui text-[10px] uppercase tracking-[0.25em] text-[var(--accent)]">
        {label}
      </h4>
      {value ? (
        <p className="text-sm leading-relaxed text-body">{value}</p>
      ) : (
        <PlaceholderNote>Pendiente de documentar</PlaceholderNote>
      )}
    </div>
  );
}

function ListField({
  label,
  items,
}: {
  label: string;
  items: string[];
}) {
  return (
    <div>
      <h4 className="mb-2 font-ui text-[10px] uppercase tracking-[0.25em] text-[var(--accent)]">
        {label}
      </h4>
      {items.length > 0 ? (
        <ul className="list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-body">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <PlaceholderNote>Pendiente de documentar</PlaceholderNote>
      )}
    </div>
  );
}

export default function ProjectBlock({
  project,
}: {
  project: EngineeringProject;
}) {
  return (
    <article className="engineering-card p-6 sm:p-8">
      <header>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full border border-[var(--accent)] px-3 py-1 font-ui text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]">
            {project.status}
          </span>
          {project.year && (
            <span className="font-ui text-xs text-faint">{project.year}</span>
          )}
        </div>

        <h3 className="mt-4 font-title text-3xl uppercase tracking-[0.06em]">
          {project.name}
        </h3>
        <p className="mt-1 font-ui text-base text-body">{project.subtitle}</p>
        {project.role && (
          <p className="mt-1 font-ui text-xs uppercase tracking-[0.2em] text-muted">
            Rol: {project.role}
          </p>
        )}

        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-body">
          {project.summary}
        </p>

        {project.stack.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded border border-theme px-2.5 py-1 font-ui text-[11px] uppercase tracking-wider text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}
      </header>

      <details className="group mt-5">
        <summary className="inline-flex cursor-pointer list-none items-center gap-2 font-ui text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
          Ver ficha técnica
          <span
            aria-hidden="true"
            className="transition-transform group-open:rotate-90"
          >
            →
          </span>
        </summary>

        <div className="mt-6 grid gap-6 border-t border-theme pt-6 md:grid-cols-3">
          <Field label="Problema" value={project.problem} />
          <Field label="Solución" value={project.solution} />
          <Field label="Arquitectura" value={project.architecture} />
          <Field label="Participación" value={project.participation} />
          <ListField label="Objetivos" items={project.objectives} />
          <ListField label="Resultados verificables" items={project.results} />
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <ListField
            label="Capturas"
            items={project.screenshots.map((src) => src)}
          />
          <div>
            <h4 className="mb-2 font-ui text-[10px] uppercase tracking-[0.25em] text-[var(--accent)]">
              Enlaces
            </h4>
            {project.repoUrl || project.demoUrl ? (
              <div className="flex flex-wrap gap-3">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-ui text-xs uppercase tracking-[0.18em] text-body hover:text-[var(--accent)]"
                  >
                    Repositorio ↗
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-ui text-xs uppercase tracking-[0.18em] text-body hover:text-[var(--accent)]"
                  >
                    Demostración ↗
                  </a>
                )}
              </div>
            ) : (
              <PlaceholderNote>Pendientes</PlaceholderNote>
            )}
          </div>
        </div>
      </details>
    </article>
  );
}
