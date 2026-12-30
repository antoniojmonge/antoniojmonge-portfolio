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
      <h2 className="mt-4 font-eng text-4xl font-bold leading-[1.08] tracking-[-0.025em] sm:text-5xl">
        {lines.map((line) => (
          <span
            key={line.text}
            className={`block ${line.accent ? "text-[var(--accent)]" : ""}`}
          >
            {line.text}
          </span>
        ))}
      </h2>
    </div>
  );
}
