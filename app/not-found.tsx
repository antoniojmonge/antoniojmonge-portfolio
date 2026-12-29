import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--background)] px-6 text-center text-[var(--foreground)]">
      <p className="font-ui text-[11px] uppercase tracking-[0.3em] text-[var(--accent)]">
        Error 404
      </p>
      <h1 className="mt-4 font-ui text-4xl font-bold tracking-tight sm:text-6xl">
        Página no encontrada
      </h1>
      <p className="mt-4 max-w-md text-body">
        La página que buscas no existe o ha cambiado de lugar.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-[var(--accent)] px-6 py-3 font-ui text-xs font-semibold uppercase tracking-[0.2em] text-[#04141a]"
        >
          Ir al portal
        </Link>
        <Link
          href="/ingenieria"
          className="rounded-lg border border-theme px-6 py-3 font-ui text-xs uppercase tracking-[0.2em] text-body"
        >
          Ingeniería
        </Link>
        <Link
          href="/escritor"
          className="rounded-lg border border-theme px-6 py-3 font-ui text-xs uppercase tracking-[0.2em] text-body"
        >
          Escritor
        </Link>
      </div>
    </main>
  );
}
