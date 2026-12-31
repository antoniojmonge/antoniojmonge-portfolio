export default function SiteFooter({
  name = "Antonio J. Monge",
}: {
  name?: string;
}) {
  return (
    <footer className="border-t border-theme bg-band">
      <div className="mx-auto flex max-w-6xl items-center justify-center px-6 py-8 text-center font-ui text-[11px] uppercase tracking-[0.2em] text-faint">
        <p>© {new Date().getFullYear()} {name}. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
