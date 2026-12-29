import type { ReactNode } from "react";

export default function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
  titleClassName = "font-title text-4xl sm:text-5xl",
}: {
  kicker?: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
  titleClassName?: string;
}) {
  const alignment = align === "center" ? "text-center items-center" : "";

  return (
    <header className={`flex flex-col gap-3 ${alignment}`}>
      {kicker && (
        <span className="font-ui text-[11px] uppercase tracking-[0.3em] text-[var(--accent)]">
          {kicker}
        </span>
      )}
      <h2 className={titleClassName}>{title}</h2>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-body">
          {description}
        </p>
      )}
    </header>
  );
}
