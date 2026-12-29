"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const base =
  "font-ui text-[10px] uppercase tracking-[0.2em] transition-colors hover:text-[var(--accent)]";

export default function IdentitySwitcher() {
  const pathname = usePathname();
  const isEngineering = pathname.startsWith("/ingenieria");
  const isWriter = pathname.startsWith("/escritor");

  return (
    <nav
      aria-label="Cambiar de identidad"
      className="flex items-center gap-2 font-ui text-[10px] uppercase tracking-[0.2em]"
    >
      <Link
        href="/ingenieria"
        aria-current={isEngineering ? "page" : undefined}
        className={`${base} ${
          isEngineering ? "text-[var(--accent)]" : "text-muted"
        }`}
      >
        Ingeniería
      </Link>
      <span aria-hidden="true" className="text-faint">
        |
      </span>
      <Link
        href="/escritor"
        aria-current={isWriter ? "page" : undefined}
        className={`${base} ${isWriter ? "text-[var(--accent)]" : "text-muted"}`}
      >
        Escritor
      </Link>
      <Link
        href="/"
        aria-label="Volver al portal principal"
        className={`${base} ml-2 text-faint hover:text-foreground`}
      >
        Portal
      </Link>
    </nav>
  );
}
