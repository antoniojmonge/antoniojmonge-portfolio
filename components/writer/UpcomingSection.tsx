import Image from "next/image";
import LetterGlitch from "@/components/LetterGlitch";
import { upcomingBook } from "@/data/writer";

export default function UpcomingSection() {
  return (
    <section
      id="publicaciones"
      className="relative scroll-mt-24 overflow-hidden border-t border-theme bg-black py-28"
    >
      <div className="absolute inset-0">
        <LetterGlitch
          glitchColors={["#2b2b2b", "#dcdcdc", "#707070"]}
          glitchSpeed={70}
          centerVignette={false}
          outerVignette
          smooth
          characters="SENSELESSABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$&*()-_+=/[]{};:<>.,"
        />
      </div>
      <div className="absolute inset-0 bg-black/75" />

      <div className="relative mx-auto max-w-5xl px-8 text-center text-[#f4efe6]">
        <span className="font-nav text-sm uppercase tracking-[0.4em] text-[#e8dcc8]">
          {upcomingBook.label}
        </span>

        <h2 className="mb-8 mt-6 font-title text-6xl md:text-7xl">
          {upcomingBook.title}
        </h2>

        <p className="mx-auto max-w-3xl text-lg leading-8 text-[#b3aa9c]">
          {upcomingBook.description}
        </p>

        <div className="mt-12 flex justify-center">
          <div className="relative aspect-[2/3] w-[240px] overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
            <Image
              src={upcomingBook.cover}
              alt={upcomingBook.coverAlt}
              fill
              sizes="240px"
              className="object-cover"
            />
          </div>
        </div>

        <p className="mt-10 font-nav text-sm uppercase tracking-[0.3em] text-[#8d8375]">
          {upcomingBook.status}
        </p>
      </div>
    </section>
  );
}
