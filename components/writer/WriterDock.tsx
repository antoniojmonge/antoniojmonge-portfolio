"use client";

import { useEffect, useState } from "react";
import { BookOpen, Home, Mail, Newspaper, User } from "lucide-react";

const items = [
  { id: "inicio", label: "Inicio", icon: Home },
  { id: "sobre-mi", label: "Sobre mí", icon: User },
  { id: "obras", label: "Obras", icon: BookOpen },
  { id: "publicaciones", label: "Publicaciones", icon: Newspaper },
  { id: "contacto", label: "Contacto", icon: Mail },
];

export default function WriterDock() {
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const onScroll = () => {
      const offset = window.innerHeight * 0.35;
      let current = "inicio";
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }
      setActive(current);
    };

    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Navegación del portafolio literario"
      className="flex items-center gap-1 rounded-full border border-theme bg-[var(--band)] p-1.5 shadow-xl md:flex-col"
    >
      {items.map(({ id, label, icon: Icon }) => {
        const isActive = active === id;

        return (
          <a
            key={id}
            href={`#${id}`}
            aria-label={label}
            aria-current={isActive ? "location" : undefined}
            className={`group relative flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
              isActive
                ? "text-[var(--accent)]"
                : "text-muted hover:text-[var(--accent)]"
            }`}
          >
            <Icon size={18} aria-hidden="true" />
            <span className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 whitespace-nowrap rounded-md border border-theme bg-[var(--band)] px-3 py-1.5 font-ui text-[10px] uppercase tracking-[0.18em] text-[var(--foreground)] opacity-0 shadow-lg transition-opacity group-hover:opacity-100 md:block">
              {label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
