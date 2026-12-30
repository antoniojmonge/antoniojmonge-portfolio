"use client";

export default function CvActions() {
  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-[#04141a] transition-colors hover:bg-[var(--accent-hover)]"
      >
        Imprimir / Guardar PDF
      </button>
    </div>
  );
}
