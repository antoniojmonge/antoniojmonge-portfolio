import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/ui/Container";
import PageIntro from "@/components/engineering/PageIntro";
import PlaceholderNote from "@/components/ui/PlaceholderNote";
import { engineeringProfile } from "@/data/engineering";

export const metadata: Metadata = {
  title: "Sobre mí",
  description:
    "Perfil profesional de Antonio J. Monge como ingeniero de sistemas.",
  alternates: { canonical: "/ingenieria/sobre-mi" },
};

export default function SobreMiPage() {
  return (
    <Container className="py-16 sm:py-20">
      <PageIntro kicker="Perfil" title="Sobre mí" />

      <div className="grid items-stretch gap-12 lg:grid-cols-[320px_1fr]">
        <div className="relative min-h-[360px] overflow-hidden rounded-2xl border border-theme">
          <Image
            src={engineeringProfile.photo}
            alt="Antonio J. Monge"
            fill
            sizes="(min-width: 1024px) 320px, 100vw"
            className="object-cover grayscale-[40%]"
          />
        </div>

        <div className="space-y-6">
          <p className="text-lg leading-relaxed text-body">
            {engineeringProfile.intro}
          </p>

          {engineeringProfile.bio ? (
            <p className="text-lg leading-relaxed text-body">
              {engineeringProfile.bio}
            </p>
          ) : (
            <PlaceholderNote>
              Biografía profesional pendiente de completar
            </PlaceholderNote>
          )}

          <dl className="grid gap-5 sm:grid-cols-2">
            <div className="engineering-card p-5">
              <dt className="font-ui text-[10px] uppercase tracking-[0.25em] text-muted">
                Rol
              </dt>
              <dd className="mt-2 text-base text-foreground">
                {engineeringProfile.role}
              </dd>
            </div>
            <div className="engineering-card p-5">
              <dt className="font-ui text-[10px] uppercase tracking-[0.25em] text-muted">
                Ubicación
              </dt>
              <dd className="mt-2 text-base text-foreground">
                {engineeringProfile.location ?? "Pendiente de confirmar"}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </Container>
  );
}
