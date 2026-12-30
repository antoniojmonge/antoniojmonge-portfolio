"use client";

import { useEffect, useState } from "react";
import {
  Briefcase,
  Cpu,
  FileText,
  FolderKanban,
  GraduationCap,
  Home,
  Mail,
  User,
} from "lucide-react";

const items = [
  { id: "inicio", label: "Inicio", icon: Home },
  { id: "sobre-mi", label: "Sobre mí", icon: User },
  { id: "experiencia", label: "Experiencia", icon: Briefcase },
  { id: "proyectos", label: "Proyectos", icon: FolderKanban },
  { id: "habilidades", label: "Habilidades", icon: Cpu },
  { id: "formacion", label: "Formación", icon: GraduationCap },
  { id: "cv", label: "CV", icon: FileText },
  { id: "contacto", label: "Contacto", icon: Mail },
];

export default function EngineeringDock() {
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
      aria-label="Navegación de ingeniería"
      className="flex items-center gap-1 md:flex-col"
    >
      {items.map(({ id, label, icon: Icon }) => {
        const isActive = active === id;

        return (
          <a
            key={id}
            href={`#${id}`}
            aria-label={label}
            aria-current={isActive ? "location" : undefined}
            className={`group relative flex h-9 w-9 items-center justify-center transition-colors md:h-10 md:w-10 ${
              isActive
                ? "text-[var(--accent)]"
                : "text-muted hover:text-[var(--accent)]"
            }`}
          >
            <Icon size={18} aria-hidden="true" />
            <span className="pointer-events-none absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 whitespace-nowrap rounded-md border border-theme bg-[var(--band)] px-3 py-1.5 font-ui text-[10px] uppercase tracking-[0.18em] text-[var(--foreground)] opacity-0 shadow-lg transition-opacity group-hover:opacity-100 md:block">
              {label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
