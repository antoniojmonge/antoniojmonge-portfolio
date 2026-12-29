export const site = {
  name: "Antonio J. Monge",
  domain: "https://www.antoniojmonge.pe",
  title: "Antonio J. Monge — Ingeniero de Sistemas y Escritor",
  description:
    "Portafolio personal de Antonio J. Monge: ingeniería de sistemas y literatura de horror psicológico.",
  socials: {
    instagram: "https://instagram.com/antoniojmonge",
    tiktok: "https://tiktok.com/@antoniojmonge",
    whatsapp: "https://wa.me/51989942009",
    whatsappNumber: "989 942 009",
    github: "https://github.com/antoniojmonge",
  },
  // Pendiente de confirmar por Antonio: correo profesional y LinkedIn.
  pending: {
    email: null as string | null,
    linkedin: null as string | null,
  },
} as const;

export type SiteSocialKey = keyof typeof site.socials;
