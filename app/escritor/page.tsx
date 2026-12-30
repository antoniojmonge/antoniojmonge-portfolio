import type { Metadata } from "next";
import WriterHero from "@/components/writer/WriterHero";
import FeaturedBook from "@/components/writer/FeaturedBook";
import BiographySection from "@/components/writer/BiographySection";
import WorksSection from "@/components/writer/WorksSection";
import UpcomingSection from "@/components/writer/UpcomingSection";
import EditorialsSection from "@/components/writer/EditorialsSection";
import WriterContactSection from "@/components/writer/WriterContactSection";
import JsonLd from "@/components/shared/JsonLd";
import { bookJsonLd, personJsonLd } from "@/lib/seo";
import { writerWorks } from "@/data/writer";

export const metadata: Metadata = {
  description:
    "Obras de Antonio J. Monge: Estirpe Impura, relatos publicados, editoriales y la próxima novela Senseless.",
  alternates: { canonical: "/escritor" },
};

export default function EscritorPage() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      {writerWorks.map((work) => (
        <JsonLd key={work.title} data={bookJsonLd(work)} />
      ))}

      <WriterHero />
      <FeaturedBook />
      <BiographySection />
      <WorksSection />
      <UpcomingSection />
      <EditorialsSection />
      <WriterContactSection />
    </>
  );
}
