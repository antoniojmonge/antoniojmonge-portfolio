import type { ReactNode } from "react";

export default function EyebrowBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-theme bg-[var(--card)] px-4 py-1.5 font-eng text-[10px] uppercase tracking-[0.22em] text-body backdrop-blur-md">
      <span aria-hidden="true" className="text-[var(--accent)]">
        ●
      </span>
      {children}
    </span>
  );
}
