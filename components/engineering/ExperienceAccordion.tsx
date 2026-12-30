"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { experience, internships } from "@/data/engineering";

type Entry = {
  title: string;
  groups: {
    company: string;
    period: string;
    bullets: string[];
  }[];
};

const entries: Entry[] = [
  ...experience.map((item) => ({
    title: item.role,
    groups: [
      {
        company: item.company,
        period: item.period,
        bullets: item.items,
      },
    ],
  })),
  {
    title: "Prácticas preprofesionales",
    groups: internships.map((item) => ({
      company: `${item.role} · ${item.company}`,
      period: item.period,
      bullets: item.items,
    })),
  },
];

export default function ExperienceAccordion() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="mt-8">
      {entries.map((entry, index) => {
        const isOpen = open === index;

        return (
          <div
            key={`${entry.title}-${index}`}
            className="border-b border-theme last:border-b-0"
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="group flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span
                className={`font-eng text-xl font-light tracking-[-0.01em] transition-colors duration-500 sm:text-2xl ${
                  isOpen
                    ? "text-[var(--accent)]"
                    : "text-foreground group-hover:text-[var(--accent)]"
                }`}
              >
                {entry.title}
              </span>

              <span
                aria-hidden="true"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-sm transition-all duration-500 ${
                  isOpen
                    ? "rotate-90 border-[var(--accent)] bg-[var(--accent)] text-[#04141a]"
                    : "border-theme text-[var(--accent)] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[#04141a]"
                }`}
              >
                →
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="space-y-5 pb-6">
                    {entry.groups.map((group) => (
                      <div key={`${group.company}-${group.period}`}>
                        <p className="font-eng text-sm text-[var(--accent)]">
                          {group.company}
                        </p>
                        <p className="mt-1 font-eng text-[11px] uppercase tracking-[0.16em] text-muted">
                          {group.period}
                        </p>
                        <ul className="mt-4 grid list-disc gap-1.5 pl-5 text-sm leading-relaxed text-body sm:grid-cols-2">
                          {group.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
