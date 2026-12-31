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
          <div className="flex flex-col items-center gap-6">
            <h2 className="font-title text-3xl font-bold uppercase tracking-[0.06em] sm:text-4xl">
              Ingeniería de Sistemas
            </h2>
            <span className="mb-4 inline-flex items-center gap-2 font-ui text-[11px] uppercase tracking-[0.2em] transition-colors group-hover:text-[var(--accent)]">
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
        className={`portal-panel portal-writer group ${
          hovered === "writer" ? "portal-writer-light" : ""
        }`}
        aria-label="Explorar las obras de Antonio J. Monge como escritor"
        onMouseEnter={() => setHovered("writer")}
        onMouseLeave={() => setHovered(null)}
        onFocus={() => setHovered("writer")}
        onBlur={() => setHovered(null)}
      >
        <span className="portal-glow" aria-hidden="true" />
        <FeathersCanvas
          active={hovered === "writer"}
          light={hovered === "writer"}
        />
        <div className="portal-content">
          <div className="flex flex-col items-center gap-6">
            <h2 className="font-title text-4xl font-bold tracking-[0.05em] sm:text-5xl">
              Escritor
            </h2>
            <span className="mb-4 inline-flex items-center gap-2 font-ui text-[11px] uppercase tracking-[0.2em] transition-colors group-hover:text-[var(--accent)]">
              Explorar obras
              <span aria-hidden="true" className="portal-cta-arrow">
                →
              </span>
            </span>
          </div>
        </div>
      </Link>

      <header className="pointer-events-none absolute inset-x-0 top-0 z-20 px-6 pt-8 text-center">
        <h1
          className="font-brand text-sm uppercase tracking-[0.35em] transition-colors duration-500 sm:text-base"
          style={{ color: hovered === "writer" ? "#1a1613" : "#eef3f6" }}
        >
          Antonio J. Monge
        </h1>
      </header>

      <p
        suppressHydrationWarning
        className="pointer-events-none absolute inset-x-0 bottom-4 z-20 text-center font-ui text-[10px] uppercase tracking-[0.25em] transition-colors duration-500"
        style={{ color: hovered === "writer" ? "#1a1613" : "#6f858f" }}
      >
        © {new Date().getFullYear()} Antonio J. Monge
      </p>
    </main>
  );
}
