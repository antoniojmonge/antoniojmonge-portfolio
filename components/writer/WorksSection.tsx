import SpotlightCard from "@/components/SpotlightCard";
import { writerWorks } from "@/data/writer";

export default function WorksSection({
  showHeading = true,
}: {
  showHeading?: boolean;
}) {
  return (
    <section id="obras" className="scroll-mt-24 border-t border-theme py-20">
      <div className="mx-auto max-w-6xl px-8">
        {showHeading && (
          <div className="mb-12 text-center">
            <h2 className="font-title text-4xl sm:text-5xl">
              Obras Publicadas
            </h2>
            <p className="mt-3 text-muted">
              Relatos y proyectos de ficción oscura publicados de forma
              independiente.
            </p>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-8">
          {writerWorks.map((work) => (
            <SpotlightCard
              key={work.title}
              spotlightColor="rgba(185, 28, 28, 0.18)"
              className="group flex w-full cursor-pointer flex-col p-6 sm:w-[380px]"
            >
              <div className="flex flex-1 gap-5">
                <div className="book-cover flex-shrink-0" />

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="mb-2 flex min-h-[24px] items-center justify-between gap-3">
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

                  <h3 className="mb-3 font-title text-2xl transition group-hover:text-[var(--accent)]">
                    {work.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-muted">
                    {work.description}
                  </p>

                  {work.jury && (
                    <div className="mt-auto border-l-2 border-theme pl-3 pt-5">
                      <p className="mb-1 font-nav text-[10px] uppercase tracking-[0.25em] text-quote">
                        Jurado
                      </p>
                      <p className="text-xs italic leading-relaxed text-muted">
                        {work.jury}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
