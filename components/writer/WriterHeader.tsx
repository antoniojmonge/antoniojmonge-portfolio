"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/shared/ThemeToggle";
import IdentitySwitcher from "@/components/shared/IdentitySwitcher";
import { writerNav } from "@/lib/navigation";

export default function WriterHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href ||
    (href !== "/escritor" && pathname.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-theme bg-[var(--background)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <Link
          href="/escritor"
          className="font-nav text-base uppercase tracking-[0.3em] sm:text-lg"
        >
          Antonio J. Monge
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          <nav
            aria-label="Secciones del portafolio literario"
            className="flex items-center gap-5 font-nav text-xs uppercase tracking-[0.2em]"
          >
            {writerNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`transition-colors hover:text-[var(--accent)] ${
                  isActive(item.href) ? "text-[var(--accent)]" : "text-muted"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <IdentitySwitcher />
          <ThemeToggle />
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="writer-mobile-menu"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="p-1 lg:hidden"
        >
          {open ? (
            <X size={26} aria-hidden="true" />
          ) : (
            <Menu size={26} aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <div
          id="writer-mobile-menu"
          className="border-t border-theme bg-[var(--band)] lg:hidden"
        >
          <nav
            aria-label="Secciones del portafolio literario (móvil)"
            className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4 font-nav text-sm uppercase tracking-[0.2em]"
          >
            {writerNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`py-2.5 transition-colors hover:text-[var(--accent)] ${
                  isActive(item.href) ? "text-[var(--accent)]" : "text-muted"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex items-center justify-between gap-4 border-t border-theme pt-4">
              <IdentitySwitcher />
              <ThemeToggle />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
