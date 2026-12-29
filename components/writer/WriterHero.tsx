"use client";

import { useEffect, useState, Fragment } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import SplitText from "@/components/SplitText";
import { heroQuotes } from "@/data/writer";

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
  "font-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.1] font-bold max-w-4xl mx-auto mb-6 text-center text-[var(--cream)]";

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

export default function WriterHero() {
  const [quoteTick, setQuoteTick] = useState(0);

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
    <section className="relative flex min-h-screen items-center justify-center pt-20">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="w-full px-6 text-center sm:px-8"
      >
        <p className="mb-6 font-nav uppercase tracking-[0.5em] text-muted">
          Escritor
        </p>

        <div className="flex min-h-[10rem] flex-col justify-center sm:min-h-[12rem] md:min-h-[15rem]">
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
            className="font-nav text-xs uppercase tracking-[0.4em] text-muted sm:text-sm"
          >
            — {currentQuote.author}
          </motion.p>
        </div>

        <p className="mx-auto mb-10 max-w-xl text-lg text-body">
          Novelas de horror psicológico, folk horror y pesadillas que permanecen
          mucho después de cerrar el libro.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/escritor/obras"
            className="inline-block border border-[var(--cream)]/40 px-8 py-4 font-nav text-xs uppercase tracking-widest transition hover:bg-[var(--cream)] hover:text-[#0b0a09]"
          >
            Explorar obras
          </Link>
          <Link
            href="/escritor/sobre-mi"
            className="inline-block border border-theme px-8 py-4 font-nav text-xs uppercase tracking-widest transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Sobre mí
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
