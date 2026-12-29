export type EngineeringProject = {
  slug: string;
  name: string;
  subtitle: string;
  summary: string;
  stack: string[];
  status: string;
  year: string | null;
  role: string | null;
  problem: string | null;
  solution: string | null;
  objectives: string[];
  architecture: string | null;
  participation: string | null;
  results: string[];
  screenshots: string[];
  repoUrl: string | null;
  demoUrl: string | null;
};

export const engineeringProfile = {
  name: "Antonio J. Monge",
  role: "Ingeniero de Sistemas",
  tagline: "Transformando ideas en soluciones tecnológicas.",
  intro:
    "Portafolio profesional enfocado en desarrollo de software, bases de datos y análisis de datos. La documentación detallada de experiencia, formación y proyectos está en proceso de completarse.",
  photo: "/images/me.webp",
  // Pendiente de completar por Antonio:
  bio: null as string | null,
  location: null as string | null,
};

export const skillGroups: { category: string; items: string[] }[] = [
  { category: "Lenguajes de programación", items: ["Python"] },
  { category: "Frameworks", items: ["Django", "Flask", "Vue"] },
  { category: "Bases de datos", items: ["MySQL"] },
  { category: "Análisis de datos / IA", items: ["Machine Learning"] },
];

export const experience: {
  company: string;
  role: string;
  period: string;
  description: string;
}[] = [];

export const education: {
  institution: string;
  degree: string;
  period: string;
  description: string;
}[] = [];

export const certifications: { name: string; issuer: string; year: string }[] =
  [];

export const engineeringProjects: EngineeringProject[] = [
  {
    slug: "bookai",
    name: "BOOKAI",
    subtitle: "Sistema de gestión de ventas de libros",
    summary:
      "Sistema de gestión de ventas de libros, clientes, inventario y análisis predictivo.",
    stack: ["Python", "Django", "MySQL", "Machine Learning"],
    status: "En documentación",
    year: null,
    role: null,
    problem: null,
    solution: null,
    objectives: [],
    architecture: null,
    participation: null,
    results: [],
    screenshots: [],
    repoUrl: null,
    demoUrl: null,
  },
  {
    slug: "biopunto",
    name: "BIOPUNTO",
    subtitle: "Control biométrico de asistencia y gestión multi-sede",
    summary:
      "Sistema de control biométrico de asistencia y gestión multi-sede y multi-rol.",
    stack: ["Python", "Flask", "Vue", "MySQL"],
    status: "En documentación",
    year: null,
    role: null,
    problem: null,
    solution: null,
    objectives: [],
    architecture: null,
    participation: null,
    results: [],
    screenshots: [],
    repoUrl: null,
    demoUrl: null,
  },
];

export function getProjectBySlug(slug: string) {
  return engineeringProjects.find((project) => project.slug === slug);
}
