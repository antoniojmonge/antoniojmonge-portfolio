"use client";

import { useEffect, useState, Fragment } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import TypewriterText from "@/components/writer/TypewriterText";
import WriterDock from "@/components/writer/WriterDock";
import { heroQuotes } from "@/data/writer";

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
          <TypewriterQuote
            key={`quote-${quoteTick}`}
            text={currentQuote.text}
            className={heroQuoteClass}
          />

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
          <TypewriterText
            text="Novelas de horror psicológico, folk horror y pesadillas que permanecen mucho después de cerrar el libro."
            startDelay={0.7}
            charDelay={0.012}
          />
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

        <div className="mt-10 flex justify-center md:hidden">
          <WriterDock />
        </div>
      </motion.div>

      <div className="absolute right-5 top-1/2 hidden -translate-y-1/2 md:block">
        <WriterDock />
      </div>
    </section>
  );
}
