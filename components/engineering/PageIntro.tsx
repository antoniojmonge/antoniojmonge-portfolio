import type { ReactNode } from "react";

export default function PageIntro({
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
      <span className="font-ui text-[11px] uppercase tracking-[0.3em] text-[var(--accent)]">
        {kicker}
      </span>
      <h1 className="mt-3 font-title text-5xl font-bold tracking-[0.02em] sm:text-6xl">
        {title}
      </h1>
      {children && (
        <div className="mt-5 text-base leading-relaxed text-body">
          {children}
        </div>
      )}
    </header>
  );
}
