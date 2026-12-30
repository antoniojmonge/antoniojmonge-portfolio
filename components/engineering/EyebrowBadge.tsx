import type { ReactNode } from "react";

export default function EyebrowBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-theme bg-[var(--card)] px-4 py-1.5 font-eng text-[10px] uppercase tracking-[0.2em] text-body backdrop-blur-md">
      {children}
    </span>
  );
}
