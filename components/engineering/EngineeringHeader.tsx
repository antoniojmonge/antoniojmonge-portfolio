"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import IdentitySwitcher from "@/components/shared/IdentitySwitcher";
import { engineeringNav } from "@/lib/navigation";

export default function EngineeringHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href ||
    (href !== "/ingenieria" && pathname.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-theme bg-[var(--background)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
        <Link
          href="/ingenieria"
          className="shrink-0 whitespace-nowrap font-title text-sm font-semibold uppercase tracking-[0.16em] sm:text-base"
          aria-label="Ingeniería — Antonio J. Monge"
        >
          Antonio J. Monge
        </Link>

        <div className="hidden items-center gap-5 xl:flex">
          <nav
            aria-label="Secciones de ingeniería"
            className="flex items-center gap-4 font-ui text-[10px] uppercase tracking-[0.16em]"
          >
            {engineeringNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`whitespace-nowrap transition-colors hover:text-[var(--accent)] ${
                  isActive(item.href) ? "text-[var(--accent)]" : "text-muted"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <IdentitySwitcher />
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="eng-mobile-menu"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="p-1 xl:hidden"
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
          id="eng-mobile-menu"
          className="border-t border-theme bg-[var(--band)] xl:hidden"
        >
          <nav
            aria-label="Secciones de ingeniería (móvil)"
            className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4 font-ui text-xs uppercase tracking-[0.18em]"
          >
            {engineeringNav.map((item) => (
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
            <div className="mt-3 border-t border-theme pt-4">
              <IdentitySwitcher />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
