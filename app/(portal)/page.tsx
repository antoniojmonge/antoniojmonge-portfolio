import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/shared/JsonLd";
import SkipLink from "@/components/shared/SkipLink";
import { EngineeringMark, WritingMark } from "@/components/portal/icons";
import { personJsonLd, websiteJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Antonio J. Monge — Ingeniero de Sistemas y Escritor",
  },
  description:
    "Portal personal de Antonio J. Monge: dos disciplinas, una misma identidad. Explora el portafolio de Ingeniería de Sistemas y el portafolio literario.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Antonio J. Monge — Ingeniero de Sistemas y Escritor",
    description:
      "Dos disciplinas, una misma identidad. Ingeniería de Sistemas y literatura.",
    url: "/",
    images: [{ url: "/og/og-portal.png", width: 1200, height: 630 }],
  },
};

export default function PortalPage() {
  return (
    <div
      id="contenido"
      className="relative min-h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)]"
    >
      <SkipLink />
      <JsonLd data={personJsonLd()} />
      <JsonLd data={websiteJsonLd()} />

      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="lite-grid absolute inset-0 opacity-50" />
        <div className="lite-glow absolute inset-0" />
      </div>

      <header className="absolute inset-x-0 top-0 z-20 px-6 pt-8 text-center">
        <p className="font-ui text-sm uppercase tracking-[0.35em] sm:text-base">
          Antonio J. Monge
        </p>
        <p className="mt-2 font-ui text-[10px] uppercase tracking-[0.4em] text-muted sm:text-xs">
          Dos disciplinas. Una misma identidad.
        </p>
      </header>

      <main className="portal-split">
        <Link
          href="/ingenieria"
          className="portal-panel portal-eng group"
          aria-label="Explorar el portafolio de Ingeniería de Sistemas"
        >
          <span className="portal-glow" aria-hidden="true" />
          <div className="relative z-10 flex max-w-md flex-col items-center gap-5">
            <EngineeringMark className="h-16 w-16 text-[#2f8fb0] transition-transform duration-500 group-hover:scale-110" />
            <h2 className="font-ui text-2xl font-semibold uppercase tracking-[0.22em] sm:text-3xl">
              Ingeniería de Sistemas
            </h2>
            <p className="text-sm leading-relaxed text-body sm:text-base">
              Transformando ideas en soluciones tecnológicas.
            </p>
            <span className="mt-2 inline-flex items-center gap-2 border border-[var(--border)] px-6 py-3 font-ui text-[11px] uppercase tracking-[0.25em] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
              Explorar portafolio
              <span aria-hidden="true" className="portal-cta-arrow">
                →
              </span>
            </span>
          </div>
        </Link>

        <Link
          href="/escritor"
          className="portal-panel portal-writer group"
          aria-label="Explorar las obras de Antonio J. Monge como escritor"
        >
          <span className="portal-glow" aria-hidden="true" />
          <div className="relative z-10 flex max-w-md flex-col items-center gap-5">
            <WritingMark className="h-16 w-16 text-[#c0392b] transition-transform duration-500 group-hover:scale-110" />
            <h2 className="font-title text-3xl font-semibold tracking-wide sm:text-4xl">
              Escritor
            </h2>
            <p className="text-sm leading-relaxed text-body sm:text-base">
              Historias que exploran los rincones más oscuros de la condición
              humana.
            </p>
            <span className="mt-2 inline-flex items-center gap-2 border border-[var(--border)] px-6 py-3 font-ui text-[11px] uppercase tracking-[0.25em] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
              Explorar obras
              <span aria-hidden="true" className="portal-cta-arrow">
                →
              </span>
            </span>
          </div>
        </Link>
      </main>

      <p className="absolute inset-x-0 bottom-4 z-20 text-center font-ui text-[10px] uppercase tracking-[0.25em] text-faint">
        © 2026 Antonio J. Monge
      </p>
    </div>
  );
}
