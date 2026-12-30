import SocialBand from "@/components/shared/SocialBand";
import BuyLinks from "@/components/writer/BuyLinks";

export default function WriterContactSection() {
  return (
    <div id="contacto" className="scroll-mt-24">
      <section className="border-t border-theme py-20">
        <div className="mx-auto max-w-5xl px-8">
          <span className="font-ui text-[11px] uppercase tracking-[0.3em] text-[var(--accent)]">
            Contacto
          </span>
          <h2 className="mt-3 font-title text-4xl uppercase tracking-[0.08em] sm:text-5xl">
            Contacto
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-body">
            Redes, consultas y adquisición de obras.
          </p>

          <h3 className="mt-10 font-title text-2xl">
            Adquirir Estirpe Impura
          </h3>
          <div className="mt-4">
            <BuyLinks />
          </div>
        </div>
      </section>
      <SocialBand />
    </div>
  );
}
