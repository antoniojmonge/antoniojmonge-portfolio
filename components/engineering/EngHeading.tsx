import EyebrowBadge from "@/components/engineering/EyebrowBadge";

export default function EngHeading({
  badge,
  lines,
}: {
  badge: string;
  lines: { text: string; accent?: boolean }[];
}) {
  return (
    <div>
      <EyebrowBadge>{badge}</EyebrowBadge>
      <h2 className="mt-4 font-eng text-4xl font-light leading-[1.06] tracking-[-0.03em] sm:text-5xl">
        {lines.map((line) => (
          <span
            key={line.text}
            className={`block ${
              line.accent ? "text-gradient-accent" : ""
            }`}
          >
            {line.text}
          </span>
        ))}
      </h2>
    </div>
  );
}
