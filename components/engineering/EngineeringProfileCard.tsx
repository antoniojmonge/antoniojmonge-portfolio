import Image from "next/image";
import { FaGithub, FaWhatsapp } from "react-icons/fa";
import { Mail } from "lucide-react";
import { engineeringProfile } from "@/data/engineering";

const socialButton =
  "flex h-11 w-11 items-center justify-center rounded-xl border border-theme text-body transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#04141a] hover:shadow-[0_0_18px_rgba(47,143,176,0.35)]";

export default function EngineeringProfileCard() {
  return (
    <aside className="engineering-glass h-fit overflow-hidden lg:sticky lg:top-24">
      <div className="p-5 pb-0">
        <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-theme">
          <Image
            src={engineeringProfile.photo}
            alt={engineeringProfile.name}
            fill
            sizes="(min-width: 1024px) 360px, 100vw"
            className="object-cover object-top grayscale-[35%]"
            priority
          />
        </div>
      </div>

      <div className="p-5">
        <h2 className="font-eng text-3xl font-light tracking-[-0.03em] text-foreground">
          {engineeringProfile.name}
        </h2>
        <p className="mt-1 font-eng text-base leading-relaxed text-muted">
          {engineeringProfile.role}
        </p>
        <p className="mt-2 font-eng text-[11px] uppercase tracking-[0.16em] text-faint">
          {engineeringProfile.location}
        </p>

        <div className="mt-6 flex items-center gap-3">
          <a
            href="https://github.com/antoniojmonge"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub de Luis Jara M."
            className={socialButton}
          >
            <FaGithub size={18} aria-hidden="true" />
          </a>
          <a
            href="https://wa.me/51989942009"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp de Luis Jara M."
            className={socialButton}
          >
            <FaWhatsapp size={18} aria-hidden="true" />
          </a>
          <a
            href={`mailto:${engineeringProfile.email}`}
            aria-label="Enviar correo a Luis Jara M."
            className={socialButton}
          >
            <Mail size={17} aria-hidden="true" />
          </a>
        </div>

        <a
          href={`mailto:${engineeringProfile.email}`}
          className="mt-6 block break-all font-eng text-base text-body underline decoration-[var(--border)] underline-offset-4 transition-colors hover:text-[var(--accent)]"
        >
          {engineeringProfile.email}
        </a>
      </div>
    </aside>
  );
}
