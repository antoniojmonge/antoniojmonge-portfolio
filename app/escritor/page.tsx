import type { Metadata } from "next";
import Link from "next/link";
import WriterHero from "@/components/writer/WriterHero";
import FeaturedBook from "@/components/writer/FeaturedBook";
import WorksSection from "@/components/writer/WorksSection";
import UpcomingSection from "@/components/writer/UpcomingSection";
import JsonLd from "@/components/shared/JsonLd";
import { bookJsonLd, personJsonLd } from "@/lib/seo";
import { writerWorks } from "@/data/writer";

export const metadata: Metadata = {
  description:
    "Obras de Antonio J. Monge: Estirpe Impura, relatos publicados, editoriales y la próxima novela Senseless.",
  alternates: { canonical: "/escritor" },
};

const explore = [
  {
    href: "/escritor/sobre-mi",
    label: "Sobre mí",
    text: "Trayectoria y poética del autor.",
  },
  {
    href: "/escritor/obras",
    label: "Obras",
    text: "Antología y cuentos publicados.",
  },
  {
    href: "/escritor/publicaciones",
    label: "Publicaciones",
    text: "Editoriales y próximos lanzamientos.",
  },
  {
    href: "/escritor/contacto",
    label: "Contacto",
    text: "Redes y adquisición de obras.",
  },
];

export default function EscritorPage() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      {writerWorks.map((work) => (
        <JsonLd key={work.title} data={bookJsonLd(work)} />
      ))}

      <WriterHero />
      <FeaturedBook />

      <section className="border-t border-theme py-20">
        <div className="mx-auto max-w-6xl px-8">
          <h2 className="mb-12 text-center font-title text-4xl">Explora</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {explore.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl border border-theme p-6 transition hover:border-[var(--accent)]"
              >
                <h3 className="font-title text-2xl transition group-hover:text-[var(--accent)]">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm text-muted">{item.text}</p>
                <span className="mt-5 inline-block font-nav text-[11px] uppercase tracking-[0.25em] text-quote">
                  Entrar →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WorksSection />
      <UpcomingSection />
    </>
  );
}
