import type { Metadata } from "next";
import EditorialsSection from "@/components/writer/EditorialsSection";
import UpcomingSection from "@/components/writer/UpcomingSection";

export const metadata: Metadata = {
  title: "Publicaciones",
  description:
    "Editoriales y próxima publicación de Antonio J. Monge: Senseless y colaboraciones con sellos editoriales.",
  alternates: { canonical: "/escritor/publicaciones" },
};

export default function PublicacionesPage() {
  return (
    <>
      <UpcomingSection />
      <EditorialsSection />
    </>
  );
}
