import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import PageIntro from "@/components/engineering/PageIntro";
import PlaceholderNote from "@/components/ui/PlaceholderNote";
import ExternalLink from "@/components/ui/ExternalLink";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Canales de contacto profesional de Antonio J. Monge.",
  alternates: { canonical: "/ingenieria/contacto" },
};

export default function ContactoPage() {
  const channels = [
    { label: "GitHub", href: site.socials.github, value: "github.com/antoniojmonge" },
    { label: "WhatsApp", href: site.socials.whatsapp, value: site.socials.whatsappNumber },
    { label: "Instagram", href: site.socials.instagram, value: "@antoniojmonge" },
  ];

  return (
    <Container className="py-16 sm:py-20">
      <PageIntro kicker="Contacto" title="Hablemos">
        Canales disponibles para contacto profesional.
      </PageIntro>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {channels.map((channel) => (
          <li key={channel.label} className="engineering-card p-6">
            <p className="font-ui text-[10px] uppercase tracking-[0.25em] text-muted">
              {channel.label}
            </p>
            <ExternalLink
              href={channel.href}
              className="mt-2 text-base text-foreground"
            >
              {channel.value}
            </ExternalLink>
          </li>
        ))}
      </ul>

      <div className="mt-10">
        <PlaceholderNote>
          Correo profesional y LinkedIn pendientes de confirmar
        </PlaceholderNote>
      </div>
    </Container>
  );
}
