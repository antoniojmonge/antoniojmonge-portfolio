import type { Metadata } from "next";
import WorksSection from "@/components/writer/WorksSection";
import EstirpeIndex from "@/components/writer/EstirpeIndex";
import JsonLd from "@/components/shared/JsonLd";
import { bookJsonLd, personJsonLd } from "@/lib/seo";
import { writerWorks } from "@/data/writer";

export const metadata: Metadata = {
  title: "Obras",
  description:
    "Obras publicadas de Antonio J. Monge: Estirpe Impura, Cántico de putrefacción y Hasta el último nacido.",
  alternates: { canonical: "/escritor/obras" },
};

export default function ObrasPage() {
  return (
    <>
      <JsonLd data={personJsonLd()} />
      {writerWorks.map((work) => (
        <JsonLd key={work.title} data={bookJsonLd(work)} />
      ))}
      <div className="pt-10">
        <WorksSection showHeading />
      </div>
      <EstirpeIndex />
    </>
  );
}
