import type { Metadata } from "next";
import type { ReactNode } from "react";
import EngineeringHeader from "@/components/engineering/EngineeringHeader";
import SiteFooter from "@/components/shared/SiteFooter";
import SkipLink from "@/components/shared/SkipLink";

export const metadata: Metadata = {
  title: {
    default: "Ingeniería de Sistemas",
    template: "%s · Ingeniería · Antonio J. Monge",
  },
  description:
    "Portafolio de ingeniería de sistemas de Antonio J. Monge: proyectos, habilidades, experiencia y contacto.",
  openGraph: {
    title: "Ingeniería de Sistemas · Antonio J. Monge",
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
      <EngineeringHeader />
      <main id="contenido" className="pt-24">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
