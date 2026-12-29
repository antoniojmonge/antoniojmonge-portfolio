"use client";

export default function CvActions({
  hasPdf = false,
  pdfUrl = "",
}: {
  hasPdf?: boolean;
  pdfUrl?: string;
}) {
  const disabledClass =
    "inline-flex items-center gap-2 rounded-lg border border-theme px-5 py-2.5 font-ui text-xs uppercase tracking-[0.2em] text-muted opacity-50 cursor-not-allowed";

  return (
    <div className="flex flex-wrap gap-3">
      <button type="button" disabled aria-disabled="true" className={disabledClass}>
        Ver CV
      </button>
      {hasPdf ? (
        <a
          href={pdfUrl}
          download
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-[#04141a] transition-colors hover:bg-[var(--accent-hover)]"
        >
          Descargar PDF
        </a>
      ) : (
        <button
          type="button"
          disabled
          aria-disabled="true"
          className={disabledClass}
        >
          Descargar PDF
        </button>
      )}
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-2 rounded-lg border border-theme px-5 py-2.5 font-ui text-xs uppercase tracking-[0.2em] text-body transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
      >
        Imprimir / Guardar PDF
      </button>
    </div>
  );
}
