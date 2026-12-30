"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
import { engineeringNav } from "@/lib/navigation";

const icons: Record<string, typeof Home> = {
  "/ingenieria": Home,
  "/ingenieria/sobre-mi": User,
  "/ingenieria/experiencia": Briefcase,
  "/ingenieria/proyectos": FolderKanban,
  "/ingenieria/habilidades": Cpu,
  "/ingenieria/formacion": GraduationCap,
  "/ingenieria/cv": FileText,
  "/ingenieria/contacto": Mail,
};

export default function EngineeringDock() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegación de ingeniería"
      className="flex items-center gap-1 md:flex-col"
    >
      {engineeringNav.map((item) => {
        const Icon = icons[item.href] ?? Home;
        const active =
          item.href === "/ingenieria"
            ? pathname === "/ingenieria"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-label={item.label}
            aria-current={active ? "page" : undefined}
            className={`group relative flex h-9 w-9 items-center justify-center transition-colors md:h-10 md:w-10 ${
              active
                ? "text-[var(--accent)]"
                : "text-muted hover:text-[var(--accent)]"
            }`}
          >
            <Icon size={18} aria-hidden="true" />
            <span className="pointer-events-none absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 whitespace-nowrap rounded-md border border-theme bg-[var(--band)] px-3 py-1.5 font-ui text-[10px] uppercase tracking-[0.18em] text-[var(--foreground)] opacity-0 shadow-lg transition-opacity group-hover:opacity-100 md:block">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
