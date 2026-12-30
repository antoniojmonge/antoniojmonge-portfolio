"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import AnimatedContent from "@/components/AnimatedContent";
import TiltedCard from "@/components/TiltedCard";
import { buyLinks, estirpeStories } from "@/data/writer";

export default function FeaturedBook() {
  const [buyOpen, setBuyOpen] = useState(false);
  const [indexOpen, setIndexOpen] = useState(false);

  return (
    <AnimatedContent
      className="relative mx-auto max-w-6xl px-8 py-24"
      distance={60}
      duration={0.8}
      ease="power3.out"
    >
      <div
        aria-hidden="true"
        className="grid-mesh grid-mesh-right absolute inset-0"
      />
      <div className="relative z-10 grid items-center gap-16 md:grid-cols-2">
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
          <span className="font-nav uppercase tracking-[0.3em] text-[var(--accent)]">
            Último lanzamiento
          </span>

          <h2 className="mb-3 mt-4 font-title text-5xl">Estirpe Impura</h2>

          <p className="mb-6 font-nav text-xs uppercase tracking-[0.3em] text-muted">
            Relatos: carne y olvido
          </p>

          <p className="mb-8 text-lg leading-relaxed text-body">
            Diez relatos escritos y publicados entre 2023 y 2026 en distintas
            editoriales de Colombia, reunidos por primera vez en un solo
            volumen: degradación humana, egoísmo, obsesión y horror corporal.
          </p>

          <button
            type="button"
            onClick={() => setBuyOpen(!buyOpen)}
            aria-expanded={buyOpen}
            className="inline-flex items-center gap-3 rounded-lg bg-[var(--cream)] px-6 py-3 font-nav text-xs uppercase tracking-widest text-[#0b0a09] transition hover:opacity-85"
          >
            Comprar
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`transition-transform duration-300 ${
                buyOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {buyOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="flex max-w-md flex-col gap-2 pt-4">
                  {buyLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-4 rounded-lg border border-theme px-4 py-3 transition hover:border-[var(--accent)]"
                    >
                      <span className="text-sm text-body">{link.label}</span>
                      <span
                        aria-hidden="true"
                        className="text-xs uppercase tracking-widest text-quote"
                      >
                        ↗
                      </span>
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-10">
            <button
              type="button"
              onClick={() => setIndexOpen(!indexOpen)}
              aria-expanded={indexOpen}
              className="inline-flex items-center gap-3 rounded-lg border border-theme px-6 py-3 font-nav text-xs uppercase tracking-widest transition hover:border-[var(--accent)]"
            >
              {indexOpen ? "Ocultar índice" : "Ver índice · 10 relatos"}
              <ChevronDown
                size={16}
                aria-hidden="true"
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
                        className="flex items-baseline gap-4 border-b border-theme py-3 last:border-b-0"
                      >
                        <span className="w-8 text-xs tabular-nums text-faint">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1 font-title text-lg md:text-xl">
                          {story.title}
                        </span>
                        <span className="text-xs tabular-nums text-faint">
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
  );
}
