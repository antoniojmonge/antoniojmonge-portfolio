import type { Metadata } from "next";
import type { ReactNode } from "react";
import WriterDock from "@/components/writer/WriterDock";
import WriterLeftLinks from "@/components/writer/WriterLeftLinks";
import ThemeToggle from "@/components/shared/ThemeToggle";
import StarField from "@/components/shared/StarField";
import SiteFooter from "@/components/shared/SiteFooter";
import SkipLink from "@/components/shared/SkipLink";

export const metadata: Metadata = {
  title: {
    default: "Escritor",
    template: "%s · Escritor · Antonio J. Monge",
  },
  description:
    "Portafolio literario de Antonio J. Monge: horror psicológico, folk horror y horror corporal. Estirpe Impura, relatos publicados y próximas obras.",
  openGraph: {
    title: "Escritor · Antonio J. Monge",
    description:
      "Horror psicológico, folk horror y horror corporal. Obras, publicaciones y editoriales.",
    images: [{ url: "/og/og-escritor.png", width: 1200, height: 630 }],
  },
};

export default function WriterLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="theme-writer relative min-h-screen overflow-x-hidden text-[var(--foreground)]">
      <SkipLink />
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[var(--background)]" />
        <div className="lite-grid absolute inset-0 opacity-50" />
        <div className="lite-glow absolute inset-0" />
        <StarField />
      </div>
      {/* Accesos a Ingeniería y Portal (solo iconos) a la izquierda */}
      <div className="fixed left-4 top-4 z-40 md:top-1/2 md:-translate-y-1/2">
        <WriterLeftLinks />
      </div>

      {/* Tema en móvil arriba a la derecha */}
      <div className="fixed right-4 top-4 z-40 md:hidden">
        <ThemeToggle />
      </div>

      {/* Dock de navegación a la derecha (móvil: barra inferior) + tema encima */}
      <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 md:bottom-auto md:left-auto md:right-4 md:top-1/2 md:translate-x-0 md:-translate-y-1/2">
        <div className="flex flex-col items-center gap-4">
          <div className="hidden md:block">
            <ThemeToggle />
          </div>
          <WriterDock />
        </div>
      </div>

      <main id="contenido">{children}</main>
      <SiteFooter />
    </div>
  );
}
