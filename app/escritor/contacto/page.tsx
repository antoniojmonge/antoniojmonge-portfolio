import type { Metadata } from "next";
import SocialBand from "@/components/shared/SocialBand";
import WriterIntro from "@/components/writer/WriterIntro";
import BuyLinks from "@/components/writer/BuyLinks";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacto y adquisición de obras de Antonio J. Monge: redes sociales y opciones de compra.",
  alternates: { canonical: "/escritor/contacto" },
};

export default function ContactoPage() {
  return (
    <>
      <div className="mx-auto max-w-5xl px-8 pb-8 pt-20">
        <WriterIntro kicker="Contacto" title="Contacto">
          Redes, consultas y adquisición de obras.
        </WriterIntro>

        <h2 className="mb-4 font-title text-2xl">Adquirir Estirpe Impura</h2>
        <BuyLinks />
      </div>
      <SocialBand />
    </>
  );
}
