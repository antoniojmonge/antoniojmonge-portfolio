import type { ReactNode } from "react";

export default function WriterIntro({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="mb-14 max-w-3xl">
      <span className="font-nav text-[11px] uppercase tracking-[0.3em] text-[var(--accent)]">
        {kicker}
      </span>
      <h1 className="mt-3 font-title text-4xl sm:text-5xl">{title}</h1>
      {children && (
        <div className="mt-4 text-base leading-relaxed text-body">
          {children}
        </div>
      )}
    </header>
  );
}
