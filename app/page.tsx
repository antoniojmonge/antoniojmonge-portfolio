"use client";

import { useState, useEffect, Fragment } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import Image from "next/image";
import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";
import dynamic from "next/dynamic";
import SplitText from "@/components/SplitText";
import SpotlightCard from "@/components/SpotlightCard";
import TiltedCard from "@/components/TiltedCard";
import ScrollFloat from "@/components/ScrollFloat";
import AnimatedContent from "@/components/AnimatedContent";
import CountryFlag from "@/components/CountryFlag";

// Efecto de texto cargado bajo demanda (no pesa en la carga inicial).
const LetterGlitch = dynamic(() => import("@/components/LetterGlitch"), {
  ssr: false,
});

const estirpeStories = [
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

const heroQuotes = [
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

type HeroQuoteStyle =
  | "letters"
  | "blur"
  | "zoom"
  | "flip"
  | "slide"
  | "typewriter"
  | "curtain";

const heroQuoteStyles: HeroQuoteStyle[] = [
  "letters",
  "blur",
  "zoom",
  "flip",
  "slide",
  "typewriter",
  "curtain",
];

const heroQuoteClass =
  "font-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.1] font-bold max-w-4xl mx-auto mb-6 text-center";

function TypewriterQuote({
  text,
  className,
}: {
  text: string;
  className: string;
}) {
  const full = `“${text}”`;
  const words: { word: string; start: number }[] = [];
  let count = 0;
  full.split(" ").forEach((word) => {
    words.push({ word, start: count });
    count += word.length + 1;
  });

  return (
    <h2 className={className}>
      {words.map((w, wi) => (
        <Fragment key={wi}>
          <span className="inline-block whitespace-nowrap">
            {Array.from(w.word).map((ch, ci) => (
              <motion.span
                key={ci}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.001,
                  delay: (w.start + ci) * 0.028,
                }}
              >
                {ch}
              </motion.span>
            ))}
          </span>
          {wi < words.length - 1 ? " " : null}
        </Fragment>
      ))}
      <motion.span
        aria-hidden="true"
        className="ml-1 inline-block h-[0.8em] w-[2px] translate-y-[0.1em] bg-current"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
      />
    </h2>
  );
}

const standaloneWorks = [
  {
    title: "Estirpe Impura",
    year: "2026",
    type: "Antología",
    description:
      "Diez relatos de horror corporal, egoísmo y degradación humana, reunidos por primera vez en un solo volumen. Relatos: carne y olvido.",
    jury: "",
    seal: "/editoriales/speedwagon.svg",
    sealAlt: "SpeedWagon Media Works",
    sealInvert: true,
  },
  {
    title: "Cántico de putrefacción",
    year: "2025",
    type: "Cuento",
    description:
      "Nunca se debe traer la mitología a la realidad.",
    jury:
      "El jurado destacó la construcción de un ente siniestro que actúa como llave de la narración para acrecentar la atmósfera y los temores primarios.",
    seal: "/editoriales/alas-de-cuervo.png",
    sealAlt: "Alas de Cuervo",
    sealInvert: true,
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
    sealInvert: false,
  },
];

export default function HorrorWriterLanding() {
    const [lightMode, setLightMode] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [indexOpen, setIndexOpen] = useState(false);
    const [buyOpen, setBuyOpen] = useState(false);
    const [quoteTick, setQuoteTick] = useState(0);

  useEffect(() => {
    document.body.classList.toggle("light-mode", lightMode);

    return () => {
      document.body.classList.remove("light-mode");
    };
  }, [lightMode]);

  // Rotación de frases y de estilo de animación cada 10 segundos.
  useEffect(() => {
    const id = setInterval(() => {
      setQuoteTick((t) => t + 1);
    }, 10000);

    return () => clearInterval(id);
  }, []);

  const currentQuote = heroQuotes[quoteTick % heroQuotes.length];
  const currentQuoteStyle =
    heroQuoteStyles[quoteTick % heroQuoteStyles.length];

  const quoteMotion =
    currentQuoteStyle === "blur"
      ? {
          initial: { opacity: 0, filter: "blur(16px)", y: 10 },
          animate: { opacity: 1, filter: "blur(0px)", y: 0 },
        }
      : currentQuoteStyle === "zoom"
        ? {
            initial: { opacity: 0, scale: 0.78 },
            animate: { opacity: 1, scale: 1 },
          }
        : currentQuoteStyle === "flip"
          ? {
              initial: { opacity: 0, rotateX: -95 },
              animate: { opacity: 1, rotateX: 0 },
            }
          : {
              initial: { opacity: 0, x: -80 },
              animate: { opacity: 1, x: 0 },
            };

  return (
    <main
      className={`min-h-screen overflow-x-hidden ${
        lightMode ? "light-mode" : ""
      }`}
    >
      {/* Background: CSS estable en cualquier GPU (sin shader WebGL) */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              backgroundColor: lightMode ? "#f2f2f2" : "#0c0c0c",
            }}
          />
          <div className="lite-grid absolute inset-0 opacity-60" />
          <div className="lite-glow absolute inset-0" />
        </div>
        <div
          className={`absolute inset-0 bg-gradient-to-b ${
            lightMode
              ? "from-[#f2f2f2]/80 via-[#f2f2f2]/55 to-[#f2f2f2]/90"
              : "from-black/60 via-black/40 to-black/85"
          }`}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,.07),transparent_70%)]" />
      </div>

      {/* NAVBAR */}
      <header
        className={`fixed top-0 left-0 w-full z-50 backdrop-blur-md ${
          lightMode
            ? "bg-[#f2f2f2]/80 border-black/10"
            : "bg-black/40 border-theme"
        } border-b`}
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

          <h1 className="font-nav text-lg md:text-xl tracking-[0.3em] uppercase">
            Antonio J. Monge
          </h1>

          {/* DESKTOP */}
          <div className="hidden md:flex items-center gap-8">

            <nav className="font-nav flex gap-8 text-sm uppercase tracking-widest">
              <a href="#libros">Libros</a>
              <a href="#biografia">Biografía</a>
              <a href="#proximamente">Próximamente</a>
            </nav>

            <button
              onClick={() => setLightMode(!lightMode)}
              className="theme-button"
            >
              {lightMode ? "🌙" : "☀️"}
            </button>

          </div>

          {/* MOBILE BUTTON */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>
      </header>

      {menuOpen && (
  <motion.div
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    className={`md:hidden fixed top-[72px] left-0 w-full z-40 ${
      lightMode
        ? "bg-[#f2f2f2]"
        : "bg-black"
    } border-b`}
  >
    <div className="flex flex-col p-6 gap-6 font-nav uppercase tracking-widest">

      <a
        href="#libros"
        onClick={() => setMenuOpen(false)}
      >
        Libros
      </a>

      <a
        href="#biografia"
        onClick={() => setMenuOpen(false)}
      >
        Biografía
      </a>

      <a
        href="#proximamente"
        onClick={() => setMenuOpen(false)}
      >
        Próximamente
      </a>

      <button
        onClick={() => {
          setLightMode(!lightMode);
          setMenuOpen(false);
        }}
        className="text-left"
      >
        {lightMode
          ? "🌙 Modo Oscuro"
          : "☀️ Modo Claro"}
      </button>

    </div>
  </motion.div>
)}

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="text-center px-6 sm:px-8 w-full"
        >
          <p className="uppercase tracking-[0.5em] text-muted mb-6">
            Escritor
          </p>

          <div className="min-h-[10rem] sm:min-h-[12rem] md:min-h-[15rem] flex flex-col justify-center">
            {currentQuoteStyle === "letters" ? (
              <SplitText
                key={`quote-${quoteTick}`}
                text={`“${currentQuote.text}”`}
                tag="h2"
                className={heroQuoteClass}
                textAlign="center"
                delay={32}
                duration={1}
                ease="power3.out"
                threshold={0.15}
              />
            ) : currentQuoteStyle === "typewriter" ? (
              <TypewriterQuote
                key={`quote-${quoteTick}`}
                text={currentQuote.text}
                className={heroQuoteClass}
              />
            ) : currentQuoteStyle === "curtain" ? (
              <div key={`quote-${quoteTick}`} className="relative">
                <h2 className={heroQuoteClass}>“{currentQuote.text}”</h2>
                <motion.div
                  initial={{ x: "0%" }}
                  animate={{ x: "101%" }}
                  transition={{ duration: 1.1, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-0"
                  style={{ backgroundColor: "var(--background)" }}
                />
              </div>
            ) : (
              <motion.h2
                key={`quote-${quoteTick}`}
                initial={quoteMotion.initial}
                animate={quoteMotion.animate}
                transition={{ duration: 0.9, ease: "easeOut" }}
                style={{ transformPerspective: 1000 }}
                className={heroQuoteClass}
              >
                “{currentQuote.text}”
              </motion.h2>
            )}

            <motion.p
              key={`author-${quoteTick}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="font-nav uppercase tracking-[0.4em] text-muted text-xs sm:text-sm"
            >
              — {currentQuote.author}
            </motion.p>
          </div>

          <p className="max-w-xl mx-auto text-body mb-10 text-lg">
            Novelas de horror psicológico,
            folk horror y pesadillas que permanecen
            mucho después de cerrar el libro.
          </p>

          <a
            href="#libros"
            className="inline-block border border-theme px-8 py-4 uppercase tracking-widest hover:bg-[var(--foreground)] hover:text-[var(--background)] transition"
          >
            Explorar obras
          </a>
        </motion.div>
      </section>
            {/* LIBRO DESTACADO */}
      <AnimatedContent
        className="max-w-6xl mx-auto px-8 py-32"
        distance={60}
        duration={0.8}
        ease="power3.out"
      >
        <div className="grid md:grid-cols-2 gap-20 items-center">


        <div className="flex justify-center">
          <TiltedCard
            imageSrc="/images/estirpe-impura.webp"
            altText="Portada Estirpe Impura"
            captionText="Estirpe Impura"
            containerHeight="440px"
            containerWidth="320px"
            imageHeight="420px"
            imageWidth="280px"
            rotateAmplitude={12}
            scaleOnHover={1.05}
            showMobileWarning={false}
            showTooltip
          />
        </div>
          

          <div>
            <span className="uppercase tracking-[0.3em] text-quote">
              Último lanzamiento
            </span>

            <h3 className="font-title text-5xl mt-4 mb-3">
              Estirpe Impura
            </h3>

            <p className="font-nav uppercase tracking-[0.3em] text-muted text-xs mb-6">
              Relatos: carne y olvido
            </p>

            <p className="text-body leading-relaxed mb-8 text-lg">
              Diez relatos escritos y publicados entre 2023 y 2026 en
              distintas editoriales de Colombia, reunidos por primera
              vez en un solo volumen: degradación humana, egoísmo,
              obsesión y horror corporal.
            </p>

            <div className="flex gap-4 flex-wrap">
              <button
                onClick={() => setBuyOpen(!buyOpen)}
                aria-expanded={buyOpen}
                className="inline-flex items-center gap-3 bg-[var(--foreground)] text-[var(--background)] hover:opacity-80 transition px-6 py-3 rounded-lg uppercase tracking-widest text-xs"
              >
                Comprar
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${
                    buyOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            <AnimatePresence initial={false}>
              {buyOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 flex flex-col gap-2 max-w-md">
                    <a
                      href="https://wa.me/51989942009?text=Hola%2C%20quiero%20comprar%20Estirpe%20Impura"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-4 border border-theme hover:border-[var(--text-muted)] px-4 py-3 rounded-lg transition"
                    >
                      <span className="text-sm text-body">
                        Directo con el autor · WhatsApp
                      </span>
                      <span className="text-xs uppercase tracking-widest text-quote">
                        ↗
                      </span>
                    </a>

                    <a
                      href="https://www.buscalibre.pe/libro-estirpe-impura-relatos-carne-y-olvido/9786124919893/p/67268193"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-4 border border-theme hover:border-[var(--text-muted)] px-4 py-3 rounded-lg transition"
                    >
                      <span className="text-sm text-body">Buscalibre</span>
                      <span className="text-xs uppercase tracking-widest text-quote">
                        ↗
                      </span>
                    </a>

                    <a
                      href="https://letrasnegras.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-4 border border-theme hover:border-[var(--text-muted)] px-4 py-3 rounded-lg transition"
                    >
                      <span className="text-sm text-body">
                        Editorial Alas de Cuervo
                      </span>
                      <span className="text-xs uppercase tracking-widest text-quote">
                        ↗
                      </span>
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-10">
              <button
                onClick={() => setIndexOpen(!indexOpen)}
                aria-expanded={indexOpen}
                className="inline-flex items-center gap-3 border border-theme hover:border-[var(--text-muted)] px-6 py-3 rounded-lg uppercase tracking-widest text-xs transition"
              >
                {indexOpen ? "Ocultar índice" : "Ver índice · 10 relatos"}
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-300 ${
                    indexOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {indexOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <ul className="pt-6">
                      {estirpeStories.map((story, i) => (
                        <li
                          key={story.title}
                          className="flex items-baseline gap-4 py-3 border-b border-theme last:border-b-0"
                        >
                          <span className="text-faint text-xs w-8 tabular-nums">
                            {String(i + 1).padStart(2, "0")}
                          </span>

                          <span className="font-title text-lg md:text-xl flex-1">
                            {story.title}
                          </span>

                          <span className="text-faint text-xs tabular-nums">
                            {story.year}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </AnimatedContent>

      {/* OBRAS PUBLICADAS */}
      <AnimatedContent
        id="libros"
        className="py-24 border-t border-theme border-b border-theme"
        distance={60}
        duration={0.8}
        ease="power3.out"
      >
        <div className="max-w-6xl mx-auto px-8">
          <ScrollFloat
            containerClassName="font-title text-5xl mb-4 text-center"
            ease="power2.out"
          >
            Obras Publicadas
          </ScrollFloat>

          <p className="text-center text-muted mb-14">
            Relatos y proyectos de ficción oscura publicados de forma
            independiente.
          </p>

          <div className="flex flex-wrap justify-center gap-8">
            {standaloneWorks.map((work) => (
              <SpotlightCard
                key={work.title}
                spotlightColor={
                  lightMode
                    ? "rgba(0, 0, 0, 0.06)"
                    : "rgba(255, 255, 255, 0.16)"
                }
                className="w-full sm:w-[380px] p-6 group cursor-pointer flex flex-col"
              >
                <div className="flex gap-5 flex-1">
                  {/* Mini portada */}
                  <div className="book-cover flex-shrink-0" />

                  <div className="min-w-0 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-3 mb-2 min-h-[24px]">
                      <p className="text-xs uppercase tracking-[0.25em] text-quote">
                        {work.year} · {work.type}
                      </p>

                      {work.seal && (
                        <img
                          src={work.seal}
                          alt={work.sealAlt}
                          title={work.sealAlt}
                          loading="lazy"
                          decoding="async"
                          className={`h-5 w-auto max-w-[90px] shrink-0 object-contain ${
                            lightMode
                              ? ""
                              : work.sealInvert
                                ? "invert"
                                : "brightness-0 invert"
                          }`}
                        />
                      )}
                    </div>

                    <h5 className="font-title text-2xl mb-3 group-hover:text-[#898989] transition">
                      {work.title}
                    </h5>

                    <p className="text-sm text-muted leading-relaxed">
                      {work.description}
                    </p>

                    {work.jury && (
                      <div className="mt-auto border-l-2 border-theme pl-3 pt-5">
                        <p className="text-[10px] uppercase tracking-[0.25em] text-quote mb-1">
                          Jurado
                        </p>
                        <p className="text-xs italic text-muted leading-relaxed">
                          {work.jury}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </AnimatedContent>
            {/* BIOGRAFÍA */}
      <AnimatedContent
        id="biografia"
        className="max-w-7xl mx-auto px-8 py-32"
        direction="horizontal"
        distance={80}
        duration={0.9}
        ease="power3.out"
      >
        <div className="grid lg:grid-cols-[340px_1fr] gap-14 items-stretch">
          {/* Foto autor */}
          <div className="flex justify-center w-full">
            <div className="author-photo relative overflow-hidden">
              <Image
                src="/images/me.webp"
                alt="Antonio J. Monge"
                fill
                sizes="(min-width: 1024px) 340px, 100vw"
                className="object-cover grayscale-[60%]"
              />
            </div>
          </div>

          {/* Texto */}
          <div>
            <ScrollFloat
              containerClassName="font-title text-4xl sm:text-5xl mb-8"
              ease="power2.out"
            >
              Sobre mí
            </ScrollFloat>

            <div className="text-base sm:text-lg leading-8 text-body space-y-5">
              <p>
                Desde temprana edad, descubrí que las sombras
                también podían contar historias.
              </p>

              <p>
                Mi literatura explora los rincones más íntimos
                del miedo: ese que no grita, sino que obliga a
                contener la respiración.
              </p>

              <p>
                Relatos como <em>La confesión del mal</em> y
                <em> Anthuanet </em>
                reflejan esa búsqueda constante por construir
                atmósferas donde el horror nace dentro de
                nuestra propia mente.
              </p>

              <p>
                He publicado diversos cuentos en el sello
                editorial <strong>Alas de Cuervo</strong>
                (Grupo Editorial Letras Negras - Colombia),
                obteniendo menciones y reconocimientos por el
                manejo del suspense psicológico.
              </p>

              <p>
                Actualmente participo en
                <strong> Carnivale </strong>
                (SpeedWagon Media Works - Perú).
              </p>

              <p>
                Mi obra más reciente,
                <strong> Estirpe Impura</strong>,
                reúne diez historias sobre degradación humana,
                egoísmo y horror corporal como eje central.
              </p>
            </div>
          </div>
        </div>
      </AnimatedContent>

      {/* PRÓXIMA PUBLICACIÓN */}
      <AnimatedContent
        id="proximamente"
        className="relative py-32 border-t border-theme overflow-hidden"
        distance={60}
        duration={0.8}
        ease="power3.out"
      >
        <div className="absolute inset-0">
          <LetterGlitch
            glitchColors={
              lightMode
                ? ["#dcdcdc", "#898989", "#bdbdbd"]
                : ["#2b2b2b", "#dcdcdc", "#707070"]
            }
            glitchSpeed={70}
            centerVignette={false}
            outerVignette
            smooth
            lightMode={lightMode}
            characters="SENSELESSABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$&*()-_+=/[]{};:<>.,"
          />
        </div>
        <div
          className={`absolute inset-0 ${
            lightMode ? "bg-[#f2f2f2]/85" : "bg-black/75"
          }`}
        />
        <div className="relative max-w-5xl mx-auto px-8 text-center">
          <span className="uppercase tracking-[0.4em] text-quote text-sm">
            Próxima publicación
          </span>

          <h3 className="font-title text-6xl md:text-7xl mt-6 mb-8">
            Senseless
          </h3>

          <p className="max-w-3xl mx-auto text-body text-lg leading-8">
            Una novela sobre la pérdida gradual de los sentidos,
            la obsesión por comprender la realidad y el horror
            que surge cuando la mente comienza a llenar los
            espacios vacíos.
          </p>

          <div className="mt-12 flex justify-center">
            <div className="w-[240px] aspect-[2/3] rounded-2xl border border-theme overflow-hidden relative shadow-2xl">
              <Image
                src="/images/senseless-portada.webp"
                alt="Portada provisional de Senseless"
                fill
                sizes="240px"
                className="object-cover"
              />
            </div>
          </div>

          <p className="mt-10 uppercase tracking-[0.3em] text-faint text-sm">
            Próximamente
          </p>
        </div>
      </AnimatedContent>
{/*RESPALDO*/}
      <AnimatedContent
        className="py-24 border-t border-theme"
        distance={60}
        duration={0.8}
        ease="power3.out"
      >
        <div className="max-w-5xl mx-auto px-8 text-center">
          <ScrollFloat
            containerClassName="font-title text-4xl mb-4"
            ease="power2.out"
          >
            Editoriales
          </ScrollFloat>

          <p className="text-muted mb-12">
            Sellos editoriales y proyectos con los que colaboro actualmente.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">

            {/* SpeedWagon */}

            <SpotlightCard
              spotlightColor={
                lightMode
                  ? "rgba(0, 0, 0, 0.06)"
                  : "rgba(255, 255, 255, 0.16)"
              }
              className="group"
            >
              <a
                href="https://speedwagon.es/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-8 flex flex-col items-center h-full"
              >
                <img
                  src="/editoriales/speedwagon.svg"
                  alt="SpeedWagon Media Works"
                  loading="lazy"
                  decoding="async"
                  className={`h-20 object-contain mb-6 ${
                    lightMode ? "" : "invert"
                  }`}
                />

                <h5 className="font-title text-2xl mb-2 group-hover:text-[#898989] transition">
                  SpeedWagon Media Works
                </h5>

                <p className="text-muted text-sm">
                  Perú · Carnivale
                </p>
              </a>

              <span className="pointer-events-none absolute right-4 top-4">
                <CountryFlag country="pe" />
              </span>
            </SpotlightCard>

            {/* Alas de Cuervo */}

            <SpotlightCard
              spotlightColor={
                lightMode
                  ? "rgba(0, 0, 0, 0.06)"
                  : "rgba(255, 255, 255, 0.16)"
              }
              className="group"
            >
              <a
                href="https://letrasnegras.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-8 flex flex-col items-center h-full"
              >
                <img
                  src="/editoriales/alas-de-cuervo.png"
                  alt="Alas de Cuervo"
                  loading="lazy"
                  decoding="async"
                  className={`h-20 object-contain mb-6 ${
                    lightMode ? "" : "invert"
                  }`}
                />

                <h5 className="font-title text-2xl mb-2 group-hover:text-[#898989] transition">
                  Alas de Cuervo
                </h5>

                <p className="text-muted text-sm">
                  Grupo Editorial Letras Negras · Colombia
                </p>
              </a>

              <span className="pointer-events-none absolute right-4 top-4">
                <CountryFlag country="co" />
              </span>
            </SpotlightCard>

            {/* Nueva Bestia */}

            <SpotlightCard
              spotlightColor={
                lightMode
                  ? "rgba(0, 0, 0, 0.06)"
                  : "rgba(255, 255, 255, 0.16)"
              }
              className="group"
            >
              <a
                href="https://editorialeterea.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-8 flex flex-col items-center h-full"
              >
                <img
                  src="/editoriales/nueva_bestia.webp"
                  alt="Nueva Bestia"
                  loading="lazy"
                  decoding="async"
                  className={`h-20 object-contain mb-6 ${
                    lightMode ? "" : "brightness-0 invert"
                  }`}
                />

                <h5 className="font-title text-2xl mb-2 group-hover:text-[#898989] transition">
                  Nueva Bestia
                </h5>

                <p className="text-muted text-sm">
                  Editorial Eterea · Colombia
                </p>
              </a>

              <span className="pointer-events-none absolute right-4 top-4">
                <CountryFlag country="co" />
              </span>
            </SpotlightCard>

          </div>
        </div>
      </AnimatedContent>

      {/* REDES SOCIALES */}
      <section
        className="border-t border-theme"
        style={{ backgroundColor: "var(--band)" }}
      >
        <div className="max-w-4xl mx-auto px-6 py-16">
          <p className="font-nav text-xs uppercase tracking-[0.4em] text-muted text-center mb-10">
            Sígueme
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)]">
            <a
              href="https://instagram.com/antoniojmonge"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-4 py-4 text-[var(--text-quote)] hover:text-[var(--text-muted)] transition-colors"
            >
              <FaInstagram size={40} />
              <span className="font-nav text-[11px] uppercase tracking-[0.3em]">
                Instagram
              </span>
            </a>

            <a
              href="https://tiktok.com/@antoniojmonge"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-4 py-4 text-[var(--text-quote)] hover:text-[var(--text-muted)] transition-colors"
            >
              <FaTiktok size={40} />
              <span className="font-nav text-[11px] uppercase tracking-[0.3em]">
                TikTok
              </span>
            </a>

            <a
              href="https://wa.me/51989942009"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-4 py-4 text-[var(--text-quote)] hover:text-[var(--text-muted)] transition-colors"
            >
              <FaWhatsapp size={40} />
              <span className="font-nav text-[11px] uppercase tracking-[0.3em]">
                WhatsApp
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center">
        © 2026 Antonio J. Monge.
        <br />
        Todos los derechos reservados.
        <br />
        
      </footer>
    </main>
  );
}