import type { ReactNode } from "react";

export default function PlaceholderNote({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <p className="inline-flex items-center gap-2 rounded-md border border-dashed border-theme px-3 py-2 font-ui text-[11px] uppercase tracking-[0.16em] text-muted">
      <span aria-hidden="true" className="text-[var(--accent)]">
        ●
      </span>
      {children}
    </p>
  );
}
