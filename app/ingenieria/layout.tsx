import type { Metadata } from "next";
import type { ReactNode } from "react";
import EngineeringDock from "@/components/engineering/EngineeringDock";
import EngineeringRightLinks from "@/components/engineering/EngineeringRightLinks";
import ThemeToggle from "@/components/shared/ThemeToggle";
import SiteFooter from "@/components/shared/SiteFooter";
import SkipLink from "@/components/shared/SkipLink";

export const metadata: Metadata = {
  title: {
    default: "Ingeniería de Sistemas",
    template: "%s · Ingeniería · Luis Jara M.",
  },
  description:
    "Portafolio de ingeniería de sistemas de Luis Jara M.: proyectos, habilidades, experiencia y contacto.",
  openGraph: {
    title: "Ingeniería de Sistemas · Luis Jara M.",
    description:
      "Portafolio profesional de ingeniería de sistemas: proyectos y soluciones tecnológicas.",
    url: "/ingenieria",
    images: [{ url: "/og/og-ingenieria.png", width: 1200, height: 630 }],
  },
};

export default function EngineeringLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="theme-engineering relative min-h-screen overflow-x-hidden font-ui text-[var(--foreground)]">
      <SkipLink />
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[var(--background)]" />
        <div className="lite-grid absolute inset-0 opacity-40" />
        <div className="lite-glow absolute inset-0" />
      </div>

      {/* Navegación de ingeniería: iconos a la izquierda (móvil: barra inferior) */}
      <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 md:bottom-auto md:left-4 md:top-1/2 md:-translate-x-0 md:-translate-y-1/2">
        <EngineeringDock />
      </div>

      {/* Portal y Escritor a la derecha, tema encima */}
      <div className="fixed right-4 top-4 z-40 md:top-1/2 md:-translate-y-1/2">
        <div className="flex items-center gap-2 md:flex-col md:items-center md:gap-4">
          <ThemeToggle />
          <EngineeringRightLinks />
        </div>
      </div>

      <main id="contenido" className="pb-24 md:pb-0">
        {children}
      </main>
      <SiteFooter name="Luis Jara M." />
    </div>
  );
}
