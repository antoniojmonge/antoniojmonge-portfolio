"use client";

export default function CvActions() {
  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 font-eng text-xs font-semibold uppercase tracking-[0.16em] text-[#04141a] transition-colors hover:bg-[var(--accent-hover)]"
      >
        Imprimir / Guardar PDF
      </button>
    </div>
  );
}
