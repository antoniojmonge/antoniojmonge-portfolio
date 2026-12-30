export type WriterStory = {
  title: string;
  year: string;
};

export type WriterQuote = {
  text: string;
  author: string;
};

export type WriterWork = {
  title: string;
  year: string;
  type: string;
  description: string;
  jury: string;
  seal: string;
  sealAlt: string;
  sealClass: string;
  bg: string | null;
};

export type WriterEditorial = {
  name: string;
  subtitle: string;
  href: string;
  logo: string;
  logoAlt: string;
  country: "pe" | "co";
  logoClass: string;
};

export const estirpeStories: WriterStory[] = [
  { title: "Sed Ósea", year: "2023" },
  { title: "Quién yace en la habitación del sótano", year: "2024" },
  { title: "1.5km de subsuelo", year: "2024" },
  { title: "Gula de Demonio", year: "2024" },
  { title: "Del egoísmo su estirpe", year: "2024" },
  { title: "Gula de Dios", year: "2024" },
  { title: "La confesión del mal / Lena", year: "2025" },
  { title: "La señal", year: "2025" },
  { title: "Anthuanet", year: "2026" },
  { title: "El artista del diablo", year: "2026" },
];

export const heroQuotes: WriterQuote[] = [
  {
    text: "Somos dos almas elegidas a compartir un mismo cuerpo",
    author: "Lena",
  },
  {
    text: "Juro que hubiera preferido que los perros devoraran también mi apellido",
    author: "Patricia",
  },
  {
    text: "¿Estamos orgullosos, Luis?",
    author: "Anthuanet",
  },
];

export const writerWorks: WriterWork[] = [
  {
    title: "Estirpe Impura",
    year: "2026",
    type: "Antología",
    description:
      "Diez relatos de horror corporal, egoísmo y degradación humana, reunidos por primera vez en un solo volumen. Relatos: carne y olvido.",
    jury: "",
    seal: "/editoriales/speedwagon.svg",
    sealAlt: "SpeedWagon Media Works",
    sealClass: "logo-invert-dark",
    bg: "/images/estirpe-impura.webp",
  },
  {
    title: "Cántico de putrefacción",
    year: "2025",
    type: "Cuento",
    description: "Nunca se debe traer la mitología a la realidad.",
    jury:
      "El jurado destacó la construcción de un ente siniestro que actúa como llave de la narración para acrecentar la atmósfera y los temores primarios.",
    seal: "/editoriales/alas-de-cuervo.png",
    sealAlt: "Alas de Cuervo",
    sealClass: "logo-invert-dark",
    bg: "/images/cantico-putrefaccion.webp",
  },
  {
    title: "Hasta el último nacido",
    year: "2026",
    type: "Cuento",
    description:
      "Una investigación que comienza vigilando desde una ventana y avanza hacia el molino, donde la arquitectura y los sonidos demoran el hallazgo de la criatura.",
    jury:
      "El jurado valoró la urgencia que imprime la lista de desapariciones y la irrupción de la ciencia ficción, que abre interrogantes sobre la intervención humana en el origen de las bestias.",
    seal: "/editoriales/nueva_bestia.webp",
    sealAlt: "Nueva Bestia",
    sealClass: "logo-white-dark",
    bg: "/images/hasta-el-ultimo-nacido.webp",
  },
];

export const editorials: WriterEditorial[] = [
  {
    name: "SpeedWagon Media Works",
    subtitle: "Perú · Carnivale",
    href: "https://speedwagon.es/",
    logo: "/editoriales/speedwagon.svg",
    logoAlt: "SpeedWagon Media Works",
    country: "pe",
    logoClass: "logo-invert-dark",
  },
  {
    name: "Alas de Cuervo",
    subtitle: "Grupo Editorial Letras Negras · Colombia",
    href: "https://letrasnegras.com/",
    logo: "/editoriales/alas-de-cuervo.png",
    logoAlt: "Alas de Cuervo",
    country: "co",
    logoClass: "logo-invert-dark",
  },
  {
    name: "Nueva Bestia",
    subtitle: "Editorial Eterea · Colombia",
    href: "https://editorialeterea.com/",
    logo: "/editoriales/nueva_bestia.webp",
    logoAlt: "Nueva Bestia",
    country: "co",
    logoClass: "logo-white-dark",
  },
];

export const upcomingBook = {
  title: "Senseless",
  label: "Próxima publicación",
  description:
    "Una novela sobre la pérdida gradual de los sentidos, la obsesión por comprender la realidad y el horror que surge cuando la mente comienza a llenar los espacios vacíos.",
  cover: "/images/senseless-portada.webp",
  coverAlt: "Portada provisional de Senseless",
  status: "Próximamente",
};

export const buyLinks = [
  {
    label: "Directo con el autor · WhatsApp",
    href: "https://wa.me/51989942009?text=Hola%2C%20quiero%20comprar%20Estirpe%20Impura",
    external: true,
  },
  {
    label: "Buscalibre",
    href: "https://www.buscalibre.pe/libro-estirpe-impura-relatos-carne-y-olvido/9786124919893/p/67268193",
    external: true,
  },
  {
    label: "Editorial Alas de Cuervo",
    href: "https://letrasnegras.com/",
    external: true,
  },
];
