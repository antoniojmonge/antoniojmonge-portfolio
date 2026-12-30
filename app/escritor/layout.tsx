import type { Metadata } from "next";
import type { ReactNode } from "react";
import WriterHeader from "@/components/writer/WriterHeader";
import WriterDock from "@/components/writer/WriterDock";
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
    <div className="theme-writer relative min-h-screen overflow-x-hidden bg-[var(--background)] text-[var(--foreground)]">
      <SkipLink />
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="lite-grid absolute inset-0 opacity-50" />
        <div className="lite-glow absolute inset-0" />
      </div>
      <WriterHeader />
      <div className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 md:block">
        <WriterDock />
      </div>
      <main id="contenido" className="pt-20">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
