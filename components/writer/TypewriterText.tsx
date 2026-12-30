"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";

export default function TypewriterText({
  text,
  className = "",
  startDelay = 0,
  charDelay = 0.016,
  cursor = false,
}: {
  text: string;
  className?: string;
  startDelay?: number;
  charDelay?: number;
  cursor?: boolean;
}) {
  const words: { word: string; start: number }[] = [];
  let count = 0;
  text.split(" ").forEach((word) => {
    words.push({ word, start: count });
    count += word.length + 1;
  });

  return (
    <span className={className}>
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
                  delay: startDelay + (w.start + ci) * charDelay,
                }}
              >
                {ch}
              </motion.span>
            ))}
          </span>
          {wi < words.length - 1 ? " " : null}
        </Fragment>
      ))}
      {cursor && (
        <motion.span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-[0.1em] bg-current"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
        />
      )}
    </span>
  );
}
