import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedContent from "@/components/AnimatedContent";
import SplitText from "@/components/SplitText";
import CvActions from "@/components/engineering/CvActions";
import ProjectBlock from "@/components/engineering/ProjectBlock";
import JsonLd from "@/components/shared/JsonLd";
import { personJsonLd } from "@/lib/seo";
import {
  careerDistribution,
  certifications,
  education,
  engineeringProfile,
  engineeringProjects,
  experience,
  internships,
  research,
  skillGroups,
  softSkills,
} from "@/data/engineering";

export const metadata: Metadata = {
  title: { absolute: "Ingeniería de Sistemas — Luis Jara M." },
  description:
    "Portafolio de ingeniería de sistemas e informática de Luis Jara M.: experiencia, proyectos, habilidades, formación y contacto.",
  alternates: { canonical: "/ingenieria" },
};

const statLabel =
  "font-ui text-[10px] uppercase tracking-[0.25em] text-muted";
const statValue = "mt-2 text-base text-foreground";

export default function IngenieriaPage() {
  return (
    <>
      <JsonLd
        data={personJsonLd(engineeringProfile.name, engineeringProfile.role)}
      />

      {/* INICIO */}
      <section id="inicio" className="relative scroll-mt-24">
        <Container className="py-20 sm:py-24">
          <AnimatedContent distance={40} duration={0.8} ease="power3.out">
            <p className="font-ui text-[11px] uppercase tracking-[0.3em] text-[var(--accent)]">
              Ingeniería de Sistemas e Informática
            </p>
            <div className="mt-3">
              <SplitText
                text={engineeringProfile.name}
                tag="h1"
                className="font-title text-5xl font-bold tracking-[0.02em] sm:text-7xl"
                textAlign="left"
                delay={45}
                duration={0.9}
                ease="power3.out"
                threshold={0.05}
              />
            </div>
            <p className="mt-4 font-ui text-lg text-body sm:text-xl">
              {engineeringProfile.tagline}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-body">
              {engineeringProfile.intro}
            </p>

            <div className="mt-7 flex flex-wrap gap-2 font-ui text-[11px] uppercase tracking-[0.16em] text-muted">
              <span className="rounded-full border border-theme px-3 py-1.5">
                Desde {engineeringProfile.experienceStart} en TI
              </span>
              <span className="rounded-full border border-theme px-3 py-1.5">
                {engineeringProfile.location}
              </span>
              <span className="rounded-full border border-theme px-3 py-1.5">
                {engineeringProfile.role}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#proyectos"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-[#04141a] transition-colors hover:bg-[var(--accent-hover)]"
              >
                Ver proyectos <span aria-hidden="true">↓</span>
              </a>
              <a
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-lg border border-theme px-6 py-3 font-ui text-xs uppercase tracking-[0.2em] text-body transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Contacto
              </a>
            </div>
          </AnimatedContent>
        </Container>
      </section>

      {/* SOBRE MÍ */}
      <section
        id="sobre-mi"
        className="scroll-mt-24 border-t border-theme"
      >
        <Container className="py-20">
          <AnimatedContent distance={40} duration={0.8} ease="power3.out">
            <SectionHeading kicker="Perfil" title="Sobre mí" />

            <div className="mt-10 grid items-stretch gap-10 lg:grid-cols-[320px_1fr]">
              <div className="relative min-h-[420px] overflow-hidden rounded-2xl border border-theme">
                <Image
                  src={engineeringProfile.photo}
                  alt={engineeringProfile.name}
                  fill
                  sizes="(min-width: 1024px) 320px, 100vw"
                  className="object-cover"
                  priority
                />
              </div>

              <div className="space-y-6">
                <p className="text-lg leading-relaxed text-body">
                  {engineeringProfile.bio}
                </p>

                <dl className="grid gap-4 sm:grid-cols-2">
                  <div className="engineering-card p-5">
                    <dt className={statLabel}>Rol</dt>
                    <dd className={statValue}>{engineeringProfile.role}</dd>
                  </div>
                  <div className="engineering-card p-5">
                    <dt className={statLabel}>Ubicación</dt>
                    <dd className={statValue}>{engineeringProfile.location}</dd>
                  </div>
                  <div className="engineering-card p-5">
                    <dt className={statLabel}>Experiencia</dt>
                    <dd className={statValue}>
                      Desde {engineeringProfile.experienceStart}
                    </dd>
                  </div>
                  <div className="engineering-card p-5">
                    <dt className={statLabel}>Licencia de conducir</dt>
                    <dd className={statValue}>{engineeringProfile.license}</dd>
                  </div>
                </dl>

                <blockquote className="border-l-2 border-[var(--accent)] pl-4 font-title text-xl uppercase tracking-[0.04em] text-quote">
                  “Con el entusiasmo de continuar aprendiendo diversas ramas de
                  la ingeniería.”
                </blockquote>
              </div>
            </div>
          </AnimatedContent>
        </Container>
      </section>

      {/* EXPERIENCIA */}
      <section
        id="experiencia"
        className="scroll-mt-24 border-t border-theme"
      >
        <Container className="py-20">
          <AnimatedContent distance={40} duration={0.8} ease="power3.out">
            <SectionHeading
              kicker="Trayectoria"
              title="Experiencia"
              description="Experiencia laboral y prácticas preprofesionales."
            />

            <div className="mt-10 space-y-6">
              {experience.map((item) => (
                <article
                  key={`${item.company}-${item.role}`}
                  className="engineering-card p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-title text-2xl uppercase tracking-[0.05em]">
                      {item.role}
                    </h3>
                    <span className="font-ui text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 font-ui text-sm text-muted">
                    {item.company}
                  </p>
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-body">
                    {item.items.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <h3 className="mt-12 font-title text-2xl uppercase tracking-[0.05em]">
              Prácticas preprofesionales
            </h3>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {internships.map((item) => (
                <article
                  key={`${item.company}-${item.role}`}
                  className="engineering-card p-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-title text-xl uppercase tracking-[0.05em]">
                      {item.role}
                    </h4>
                    <span className="font-ui text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 font-ui text-sm text-muted">
                    {item.company}
                  </p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-body">
                    {item.items.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </AnimatedContent>
        </Container>
      </section>

      {/* PROYECTOS */}
      <section
        id="proyectos"
        className="scroll-mt-24 border-t border-theme"
      >
        <Container className="py-20">
          <AnimatedContent distance={40} duration={0.8} ease="power3.out">
            <SectionHeading
              kicker="Trabajo"
              title="Proyectos"
              description="Proyectos y colaboraciones. Abre cada ficha técnica para ver el detalle."
            />

            <div className="mt-10 grid gap-6">
              {engineeringProjects.map((project) => (
                <ProjectBlock key={project.slug} project={project} />
              ))}
            </div>
          </AnimatedContent>
        </Container>
      </section>

      {/* HABILIDADES */}
      <section
        id="habilidades"
        className="scroll-mt-24 border-t border-theme"
      >
        <Container className="py-20">
          <AnimatedContent distance={40} duration={0.8} ease="power3.out">
            <SectionHeading kicker="Capacidades" title="Habilidades" />

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <section key={group.category} className="engineering-card p-6">
                  <h3 className="font-ui text-sm uppercase tracking-[0.22em] text-[var(--accent)]">
                    {group.category}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded border border-theme px-3 py-1.5 font-ui text-xs text-body"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>

            <div className="mt-12 grid gap-12 lg:grid-cols-2">
              <div>
                <h3 className="font-title text-2xl uppercase tracking-[0.05em]">
                  Habilidades blandas
                </h3>
                <ul className="mt-6 space-y-5">
                  {softSkills.map((skill) => (
                    <li key={skill.name}>
                      <div className="flex justify-between font-ui text-[11px] uppercase tracking-[0.16em] text-muted">
                        <span>{skill.name}</span>
                        <span>{skill.value}%</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]">
                        <div
                          className="h-full rounded-full bg-[var(--accent)]"
                          style={{ width: `${skill.value}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-title text-2xl uppercase tracking-[0.05em]">
                  Distribución de hoja de vida
                </h3>
                <ul className="mt-6 space-y-5">
                  {careerDistribution.map((item) => (
                    <li key={item.name}>
                      <div className="flex justify-between font-ui text-[11px] uppercase tracking-[0.16em] text-muted">
                        <span>{item.name}</span>
                        <span>{item.value}%</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]">
                        <div
                          className="h-full rounded-full bg-[var(--accent)]"
                          style={{ width: `${item.value}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimatedContent>
        </Container>
      </section>

      {/* FORMACIÓN */}
      <section
        id="formacion"
        className="scroll-mt-24 border-t border-theme"
      >
        <Container className="py-20">
          <AnimatedContent distance={40} duration={0.8} ease="power3.out">
            <SectionHeading kicker="Academia" title="Formación" />

            <div className="mt-10 grid gap-12 lg:grid-cols-2">
              <div>
                <h3 className="font-title text-2xl uppercase tracking-[0.05em]">
                  Educación
                </h3>
                <ul className="mt-5 space-y-4">
                  {education.map((item) => (
                    <li key={item.degree} className="engineering-card p-5">
                      <h4 className="font-title text-xl">
                        {item.degree}
                      </h4>
                      <p className="mt-1 font-ui text-sm text-[var(--accent)]">
                        {item.institution} · {item.period}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-title text-2xl uppercase tracking-[0.05em]">
                  Certificaciones
                </h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {certifications.map((item) => (
                    <li key={item.name} className="engineering-card p-4">
                      <p className="font-ui text-sm uppercase tracking-[0.12em] text-foreground">
                        {item.name}
                      </p>
                      <p className="mt-1 font-ui text-xs text-muted">
                        {item.year}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="font-title text-2xl uppercase tracking-[0.05em]">
                Investigación
              </h3>
              {research.map((item) => (
                <div key={item.title} className="engineering-card mt-5 p-5">
                  <p className="text-sm leading-relaxed text-body">
                    “{item.title}”
                  </p>
                  <p className="mt-2 font-ui text-xs uppercase tracking-[0.18em] text-muted">
                    {item.venue} · {item.year}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedContent>
        </Container>
      </section>

      {/* CV */}
      <section id="cv" className="scroll-mt-24 border-t border-theme">
        <Container className="py-20">
          <AnimatedContent distance={40} duration={0.8} ease="power3.out">
            <SectionHeading
              kicker="Currículum"
              title="CV"
              description="Versión web del currículum. Puedes imprimirla o guardarla como PDF."
            />

            <div className="mt-8">
              <CvActions />
            </div>

            <section className="engineering-card mt-10 max-w-3xl space-y-8 p-8">
              <header>
                <h3 className="font-title text-3xl uppercase tracking-[0.05em]">
                  {engineeringProfile.name}
                </h3>
                <p className="mt-1 font-ui text-sm text-[var(--accent)]">
                  {engineeringProfile.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-body">
                  {engineeringProfile.intro}
                </p>
              </header>

              <div>
                <h4 className="font-ui text-xs uppercase tracking-[0.25em] text-muted">
                  Experiencia
                </h4>
                <ul className="mt-3 space-y-3">
                  {experience.map((item) => (
                    <li key={`${item.company}-${item.role}`} className="text-sm text-body">
                      <span className="font-semibold text-foreground">
                        {item.role}
                      </span>{" "}
                      — {item.company} ({item.period})
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-ui text-xs uppercase tracking-[0.25em] text-muted">
                  Formación
                </h4>
                <ul className="mt-3 space-y-2">
                  {education.map((item) => (
                    <li key={item.degree} className="text-sm text-body">
                      {item.degree} — {item.institution} ({item.period})
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-ui text-xs uppercase tracking-[0.25em] text-muted">
                  Proyectos
                </h4>
                <ul className="mt-3 space-y-2">
                  {engineeringProjects.map((project) => (
                    <li key={project.slug} className="text-sm text-body">
                      <span className="font-semibold text-foreground">
                        {project.name}
                      </span>{" "}
                      — {project.subtitle}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-ui text-xs uppercase tracking-[0.25em] text-muted">
                  Contacto
                </h4>
                <ul className="mt-3 space-y-1 text-sm text-body">
                  <li>{engineeringProfile.email}</li>
                  <li>{engineeringProfile.phone}</li>
                  <li>{engineeringProfile.location}</li>
                </ul>
              </div>
            </section>
          </AnimatedContent>
        </Container>
      </section>

      {/* CONTACTO */}
      <section
        id="contacto"
        className="scroll-mt-24 border-t border-theme"
      >
        <Container className="py-20">
          <AnimatedContent distance={40} duration={0.8} ease="power3.out">
            <SectionHeading
              kicker="Contacto"
              title="Hablemos"
              description="Canales disponibles para contacto profesional."
            />

            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <li className="engineering-card p-6">
                <p className={statLabel}>Email</p>
                <a
                  href={`mailto:${engineeringProfile.email}`}
                  className="mt-2 block break-all text-base text-foreground transition-colors hover:text-[var(--accent)]"
                >
                  {engineeringProfile.email}
                </a>
              </li>
              <li className="engineering-card p-6">
                <p className={statLabel}>Teléfono / WhatsApp</p>
                <a
                  href="https://wa.me/51989942009"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block text-base text-foreground transition-colors hover:text-[var(--accent)]"
                >
                  {engineeringProfile.phone} ↗
                </a>
              </li>
              <li className="engineering-card p-6">
                <p className={statLabel}>GitHub</p>
                <a
                  href="https://github.com/antoniojmonge"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block text-base text-foreground transition-colors hover:text-[var(--accent)]"
                >
                  github.com/antoniojmonge ↗
                </a>
              </li>
              <li className="engineering-card p-6">
                <p className={statLabel}>Ubicación</p>
                <p className="mt-2 text-base text-foreground">
                  {engineeringProfile.location}
                </p>
              </li>
              <li className="engineering-card p-6">
                <p className={statLabel}>Disponibilidad</p>
                <p className="mt-2 text-base text-foreground">
                  {engineeringProfile.availability}
                </p>
              </li>
              <li className="engineering-card p-6">
                <p className={statLabel}>Licencia de conducir</p>
                <p className="mt-2 text-base text-foreground">
                  {engineeringProfile.license}
                </p>
              </li>
            </ul>
          </AnimatedContent>
        </Container>
      </section>
    </>
  );
}
