export type NavItem = {
  href: string;
  label: string;
};

export const engineeringNav: NavItem[] = [
  { href: "/ingenieria", label: "Inicio" },
  { href: "/ingenieria/sobre-mi", label: "Sobre mí" },
  { href: "/ingenieria/experiencia", label: "Experiencia" },
  { href: "/ingenieria/proyectos", label: "Proyectos" },
  { href: "/ingenieria/habilidades", label: "Habilidades" },
  { href: "/ingenieria/formacion", label: "Formación" },
  { href: "/ingenieria/cv", label: "CV" },
  { href: "/ingenieria/contacto", label: "Contacto" },
];

export const writerNav: NavItem[] = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#obras", label: "Obras" },
  { href: "#publicaciones", label: "Publicaciones" },
  { href: "#contacto", label: "Contacto" },
];
