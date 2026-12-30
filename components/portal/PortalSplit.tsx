"use client";

import { useState } from "react";
import Link from "next/link";
import NetworkCanvas from "@/components/portal/NetworkCanvas";
import FeathersCanvas from "@/components/portal/FeathersCanvas";

export default function PortalSplit() {
  const [hovered, setHovered] = useState<"eng" | "writer" | null>(null);

  return (
    <main className="portal-split">
      <svg
        className="portal-seam"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line x1="44" y1="0" x2="54" y2="100" />
      </svg>

      <Link
        href="/ingenieria"
        className="portal-panel portal-eng group"
        aria-label="Explorar el portafolio de Ingeniería de Sistemas"
        onMouseEnter={() => setHovered("eng")}
        onMouseLeave={() => setHovered(null)}
        onFocus={() => setHovered("eng")}
        onBlur={() => setHovered(null)}
      >
        <span className="portal-glow" aria-hidden="true" />
        <NetworkCanvas active={hovered === "eng"} />
        <div className="portal-content">
          <div className="flex flex-col items-center gap-4">
            <h2 className="font-ui text-2xl font-semibold uppercase tracking-[0.22em] sm:text-3xl">
              Ingeniería de Sistemas
            </h2>
            <span className="inline-flex items-center gap-2 border border-[var(--border)] px-6 py-3 font-ui text-[11px] uppercase tracking-[0.25em] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
              Explorar portafolio
              <span aria-hidden="true" className="portal-cta-arrow">
                →
              </span>
            </span>
          </div>
        </div>
      </Link>

      <Link
        href="/escritor"
        className="portal-panel portal-writer group"
        aria-label="Explorar las obras de Antonio J. Monge como escritor"
        onMouseEnter={() => setHovered("writer")}
        onMouseLeave={() => setHovered(null)}
        onFocus={() => setHovered("writer")}
        onBlur={() => setHovered(null)}
      >
        <span className="portal-glow" aria-hidden="true" />
        <FeathersCanvas active={hovered === "writer"} />
        <div className="portal-content">
          <div className="flex flex-col items-center gap-4">
            <h2 className="font-title text-3xl font-semibold tracking-wide sm:text-4xl">
              Escritor
            </h2>
            <span className="inline-flex items-center gap-2 border border-[var(--border)] px-6 py-3 font-ui text-[11px] uppercase tracking-[0.25em] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
              Explorar obras
              <span aria-hidden="true" className="portal-cta-arrow">
                →
              </span>
            </span>
          </div>
        </div>
      </Link>
    </main>
  );
}
