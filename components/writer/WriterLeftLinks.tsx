import Link from "next/link";
import { Cpu, LayoutGrid } from "lucide-react";

const items = [
  { href: "/ingenieria", label: "Ingeniería", icon: Cpu },
  { href: "/", label: "Portal", icon: LayoutGrid },
];

export default function WriterLeftLinks() {
  return (
    <nav
      aria-label="Ir a otras secciones del sitio"
      className="flex items-center gap-1 md:flex-col"
    >
      {items.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          aria-label={label}
          className="group relative flex h-10 w-10 items-center justify-center text-muted transition-colors hover:text-[var(--accent)]"
        >
          <Icon size={18} aria-hidden="true" />
          <span className="pointer-events-none absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 whitespace-nowrap rounded-md border border-theme bg-[var(--band)] px-3 py-1.5 font-ui text-[10px] uppercase tracking-[0.18em] text-[var(--foreground)] opacity-0 shadow-lg transition-opacity group-hover:opacity-100 md:block">
            {label}
          </span>
        </Link>
      ))}
    </nav>
  );
}
