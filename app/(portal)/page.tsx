import type { Metadata } from "next";
import JsonLd from "@/components/shared/JsonLd";
import SkipLink from "@/components/shared/SkipLink";
import PortalSplit from "@/components/portal/PortalSplit";
import { personJsonLd, websiteJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Antonio J. Monge — Ingeniero de Sistemas y Escritor",
  },
  description:
    "Portal personal de Antonio J. Monge: dos disciplinas, una misma identidad. Explora el portafolio de Ingeniería de Sistemas y el portafolio literario.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Antonio J. Monge — Ingeniero de Sistemas y Escritor",
    description:
      "Dos disciplinas, una misma identidad. Ingeniería de Sistemas y literatura.",
    url: "/",
    images: [{ url: "/og/og-portal.png", width: 1200, height: 630 }],
  },
};

export default function PortalPage() {
  return (
    <div
      id="contenido"
      className="relative min-h-screen overflow-hidden text-[var(--foreground)]"
    >
      <SkipLink />
      <JsonLd data={personJsonLd()} />
      <JsonLd data={websiteJsonLd()} />

      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[var(--background)]" />
        <div className="lite-grid absolute inset-0 opacity-40" />
        <div className="lite-glow absolute inset-0" />
      </div>

      <PortalSplit />
    </div>
  );
}
