import Image from "next/image";
import { FaGithub, FaWhatsapp } from "react-icons/fa";
import { Mail } from "lucide-react";
import { engineeringProfile } from "@/data/engineering";

export default function EngineeringProfileCard() {
  return (
    <aside className="engineering-glass h-fit p-6 lg:sticky lg:top-24">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-theme">
        <Image
          src={engineeringProfile.photo}
          alt={engineeringProfile.name}
          fill
          sizes="(min-width: 1024px) 280px, 100vw"
          className="object-cover grayscale-[35%]"
          priority
        />
      </div>

      <h2 className="mt-5 font-eng text-2xl font-bold tracking-[-0.02em]">
        {engineeringProfile.name}
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-body">
        {engineeringProfile.role}
      </p>
      <p className="mt-3 font-eng text-[11px] uppercase tracking-[0.18em] text-muted">
        {engineeringProfile.location}
      </p>

      <div className="mt-5 flex items-center gap-3">
        <a
          href="https://github.com/antoniojmonge"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub de Luis Jara M."
          className="flex h-10 w-10 items-center justify-center rounded-full border border-theme text-body transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <FaGithub size={18} aria-hidden="true" />
        </a>
        <a
          href="https://wa.me/51989942009"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp de Luis Jara M."
          className="flex h-10 w-10 items-center justify-center rounded-full border border-theme text-body transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <FaWhatsapp size={18} aria-hidden="true" />
        </a>
        <a
          href={`mailto:${engineeringProfile.email}`}
          aria-label="Enviar correo a Luis Jara M."
          className="flex h-10 w-10 items-center justify-center rounded-full border border-theme text-body transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <Mail size={17} aria-hidden="true" />
        </a>
      </div>

      <a
        href={`mailto:${engineeringProfile.email}`}
        className="mt-5 block break-all font-eng text-sm text-body transition-colors hover:text-[var(--accent)]"
      >
        {engineeringProfile.email}
      </a>
    </aside>
  );
}
