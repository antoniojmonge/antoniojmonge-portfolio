import { estirpeStories } from "@/data/writer";

export default function EstirpeIndex() {
  return (
    <section className="border-t border-theme py-20">
      <div className="mx-auto max-w-3xl px-8">
        <h2 className="mb-2 font-title text-3xl">
          Índice · Estirpe Impura
        </h2>
        <p className="mb-8 text-muted">
          Diez relatos escritos y publicados entre 2023 y 2026.
        </p>

        <ol>
          {estirpeStories.map((story, i) => (
            <li
              key={story.title}
              className="flex items-baseline gap-4 border-b border-theme py-3 last:border-b-0"
            >
              <span className="w-8 font-nav text-xs tabular-nums text-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 font-title text-lg md:text-xl">
                {story.title}
              </span>
              <span className="font-nav text-xs tabular-nums text-faint">
                {story.year}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
