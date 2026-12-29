import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageIntro from "@/components/engineering/PageIntro";
import PlaceholderNote from "@/components/ui/PlaceholderNote";
import { skillGroups } from "@/data/engineering";

export const metadata: Metadata = {
  title: "Habilidades",
  description:
    "Tecnologías y conocimientos de Antonio J. Monge organizados por categorías.",
  alternates: { canonical: "/ingenieria/habilidades" },
};

export default function HabilidadesPage() {
  return (
    <Container className="py-16 sm:py-20">
      <PageIntro kicker="Capacidades" title="Habilidades">
        Tecnologías y conocimientos organizados por categorías.
      </PageIntro>

      <div className="grid gap-6 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <section key={group.category} className="engineering-card p-6">
            <h2 className="font-ui text-sm uppercase tracking-[0.22em] text-[var(--accent)]">
              {group.category}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded border border-theme px-3 py-1.5 font-ui text-xs text-body"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-10">
        <PlaceholderNote>
          Listado inicial basado en los proyectos; pendiente ampliar y validar
        </PlaceholderNote>
      </div>
    </Container>
  );
}
