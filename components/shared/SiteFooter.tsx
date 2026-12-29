import Link from "next/link";

export default function SiteFooter({
  showPortalLink = true,
}: {
  showPortalLink?: boolean;
}) {
  return (
    <footer className="border-t border-theme bg-band">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 py-8 text-center font-ui text-[11px] uppercase tracking-[0.2em] text-faint sm:flex-row sm:justify-between sm:text-left">
        <p>© 2026 Antonio J. Monge. Todos los derechos reservados.</p>
        {showPortalLink && (
          <Link href="/" className="transition-colors hover:text-[var(--accent)]">
            ← Volver al portal
          </Link>
        )}
      </div>
    </footer>
  );
}
