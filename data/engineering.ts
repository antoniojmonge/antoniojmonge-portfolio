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
  name: "Luis Jara M.",
  role: "Ing. en Sistemas e Informática",
  tagline: "Transformando ideas en soluciones tecnológicas.",
  intro:
    "Ingeniero en Sistemas e Informática con experiencia en administración de infraestructura, soporte TI, redes, servidores, bases de datos y desarrollo. Inicié en el mercado laboral en 2019 y continúo en constante aprendizaje.",
  photo: "/images/luis.webp",
  bio: "Idóneo en el aprendizaje autodidacta. Caracterizado por la honestidad y la lealtad en el cargo y entidad donde me encuentre. Con el entusiasmo de continuar aprendiendo diversas ramas de la ingeniería.",
  location: "Puente Piedra, Lima – Perú",
  availability: "Disponibilidad para viajar: No",
  license: "Licencia de conducir: A-I (2020, sin infracción)",
  experienceStart: "2019",
  email: "antonioluismongejara@gmail.com",
  phone: "989 942 009",
};

export const skillGroups: { category: string; items: string[] }[] = [
  {
    category: "Lenguajes y desarrollo",
    items: ["Python", "SQL", "Laravel", "Web scraping"],
  },
  { category: "Frameworks", items: ["Django", "Flask", "Vue"] },
  { category: "Bases de datos", items: ["MySQL"] },
  {
    category: "Datos e IA",
    items: ["Machine Learning", "Ciencia de datos con Python", "Big Data"],
  },
  {
    category: "Infraestructura y redes",
    items: [
      "Windows Server",
      "Linux",
      "PFSense",
      "Google Workspace",
      "Office 365",
      "Redes",
      "VoIP (OCM, LeadDesk, Go autodial)",
      "Videovigilancia (Ivms)",
    ],
  },
  {
    category: "Herramientas y otras",
    items: ["Gestión QA", "Canva", "Photoshop (PS6)", "Hardware", "Software"],
  },
];

export const toolSkills: {
  name: string;
  image?: string;
  icon?: "database" | "video" | "cloud";
  className?: string;
}[] = [
  { name: "Proxmox", image: "/skills/proxmox.png" },
  {
    name: "OpenCode",
    image: "/skills/opencode.png",
    className: "logo-invert-light",
  },
  { name: "DeepSeek", image: "/skills/deepseek.webp" },
  {
    name: "Hermes Agent",
    image: "/skills/hermes-agent.webp",
    className: "logo-invert-dark",
  },
  { name: "Python", image: "/skills/python.webp" },
  { name: "Linux", image: "/skills/linux.webp" },
  { name: "MySQL", icon: "database" },
  { name: "PostgreSQL", image: "/skills/postgresql.webp" },
  { name: "Hikvision", image: "/skills/hikvision.svg" },
  { name: "Office 365", image: "/skills/office365.webp" },
];

export const softSkills: { name: string; value: number }[] = [
  { name: "Trabajo en equipo", value: 95 },
  { name: "Adaptable al cambio", value: 90 },
  { name: "Manejo de crisis", value: 88 },
  { name: "Fomentación de soluciones", value: 100 },
];

export const careerDistribution: { name: string; value: number }[] = [
  { name: "TI", value: 62.5 },
  { name: "Investigación", value: 25 },
  { name: "Desarrollo", value: 12.5 },
];

export const experience: {
  company: string;
  role: string;
  period: string;
  items: string[];
}[] = [
  {
    company: "PRIME TECHNOLOGY · Puente Piedra, Lima",
    role: "Administrador de Infraestructura",
    period: "marzo 2026 – actualidad",
    items: [
      "Administrador de TI.",
      "Gestor QA.",
      "Administrador de servidores.",
      "Desarrollador IA.",
    ],
  },
  {
    company: "PUNTO DE DISTRIBUCIÓN · Puente Piedra, Lima",
    role: "Asistente de sistemas",
    period: "noviembre 2023 – marzo 2026",
    items: [
      "Administrador de TI.",
      "Administrador de redes.",
      "Administrador de los servicios de videovigilancia.",
      "Administrador de Google Workspace.",
      "Administrador de Windows Server.",
      "Consultor MySQL.",
      "Apoyo en desarrollo de sistema basado en Laravel.",
      "Desarrollador web para biométrico ZkTeco MB460.",
    ],
  },
  {
    company: "M&M CORP SERVICES · Los Olivos, Lima",
    role: "Asistente de sistemas",
    period: "2021 – 2022",
    items: [
      "Control de inventario.",
      "Virtualización de redes.",
      "Administrador de correos con GoDaddy.",
      "Administrador del servidor PFSense.",
      "Administrador de VoIP: OCM, LeadDesk, Go autodial.",
      "Desarrollo de web scraping.",
      "Técnico TI avanzado.",
    ],
  },
];

export const internships: {
  company: string;
  role: string;
  period: string;
  items: string[];
}[] = [
  {
    company: "IE ESTADOS UNIDOS, Comas",
    role: "Técnico informático",
    period: "noviembre 2019",
    items: ["Mantenimiento de equipos informáticos."],
  },
  {
    company: "M&M CORP SERVICES, SMP",
    role: "Asistente de sistemas",
    period: "2020",
    items: ["Soporte técnico.", "Cableado estructurado de redes."],
  },
];

export const education: {
  institution: string;
  degree: string;
  period: string;
  description: string;
}[] = [
  {
    institution: "Universidad de Ciencias y Humanidades",
    degree: "Bachiller en Ingeniería en Sistemas e Informática",
    period: "setiembre 2022",
    description: "",
  },
  {
    institution: "CIBERTEC",
    degree: "Especialización en Ciencia de Datos con Python",
    period: "agosto 2026",
    description: "",
  },
  {
    institution: "Educación IT",
    degree: "Administrador Hosting Linux",
    period: "marzo 2026",
    description: "",
  },
];

export const certifications: { name: string; issuer: string; year: string }[] =
  [
    { name: "Inglés intermedio", issuer: "", year: "2022" },
    { name: "Big Data 101", issuer: "", year: "2020" },
    { name: "NDG Linux", issuer: "", year: "2019" },
    { name: "SHIRCON", issuer: "", year: "2019" },
    { name: "SCRUM", issuer: "", year: "2021" },
  ];

export const companies: {
  name: string;
  logo: string;
  className?: string;
}[] = [
  {
    name: "PRIME TECHNOLOGY",
    logo: "/empresas/prime.webp",
    className: "h-12 sm:h-16",
  },
  {
    name: "M&M CORP SERVICES",
    logo: "/empresas/mym.webp",
    className: "h-20 sm:h-28",
  },
  {
    name: "GRUPO PUNTO",
    logo: "/empresas/punto.webp",
    className: "h-20 sm:h-28",
  },
  {
    name: "JBK",
    logo: "/empresas/jbk.webp",
    className: "h-20 sm:h-28",
  },
];

export const research: {
  title: string;
  venue: string;
  year: string;
  url: string;
}[] = [
  {
    title:
      "Analysis of the Use of Videoconferencing in the Learning Process During the Pandemic at a University in Lima",
    venue: "IJACSA",
    year: "2021",
    url: "https://thesai.org/Publications/ViewPaper?Volume=12&Issue=5&Code=IJACSA&SerialNo=102",
  },
];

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
  {
    slug: "jbk",
    name: "JBK Innovación Tecnológica",
    subtitle: "Gestor QA de sistemas de hidrocarburos y CRM",
    summary:
      "Gestión de calidad (QA) de sistemas de hidrocarburos y de sistemas CRM.",
    stack: ["QA"],
    status: "2025 – actualidad",
    year: "2025",
    role: "Gestor QA",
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
