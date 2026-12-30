import type { Metadata } from "next";
import AnimatedContent from "@/components/AnimatedContent";
import SplitText from "@/components/SplitText";
import ProjectBlock from "@/components/engineering/ProjectBlock";
import EyebrowBadge from "@/components/engineering/EyebrowBadge";
import EngHeading from "@/components/engineering/EngHeading";
import EngineeringProfileCard from "@/components/engineering/EngineeringProfileCard";
import ExperienceAccordion from "@/components/engineering/ExperienceAccordion";
import SkillsCarousel from "@/components/engineering/SkillsCarousel";
import JsonLd from "@/components/shared/JsonLd";
import { personJsonLd } from "@/lib/seo";
import {
  certifications,
  companies,
  education,
  engineeringProfile,
  engineeringProjects,
  research,
} from "@/data/engineering";

export const metadata: Metadata = {
  title: { absolute: "Ingeniería de Sistemas — Luis Jara M." },
  description:
    "Portafolio de ingeniería de sistemas e informática de Luis Jara M.: experiencia, proyectos, habilidades, formación y contacto.",
  alternates: { canonical: "/ingenieria" },
};

export default function IngenieriaPage() {
  return (
    <>
      <JsonLd
        data={personJsonLd(engineeringProfile.name, engineeringProfile.role)}
      />

      <div className="min-h-screen">
        {/* Fondo de video solo en la columna informativa */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-y-0 left-0 right-0 -z-10 overflow-hidden lg:left-[clamp(240px,20vw,360px)]"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover opacity-25"
          >
            <source src="/videos/fondo.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[var(--background)]/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--background)] via-transparent to-[var(--background)]/40" />
        </div>

        <EngineeringProfileCard />

        <div className="eng-main px-4 pb-10 pt-6 sm:px-6 lg:pb-14 lg:pt-14">
          <div className="space-y-24">
            {/* INICIO */}
            <section
              id="inicio"
              className="flex min-h-[70vh] scroll-mt-24 flex-col justify-center lg:min-h-[calc(100vh-7rem)]"
            >
              <AnimatedContent
                className="w-full text-center"
                distance={40}
                duration={0.8}
                ease="power3.out"
              >
                <EyebrowBadge>Hola, soy Luis Jara M.</EyebrowBadge>

                <h1 className="mx-auto mt-6 max-w-4xl font-eng text-5xl font-light leading-[1.03] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
                  <span className="block">
                    <SplitText
                      text="En constancia de la"
                      tag="span"
                      className="inline-block"
                      textAlign="center"
                      delay={26}
                      duration={0.8}
                      ease="power3.out"
                      threshold={0.05}
                    />
                  </span>
                  <span className="block text-gradient-accent">
                    moderna tecnología.
                  </span>
                </h1>

                <p className="mx-auto mt-10 max-w-2xl text-base leading-relaxed text-body">
                  <strong className="font-semibold text-foreground">
                    Ingeniero en Sistemas e Informática
                  </strong>{" "}
                  con experiencia en administración de infraestructura: soporte
                  TI, redes, servidores, bases de datos y desarrollo. Inicié en
                  el entorno laboral desde el 2019
                </p>

                <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href="#proyectos"
                    className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#1f7f9e] via-[#2f8fb0] to-[#63c3e0] py-1.5 pl-6 pr-1.5 font-eng text-xs font-semibold uppercase tracking-[0.16em] text-[#04141a] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_22px_rgba(47,143,176,0.45)]"
                  >
                    Ver proyectos
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[#04141a] text-white transition-transform duration-300 group-hover:translate-y-0.5"
                    >
                      ↓
                    </span>
                  </a>
                  <a
                    href="/cv/luis-jara-monge-cv.pdf"
                    download="CV-Luis-Jara-Monge.pdf"
                    className="group inline-flex items-center gap-3 rounded-full border border-theme py-1.5 pl-6 pr-1.5 font-eng text-xs font-semibold uppercase tracking-[0.16em] text-foreground transition-all duration-300 hover:border-[var(--accent)]"
                  >
                    Descargar CV
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--foreground)] text-[var(--background)] transition-transform duration-300 group-hover:translate-x-0.5"
                    >
                      ↗
                    </span>
                  </a>
                </div>
              </AnimatedContent>
            </section>

            {/* SOBRE MÍ */}
            <section id="sobre-mi" className="scroll-mt-24">
              <AnimatedContent distance={40} duration={0.8} ease="power3.out">
                <EngHeading
                  badge="Perfil"
                  lines={[
                    { text: "Mi trayectoria" },
                    { text: "y visión", accent: true },
                  ]}
                />

                <div className="mt-8 space-y-6">
                  <p className="text-lg leading-relaxed text-body">
                    {engineeringProfile.bio}
                  </p>

                  <blockquote className="border-l-2 border-[var(--accent)] pl-4 font-eng text-xl font-normal italic leading-snug text-quote">
                    Porque nunca se termina de aprender...
                  </blockquote>
                </div>
              </AnimatedContent>
            </section>

            {/* EXPERIENCIA */}
            <section id="experiencia" className="scroll-mt-24">
              <AnimatedContent distance={40} duration={0.8} ease="power3.out">
                <EngHeading
                  badge="Resume"
                  lines={[
                    { text: "Experiencia" },
                    { text: "profesional", accent: true },
                  ]}
                />

                <ExperienceAccordion />
              </AnimatedContent>
            </section>

            {/* PROYECTOS */}
            <section id="proyectos" className="scroll-mt-24">
              <AnimatedContent distance={40} duration={0.8} ease="power3.out">
                <EngHeading
                  badge="Projects"
                  lines={[
                    { text: "Proyectos donde" },
                    { text: "la idea se vuelve solución", accent: true },
                  ]}
                />

                <div className="mt-8 grid gap-6">
                  {engineeringProjects.map((project) => (
                    <ProjectBlock key={project.slug} project={project} />
                  ))}
                </div>
              </AnimatedContent>
            </section>

            {/* HABILIDADES */}
            <section id="habilidades" className="scroll-mt-24">
              <AnimatedContent distance={40} duration={0.8} ease="power3.out">
                <EngHeading
                  badge="Skills"
                  lines={[
                    { text: "Mis" },
                    { text: "superpoderes", accent: true },
                  ]}
                />

                <SkillsCarousel />
              </AnimatedContent>
            </section>

            {/* FORMACIÓN */}
            <section id="formacion" className="scroll-mt-24">
              <AnimatedContent distance={40} duration={0.8} ease="power3.out">
                <EngHeading
                  badge="Formación"
                  lines={[
                    { text: "Pensador creativo" },
                    { text: "Diseñador, autodidacta", accent: true },
                  ]}
                />

                <div className="mt-8 grid gap-10 lg:grid-cols-2">
                  <div>
                    <h3 className="font-eng text-2xl font-bold tracking-[-0.02em]">
                      Educación
                    </h3>
                    <ul className="mt-5 space-y-4">
                      {education.map((item) => (
                        <li key={item.degree} className="engineering-card p-5">
                          <h4 className="font-eng text-lg font-semibold tracking-[-0.01em]">
                            {item.degree}
                          </h4>
                          <p className="mt-1 font-eng text-sm text-[var(--accent)]">
                            {item.institution} · {item.period}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-eng text-2xl font-bold tracking-[-0.02em]">
                      Certificaciones
                    </h3>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {certifications.map((item) => (
                        <li key={item.name} className="engineering-card p-4">
                          <p className="font-eng text-sm font-semibold uppercase tracking-[0.1em] text-foreground">
                            {item.name}
                          </p>
                          <p className="mt-1 font-eng text-xs text-muted">
                            {item.year}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-10 text-center">
                  <h3 className="text-center font-eng text-2xl font-bold tracking-[-0.02em]">
                    Investigación
                  </h3>
                  {research.map((item) => (
                    <div key={item.title} className="mt-4 p-6 text-center">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-sm leading-relaxed text-body underline decoration-[var(--border)] underline-offset-4 transition-colors hover:text-[var(--accent)]"
                      >
                        “{item.title}”
                      </a>
                      <p className="mt-2 font-eng text-xs uppercase tracking-[0.16em] text-muted">
                        {item.venue} · {item.year}
                      </p>
                    </div>
                  ))}
                </div>
              </AnimatedContent>
            </section>

            {/* EMPRESAS */}
            <section id="empresas" className="scroll-mt-24">
              <AnimatedContent distance={40} duration={0.8} ease="power3.out">
                <EyebrowBadge>Empresas</EyebrowBadge>
                <div className="mt-10 flex flex-wrap items-center justify-center gap-10 sm:gap-16">
                  {companies.map((company) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={company.name}
                      src={company.logo}
                      alt={company.name}
                      loading="lazy"
                      decoding="async"
                      className={`company-logo w-auto max-w-[200px] object-contain ${
                        company.className ?? "h-12 sm:h-16"
                      }`}
                    />
                  ))}
                </div>
              </AnimatedContent>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
