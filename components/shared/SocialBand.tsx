import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";
import { site } from "@/data/site";

const links = [
  {
    href: site.socials.instagram,
    label: "Instagram",
    icon: FaInstagram,
    aria: "Instagram de Antonio J. Monge",
  },
  {
    href: site.socials.tiktok,
    label: "TikTok",
    icon: FaTiktok,
    aria: "TikTok de Antonio J. Monge",
  },
  {
    href: site.socials.whatsapp,
    label: "WhatsApp",
    icon: FaWhatsapp,
    aria: "Contactar por WhatsApp",
  },
];

export default function SocialBand({
  title = "Sígueme",
}: {
  title?: string | null;
}) {
  return (
    <section
      aria-label="Redes sociales"
      className="border-t border-theme bg-band"
    >
      <div className={`mx-auto max-w-4xl px-6 ${title ? "py-16" : "py-12"}`}>
        {title && (
          <p className="mb-10 text-center font-ui text-xs uppercase tracking-[0.4em] text-muted">
            {title}
          </p>
        )}

        <div className="grid grid-cols-1 divide-y divide-[var(--border)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {links.map(({ href, label, icon: Icon, aria }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={aria}
              className="flex flex-col items-center gap-4 py-4 text-[var(--text-quote)] transition-colors hover:text-[var(--accent)]"
            >
              <Icon size={40} aria-hidden="true" />
              <span className="font-ui text-[11px] uppercase tracking-[0.3em]">
                {label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
