import { buyLinks } from "@/data/writer";

export default function BuyLinks() {
  return (
    <div className="flex max-w-md flex-col gap-2">
      {buyLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-4 rounded-lg border border-theme px-4 py-3 transition hover:border-[var(--accent)]"
        >
          <span className="text-sm text-body">{link.label}</span>
          <span
            aria-hidden="true"
            className="text-xs uppercase tracking-widest text-quote"
          >
            ↗
          </span>
        </a>
      ))}
    </div>
  );
}
