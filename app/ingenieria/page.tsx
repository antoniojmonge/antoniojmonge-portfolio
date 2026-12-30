import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import AnimatedContent from "@/components/AnimatedContent";
import SplitText from "@/components/SplitText";
import CvActions from "@/components/engineering/CvActions";
import ProjectBlock from "@/components/engineering/ProjectBlock";
import EyebrowBadge from "@/components/engineering/EyebrowBadge";
import EngHeading from "@/components/engineering/EngHeading";
import EngineeringProfileCard from "@/components/engineering/EngineeringProfileCard";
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
  "font-eng text-[10px] uppercase tracking-[0.18em] text-muted";
const statValue = "mt-2 text-base text-foreground";

export default function IngenieriaPage() {
  return (
    <>
      <JsonLd
        data={personJsonLd(engineeringProfile.name, engineeringProfile.role)}
      />

      <Container className="py-10 lg:py-14">
        <div className="grid items-start gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-12">
          <EngineeringProfileCard />

          <div className="min-w-0 space-y-24">
            {/* INICIO */}
            <section id="inicio" className="scroll-mt-24">
              <AnimatedContent distance={40} duration={0.8} ease="power3.out">
                <EyebrowBadge>Hola, soy Luis Jara M.</EyebrowBadge>

                <h1 className="mt-5 font-eng text-5xl font-bold leading-[1.05] tracking-[-0.025em] sm:text-6xl">
                  <span className="block">
                    <SplitText
                      text="Transformando ideas en"
                      tag="span"
                      className="inline-block"
                      textAlign="left"
                      delay={26}
                      duration={0.8}
                      ease="power3.out"
                      threshold={0.05}
                    />
                  </span>
                  <span className="block text-[var(--accent)]">
                    <SplitText
                      text="soluciones tecnológicas."
                      tag="span"
                      className="inline-block"
                      textAlign="left"
                      delay={26}
                      duration={0.8}
                      ease="power3.out"
                      threshold={0.05}
                    />
                  </span>
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-body">
                  {engineeringProfile.intro}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#proyectos"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 font-eng text-xs font-semibold uppercase tracking-[0.16em] text-[#04141a] transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    Ver proyectos <span aria-hidden="true">↓</span>
                  </a>
                  <a
                    href="#cv"
                    className="inline-flex items-center gap-2 rounded-full border border-theme px-7 py-3.5 font-eng text-xs font-semibold uppercase tracking-[0.16em] text-body transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    Descargar CV <span aria-hidden="true">↗</span>
                  </a>
                </div>

                <div className="mt-12 flex flex-wrap gap-10">
                  <div>
                    <p className="font-eng text-4xl font-bold">
                      {engineeringProfile.experienceStart}
                    </p>
                    <p className={`mt-2 ${statLabel}`}>
                      Inicio en el mercado laboral
                    </p>
                  </div>
                  <div>
                    <p className="font-eng text-4xl font-bold">62.5%</p>
                    <p className={`mt-2 ${statLabel}`}>TI en la hoja de vida</p>
                  </div>
                  <div>
                    <p className="font-eng text-4xl font-bold">100%</p>
                    <p className={`mt-2 ${statLabel}`}>
                      Fomentación de soluciones
                    </p>
                  </div>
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

                  <dl className="grid gap-4 sm:grid-cols-2">
                    <div className="engineering-card p-5">
                      <dt className={statLabel}>Rol</dt>
                      <dd className={statValue}>
                        {engineeringProfile.role}
                      </dd>
                    </div>
                    <div className="engineering-card p-5">
                      <dt className={statLabel}>Ubicación</dt>
                      <dd className={statValue}>
                        {engineeringProfile.location}
                      </dd>
                    </div>
                    <div className="engineering-card p-5">
                      <dt className={statLabel}>Disponibilidad</dt>
                      <dd className={statValue}>
                        {engineeringProfile.availability}
                      </dd>
                    </div>
                    <div className="engineering-card p-5">
                      <dt className={statLabel}>Licencia de conducir</dt>
                      <dd className={statValue}>
                        {engineeringProfile.license}
                      </dd>
                    </div>
                  </dl>

                  <blockquote className="border-l-2 border-[var(--accent)] pl-4 font-eng text-xl font-medium leading-snug text-quote">
                    “Con el entusiasmo de continuar aprendiendo diversas ramas
                    de la ingeniería.”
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

                <div className="mt-8">
                  {experience.map((item) => (
                    <article
                      key={`${item.company}-${item.role}`}
                      className="border-b border-theme py-7 first:pt-0"
                    >
                      <div className="grid gap-1.5 md:grid-cols-[1.1fr_1fr_auto] md:items-baseline md:gap-6">
                        <h3 className="font-eng text-xl font-semibold tracking-[-0.01em]">
                          {item.role}
                        </h3>
                        <p className="text-sm text-body">{item.company}</p>
                        <span className="font-eng text-[11px] uppercase tracking-[0.16em] text-[var(--accent)] md:text-right">
                          {item.period}
                        </span>
                      </div>
                      <ul className="mt-4 grid list-disc gap-1.5 pl-5 text-sm leading-relaxed text-body sm:grid-cols-2">
                        {item.items.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>

                <h3 className="mt-12 font-eng text-2xl font-bold tracking-[-0.02em]">
                  Prácticas preprofesionales
                </h3>
                <div className="mt-4">
                  {internships.map((item) => (
                    <article
                      key={`${item.company}-${item.role}`}
                      className="border-b border-theme py-6 last:border-b-0"
                    >
                      <div className="grid gap-1.5 md:grid-cols-[1.1fr_1fr_auto] md:items-baseline md:gap-6">
                        <h4 className="font-eng text-lg font-semibold tracking-[-0.01em]">
                          {item.role}
                        </h4>
                        <p className="text-sm text-body">{item.company}</p>
                        <span className="font-eng text-[11px] uppercase tracking-[0.16em] text-[var(--accent)] md:text-right">
                          {item.period}
                        </span>
                      </div>
                      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-body">
                        {item.items.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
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
                    { text: "habilidades", accent: true },
                  ]}
                />

                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {softSkills.map((skill) => (
                    <div
                      key={skill.name}
                      className="engineering-glass flex flex-col items-center justify-center p-5 text-center"
                    >
                      <span className="font-eng text-3xl font-bold">
                        {skill.value}%
                      </span>
                      <span className="mt-2 font-eng text-[11px] uppercase tracking-[0.14em] text-muted">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-10 grid gap-5 sm:grid-cols-2">
                  {skillGroups.map((group) => (
                    <section
                      key={group.category}
                      className="engineering-card p-6"
                    >
                      <h3 className="font-eng text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                        {group.category}
                      </h3>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className="rounded-full border border-theme px-3 py-1.5 font-eng text-xs text-body"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>

                <div className="engineering-card mt-10 p-6">
                  <h3 className="font-eng text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                    Distribución de hoja de vida
                  </h3>
                  <ul className="mt-5 grid gap-5 sm:grid-cols-3">
                    {careerDistribution.map((item) => (
                      <li key={item.name}>
                        <div className="flex justify-between font-eng text-[11px] uppercase tracking-[0.14em] text-muted">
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
              </AnimatedContent>
            </section>

            {/* FORMACIÓN */}
            <section id="formacion" className="scroll-mt-24">
              <AnimatedContent distance={40} duration={0.8} ease="power3.out">
                <EngHeading
                  badge="Formación"
                  lines={[
                    { text: "Creative Thinker" },
                    { text: "Designer, Innovator", accent: true },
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

                <div className="mt-10">
                  <h3 className="font-eng text-2xl font-bold tracking-[-0.02em]">
                    Investigación
                  </h3>
                  {research.map((item) => (
                    <div key={item.title} className="engineering-card mt-4 p-5">
                      <p className="text-sm leading-relaxed text-body">
                        “{item.title}”
                      </p>
                      <p className="mt-2 font-eng text-xs uppercase tracking-[0.16em] text-muted">
                        {item.venue} · {item.year}
                      </p>
                    </div>
                  ))}
                </div>
              </AnimatedContent>
            </section>

            {/* CV */}
            <section id="cv" className="scroll-mt-24">
              <AnimatedContent distance={40} duration={0.8} ease="power3.out">
                <EngHeading
                  badge="CV"
                  lines={[
                    { text: "Mi" },
                    { text: "currículum", accent: true },
                  ]}
                />

                <p className="mt-5 max-w-xl text-base leading-relaxed text-body">
                  Versión web del currículum. Puedes imprimirla o guardarla como
                  PDF.
                </p>

                <div className="mt-6">
                  <CvActions />
                </div>

                <section className="engineering-card mt-8 space-y-8 p-7">
                  <header>
                    <h3 className="font-eng text-2xl font-bold tracking-[-0.02em]">
                      {engineeringProfile.name}
                    </h3>
                    <p className="mt-1 font-eng text-sm text-[var(--accent)]">
                      {engineeringProfile.role}
                    </p>
                  </header>

                  <div>
                    <h4 className="font-eng text-[11px] uppercase tracking-[0.2em] text-muted">
                      Experiencia
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {experience.map((item) => (
                        <li
                          key={`${item.company}-${item.role}`}
                          className="text-sm text-body"
                        >
                          <span className="font-semibold text-foreground">
                            {item.role}
                          </span>{" "}
                          — {item.company} ({item.period})
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-eng text-[11px] uppercase tracking-[0.2em] text-muted">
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
                    <h4 className="font-eng text-[11px] uppercase tracking-[0.2em] text-muted">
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
                    <h4 className="font-eng text-[11px] uppercase tracking-[0.2em] text-muted">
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
            </section>

            {/* CONTACTO */}
            <section id="contacto" className="scroll-mt-24">
              <AnimatedContent distance={40} duration={0.8} ease="power3.out">
                <EngHeading
                  badge="Contacto"
                  lines={[
                    { text: "¿Alguna pregunta?" },
                    { text: "Hablemos.", accent: true },
                  ]}
                />

                <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                  <li className="engineering-glass p-6">
                    <p className={statLabel}>Email</p>
                    <a
                      href={`mailto:${engineeringProfile.email}`}
                      className="mt-2 block break-all font-eng text-lg font-semibold text-foreground transition-colors hover:text-[var(--accent)]"
                    >
                      {engineeringProfile.email}
                    </a>
                  </li>
                  <li className="engineering-glass p-6">
                    <p className={statLabel}>Teléfono / WhatsApp</p>
                    <a
                      href="https://wa.me/51989942009"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block font-eng text-lg font-semibold text-foreground transition-colors hover:text-[var(--accent)]"
                    >
                      {engineeringProfile.phone} ↗
                    </a>
                  </li>
                  <li className="engineering-glass p-6">
                    <p className={statLabel}>GitHub</p>
                    <a
                      href="https://github.com/antoniojmonge"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block font-eng text-lg font-semibold text-foreground transition-colors hover:text-[var(--accent)]"
                    >
                      github.com/antoniojmonge ↗
                    </a>
                  </li>
                  <li className="engineering-glass p-6">
                    <p className={statLabel}>Ubicación</p>
                    <p className="mt-2 font-eng text-lg font-semibold text-foreground">
                      {engineeringProfile.location}
                    </p>
                  </li>
                  <li className="engineering-glass p-6">
                    <p className={statLabel}>Disponibilidad</p>
                    <p className="mt-2 font-eng text-lg font-semibold text-foreground">
                      {engineeringProfile.availability}
                    </p>
                  </li>
                  <li className="engineering-glass p-6">
                    <p className={statLabel}>Licencia de conducir</p>
                    <p className="mt-2 font-eng text-lg font-semibold text-foreground">
                      {engineeringProfile.license}
                    </p>
                  </li>
                </ul>
              </AnimatedContent>
            </section>
          </div>
        </div>
      </Container>
    </>
  );
}
