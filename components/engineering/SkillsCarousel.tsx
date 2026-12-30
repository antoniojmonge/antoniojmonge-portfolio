import { Cloud, Database, Video } from "lucide-react";
import { toolSkills } from "@/data/engineering";

const toolIcons = {
  database: Database,
  video: Video,
  cloud: Cloud,
} as const;

type Skill = (typeof toolSkills)[number];

function SkillCard({
  skill,
  duplicate = false,
}: {
  skill: Skill;
  duplicate?: boolean;
}) {
  const Icon = skill.icon ? toolIcons[skill.icon] : null;

  return (
    <div
      className="group flex w-[150px] shrink-0 flex-col items-center sm:w-[176px]"
      aria-hidden={duplicate ? true : undefined}
    >
      <div className="skill-card flex h-[150px] w-full items-center justify-center p-4 transition-all duration-1000 hover:-translate-y-1 hover:border-[var(--accent)] sm:h-[176px]">
        {skill.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={skill.image}
            alt={duplicate ? "" : skill.name}
            loading="lazy"
            decoding="async"
            className={`max-h-16 w-auto max-w-[86%] object-contain transition-transform duration-1000 group-hover:scale-110 ${
              skill.className ?? ""
            }`}
          />
        ) : (
          Icon && (
            <Icon
              size={44}
              aria-hidden="true"
              className="text-foreground transition-transform duration-1000 group-hover:scale-110"
            />
          )
        )}
      </div>
      <span className="mt-3 font-eng text-sm text-body">{skill.name}</span>
    </div>
  );
}

function MarqueeRow({ items }: { items: Skill[] }) {
  return (
    <div className="marquee">
      <div
        className="marquee-track"
        style={{ animationDuration: `${items.length * 7}s` }}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="marquee-group"
            aria-hidden={copy === 1 ? true : undefined}
          >
            {items.map((skill) => (
              <SkillCard
                key={`${copy}-${skill.name}`}
                skill={skill}
                duplicate={copy === 1}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SkillsCarousel() {
  const row1 = toolSkills.slice(0, 5);
  const row2 = toolSkills.slice(5);

  return (
    <div className="mx-auto mt-12 flex w-full max-w-[800px] flex-col gap-8">
      <MarqueeRow items={row1} />
      <MarqueeRow items={row2} />
    </div>
  );
}
