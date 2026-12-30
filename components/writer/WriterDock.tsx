import Link from "next/link";
import { BookOpen, Mail, Newspaper, User } from "lucide-react";

const items = [
  { href: "/escritor/sobre-mi", label: "Sobre mí", icon: User },
  { href: "/escritor/obras", label: "Obras", icon: BookOpen },
  {
    href: "/escritor/publicaciones",
    label: "Publicaciones",
    icon: Newspaper,
  },
  { href: "/escritor/contacto", label: "Contacto", icon: Mail },
];

export default function WriterDock() {
  return (
    <nav
      aria-label="Navegación del portafolio literario"
      className="flex gap-2 md:flex-col"
    >
      {items.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          aria-label={label}
          className="group relative flex h-11 w-11 items-center justify-center border border-theme text-body transition-colors hover:border-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)]"
        >
          <Icon size={18} aria-hidden="true" />
          <span className="pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 whitespace-nowrap border border-theme bg-[var(--band)] px-3 py-1.5 font-ui text-[10px] uppercase tracking-[0.18em] text-[var(--foreground)] opacity-0 transition-opacity group-hover:opacity-100 md:block">
            {label}
          </span>
        </Link>
      ))}
    </nav>
  );
}
