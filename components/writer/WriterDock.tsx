"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Home, Mail, Newspaper, User } from "lucide-react";

const items = [
  { href: "/escritor", label: "Inicio", icon: Home },
  { href: "/escritor/sobre-mi", label: "Sobre mí", icon: User },
  { href: "/escritor/obras", label: "Obras", icon: BookOpen },
  {
    href: "/escritor/publicaciones",
    label: "Publicaciones",
    icon: Newspaper,
  },
  { href: "/escritor/contacto", label: "Contacto", icon: Mail },
];

export default function WriterDock() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegación del portafolio literario"
      className="flex items-center gap-1 rounded-full border border-theme bg-[var(--band)] p-1.5 shadow-xl md:flex-col"
    >
      {items.map(({ href, label, icon: Icon }) => {
        const active =
          href === "/escritor"
            ? pathname === "/escritor"
            : pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            key={href}
            href={href}
            aria-label={label}
            aria-current={active ? "page" : undefined}
            className={`group relative flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
              active
                ? "bg-[var(--accent)] text-white"
                : "text-muted hover:bg-[var(--accent)] hover:text-white"
            }`}
          >
            <Icon size={18} aria-hidden="true" />
            <span className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 whitespace-nowrap rounded-md border border-theme bg-[var(--band)] px-3 py-1.5 font-ui text-[10px] uppercase tracking-[0.18em] text-[var(--foreground)] opacity-0 shadow-lg transition-opacity group-hover:opacity-100 md:block">
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
