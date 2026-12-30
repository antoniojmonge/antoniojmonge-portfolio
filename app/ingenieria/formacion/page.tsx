import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageIntro from "@/components/engineering/PageIntro";
import PlaceholderNote from "@/components/ui/PlaceholderNote";
import { education, certifications } from "@/data/engineering";

export const metadata: Metadata = {
  title: "Formación",
  description:
    "Estudios, cursos y certificaciones de Antonio J. Monge.",
  alternates: { canonical: "/ingenieria/formacion" },
};

export default function FormacionPage() {
  return (
    <Container className="py-16 sm:py-20">
      <PageIntro kicker="Academia" title="Formación">
        Estudios, cursos y certificaciones.
      </PageIntro>

      <div className="grid gap-10 md:grid-cols-2">
        <section>
          <h2 className="font-ui text-sm uppercase tracking-[0.25em] text-[var(--accent)]">
            Educación
          </h2>
          {education.length === 0 ? (
            <div className="mt-4">
              <PlaceholderNote>
                Formación académica pendiente de completar
              </PlaceholderNote>
            </div>
          ) : (
            <ul className="mt-4 space-y-4">
              {education.map((item) => (
                <li key={item.degree} className="engineering-card p-5">
                  <h3 className="font-title text-xl font-semibold">
                    {item.degree}
                  </h3>
                  <p className="mt-1 font-ui text-sm text-[var(--accent)]">
                    {item.institution} · {item.period}
                  </p>
                  <p className="mt-2 text-sm text-body">{item.description}</p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section>
          <h2 className="font-ui text-sm uppercase tracking-[0.25em] text-[var(--accent)]">
            Cursos y certificaciones
          </h2>
          {certifications.length === 0 ? (
            <div className="mt-4">
              <PlaceholderNote>
                Cursos y certificaciones pendientes de completar
              </PlaceholderNote>
            </div>
          ) : (
            <ul className="mt-4 space-y-4">
              {certifications.map((item) => (
                <li key={item.name} className="engineering-card p-5">
                  <h3 className="font-title text-xl font-semibold">
                    {item.name}
                  </h3>
                  <p className="mt-1 font-ui text-sm text-[var(--accent)]">
                    {item.issuer} · {item.year}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </Container>
  );
}
