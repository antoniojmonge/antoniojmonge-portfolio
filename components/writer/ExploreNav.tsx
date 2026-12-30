import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Mail,
  Newspaper,
  User,
} from "lucide-react";

const items = [
  {
    href: "/escritor/sobre-mi",
    label: "Sobre mí",
    text: "Trayectoria y poética del autor.",
    icon: User,
  },
  {
    href: "/escritor/obras",
    label: "Obras",
    text: "Antología y cuentos publicados.",
    icon: BookOpen,
  },
  {
    href: "/escritor/publicaciones",
    label: "Publicaciones",
    text: "Editoriales y próximos lanzamientos.",
    icon: Newspaper,
  },
  {
    href: "/escritor/contacto",
    label: "Contacto",
    text: "Redes y adquisición de obras.",
    icon: Mail,
  },
];

export default function ExploreNav() {
  return (
    <section className="border-t border-theme py-20" aria-labelledby="explora">
      <div className="mx-auto max-w-5xl px-8">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="font-ui text-[11px] uppercase tracking-[0.3em] text-[var(--accent)]">
              Navegación
            </span>
            <h2
              id="explora"
              className="mt-3 font-title text-4xl uppercase tracking-[0.08em] sm:text-5xl"
            >
              Explora
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-body">
              Recorre el archivo literario: biografía, obras, publicaciones y
              contacto.
            </p>
          </div>

          <nav
            aria-label="Secciones del portafolio literario"
            className="flex flex-col gap-3"
          >
            {items.map(({ href, label, text, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex items-center gap-4 border border-theme px-5 py-4 transition-colors duration-300 hover:border-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-theme transition-colors group-hover:border-[var(--background)]/30">
                  <Icon size={18} aria-hidden="true" />
                </span>

                <span className="flex-1">
                  <span className="block font-title text-xl uppercase tracking-[0.06em]">
                    {label}
                  </span>
                  <span className="block font-ui text-[11px] uppercase tracking-[0.18em] opacity-70">
                    {text}
                  </span>
                </span>

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
