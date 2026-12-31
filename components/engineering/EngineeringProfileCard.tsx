import Image from "next/image";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { engineeringProfile } from "@/data/engineering";

const socialButton =
  "flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-black/20 text-white/80 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[#04141a] hover:shadow-[0_0_18px_rgba(47,143,176,0.45)]";

export default function EngineeringProfileCard() {
  return (
    <aside className="eng-profile">
      <div className="relative h-[460px] w-full overflow-hidden lg:h-full">
        <Image
          src={engineeringProfile.photo}
          alt={engineeringProfile.name}
          fill
          sizes="(min-width: 1024px) 20vw, 100vw"
          className="object-cover object-[50%_20%] grayscale-[20%] lg:object-center"
          priority
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-black/60 to-transparent"
        />

        <div className="absolute inset-x-0 bottom-0 p-5 lg:pl-14">
          <h2 className="font-eng text-2xl font-light tracking-[-0.03em] text-white">
            {engineeringProfile.name}
          </h2>

          <div className="mt-2 space-y-1.5 font-eng text-[10px] uppercase tracking-[0.12em] text-white/60">
            <p>
              <span className="text-white/40">Rol</span> ·{" "}
              {engineeringProfile.role}
            </p>
            <p>
              <span className="text-white/40">Ubicación</span> ·{" "}
              {engineeringProfile.location}
            </p>
            <p>{engineeringProfile.availability}</p>
            <p>{engineeringProfile.license}</p>
          </div>

          <div className="mt-5 flex items-center gap-2">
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
              href="https://www.linkedin.com/in/luis-jara-monge-b722ba20a"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Luis Jara M."
              className={socialButton}
            >
              <FaLinkedin size={18} aria-hidden="true" />
            </a>
          </div>

          <p className="mt-5 font-eng text-[10px] uppercase tracking-[0.14em] leading-relaxed text-white/45">
            © {new Date().getFullYear()} Luis Jara M. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </aside>
  );
}
