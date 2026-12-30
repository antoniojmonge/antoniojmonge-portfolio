import { site } from "@/data/site";
import type { WriterWork } from "@/data/writer";

export function personJsonLd(name: string = site.name) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    url: site.domain,
    jobTitle: ["Ingeniero de Sistemas", "Escritor"],
    sameAs: [
      site.socials.instagram,
      site.socials.tiktok,
      site.socials.github,
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.domain,
  };
}

export function bookJsonLd(work: WriterWork) {
  return {
    "@context": "https://schema.org",
    "@type": "Book",
    name: work.title,
    author: { "@type": "Person", name: site.name },
    description: work.description,
    inLanguage: "es",
  };
}
