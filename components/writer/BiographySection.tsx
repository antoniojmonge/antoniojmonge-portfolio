import Image from "next/image";
import AnimatedContent from "@/components/AnimatedContent";
import ScrollFloat from "@/components/ScrollFloat";

export default function BiographySection() {
  return (
    <AnimatedContent
      id="sobre-mi"
      className="relative mx-auto max-w-7xl scroll-mt-24 px-8 py-24"
      direction="horizontal"
      distance={60}
      duration={0.9}
      ease="power3.out"
    >
      <div
        aria-hidden="true"
        className="grid-mesh grid-mesh-left absolute inset-0"
      />
      <div className="relative z-10 grid items-stretch gap-14 lg:grid-cols-[340px_1fr]">
        <div className="flex w-full justify-center">
          <div className="author-photo relative overflow-hidden">
            <Image
              src="/images/me.webp"
              alt="Antonio J. Monge"
              fill
              sizes="(min-width: 1024px) 340px, 100vw"
              className="object-cover grayscale-[60%]"
            />
          </div>
        </div>

        <div>
          <ScrollFloat
            containerClassName="font-title text-4xl sm:text-5xl mb-8"
            ease="power2.out"
          >
            Sobre mí
          </ScrollFloat>

          <div className="space-y-5 text-base leading-8 text-body sm:text-lg">
            <p>
              Desde temprana edad, descubrí que las sombras también podían
              contar historias.
            </p>
            <p>
              Mi literatura explora los rincones más íntimos del miedo: ese que
              no grita, sino que obliga a contener la respiración.
            </p>
            <p>
              Relatos como <em>La confesión del mal</em> y
              <em> Anthuanet </em> reflejan esa búsqueda constante por
              construir atmósferas donde el horror nace dentro de nuestra propia
              mente.
            </p>
            <p>
              He publicado diversos cuentos en el sello editorial{" "}
              <strong>Alas de Cuervo</strong> (Grupo Editorial Letras Negras -
              Colombia), obteniendo menciones y reconocimientos por el manejo
              del suspense psicológico.
            </p>
            <p>
              Actualmente participo en <strong>Carnivale</strong> (SpeedWagon
              Media Works - Perú).
            </p>
            <p>
              Mi obra más reciente, <strong>Estirpe Impura</strong>, reúne diez
              historias sobre degradación humana, egoísmo y horror corporal como
              eje central.
            </p>
          </div>
        </div>
      </div>
    </AnimatedContent>
  );
}
