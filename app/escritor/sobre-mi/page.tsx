import type { Metadata } from "next";
import BiographySection from "@/components/writer/BiographySection";
import SocialBand from "@/components/shared/SocialBand";

export const metadata: Metadata = {
  title: "Sobre mí",
  description:
    "Biografía y trayectoria literaria de Antonio J. Monge, autor de horror psicológico y folk horror.",
  alternates: { canonical: "/escritor/sobre-mi" },
};

export default function SobreMiPage() {
  return (
    <>
      <BiographySection />
      <SocialBand />
    </>
  );
}
