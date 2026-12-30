import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageIntro from "@/components/engineering/PageIntro";
import PlaceholderNote from "@/components/ui/PlaceholderNote";
import { experience } from "@/data/engineering";

export const metadata: Metadata = {
  title: "Experiencia",
  description:
    "Experiencia laboral y profesional de Antonio J. Monge como ingeniero de sistemas.",
  alternates: { canonical: "/ingenieria/experiencia" },
};

export default function ExperienciaPage() {
  return (
    <Container className="py-16 sm:py-20">
      <PageIntro kicker="Trayectoria" title="Experiencia">
        Experiencia laboral y profesional documentada.
      </PageIntro>

      {experience.length === 0 ? (
        <div className="engineering-card max-w-2xl p-8">
          <h2 className="font-title text-2xl font-semibold">
            Sin registros publicados todavía
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-body">
            Esta sección mostrará la experiencia laboral cuando se valide y
            confirme la información. No se publica información no verificada.
          </p>
          <div className="mt-5">
            <PlaceholderNote>
              Experiencia pendiente de completar
            </PlaceholderNote>
          </div>
        </div>
      ) : (
        <ul className="space-y-6">
          {experience.map((item) => (
            <li key={`${item.company}-${item.role}`} className="engineering-card p-6">
              <h2 className="font-title text-2xl font-semibold">{item.role}</h2>
              <p className="mt-1 font-ui text-sm text-[var(--accent)]">
                {item.company} · {item.period}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-body">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      )}
    </Container>
  );
}
