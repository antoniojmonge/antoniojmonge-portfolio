import { writerWorks } from "@/data/writer";

export default function WorksSection({
  showHeading = true,
}: {
  showHeading?: boolean;
}) {
  return (
    <section id="obras" className="relative scroll-mt-24 border-t border-theme">
      <div
        aria-hidden="true"
        className="work-top-fade pointer-events-none absolute inset-x-0 top-0 z-10 h-56 bg-gradient-to-b from-[var(--background)] via-[var(--background)]/70 to-transparent"
      />
      {showHeading && (
        <div className="pointer-events-none absolute inset-x-0 top-24 z-20 px-6 text-center">
          <h2 className="font-title text-4xl uppercase tracking-[0.08em] sm:text-5xl">
            Obras Publicadas
          </h2>
          <p className="mt-2 text-muted">
            Relatos y proyectos de ficción oscura publicados de forma
            independiente.
          </p>
        </div>
      )}

      <div className="grid md:grid-cols-3">
        {writerWorks.map((work, index) => (
          <article
            key={work.title}
            className={`group relative flex min-h-[70vh] flex-col justify-end overflow-hidden border-theme p-8 md:min-h-screen ${
              index > 0 ? "md:border-l" : ""
            }`}
          >
            {work.bg && (
              <div
                aria-hidden="true"
                className="work-bg absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${work.bg})` }}
              />
            )}
            <div aria-hidden="true" className="work-overlay absolute inset-0" />

            <div className="relative z-10">
              <div className="mb-3 flex min-h-[24px] items-center justify-between gap-3">
                <p className="font-nav text-xs uppercase tracking-[0.25em] text-quote">
                  {work.year} · {work.type}
                </p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={work.seal}
                  alt={work.sealAlt}
                  title={work.sealAlt}
                  loading="lazy"
                  decoding="async"
                  className={`h-5 w-auto max-w-[90px] shrink-0 object-contain ${work.sealClass}`}
                />
              </div>

              <h3 className="mb-4 font-title text-4xl uppercase tracking-[0.06em]">
                {work.title}
              </h3>

              <p className="text-base leading-relaxed text-body">
                {work.description}
              </p>

              {work.jury && (
                <div className="mt-6 border-l-2 border-theme pl-4">
                  <p className="mb-1 font-nav text-[10px] uppercase tracking-[0.25em] text-quote">
                    Jurado
                  </p>
                  <p className="text-sm italic leading-relaxed text-muted">
                    {work.jury}
                  </p>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
