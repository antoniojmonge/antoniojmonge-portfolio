import SpotlightCard from "@/components/SpotlightCard";
import CountryFlag from "@/components/CountryFlag";
import { editorials } from "@/data/writer";

export default function EditorialsSection() {
  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden border-t border-theme py-24">
      <div aria-hidden="true" className="grid-mesh absolute inset-0" />
      <div className="relative z-10 mx-auto max-w-5xl px-8 text-center">
        <h2 className="font-title text-4xl uppercase tracking-[0.08em] sm:text-5xl">
          Editoriales
        </h2>
        <p className="mt-3 text-muted">
          Sellos editoriales y proyectos con los que colaboro actualmente.
        </p>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {editorials.map((editorial) => (
            <SpotlightCard
              key={editorial.name}
              spotlightColor="rgba(185, 28, 28, 0.35)"
              className="group"
            >
              <a
                href={editorial.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col items-center p-8"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={editorial.logo}
                  alt={editorial.logoAlt}
                  loading="lazy"
                  decoding="async"
                  className={`mb-6 h-20 object-contain ${editorial.logoClass}`}
                />

                <h3 className="mb-2 font-title text-2xl transition group-hover:text-[var(--accent)]">
                  {editorial.name}
                </h3>

                <p className="text-sm text-muted">{editorial.subtitle}</p>
              </a>

              <span className="pointer-events-none absolute right-4 top-4">
                <CountryFlag country={editorial.country} />
              </span>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
