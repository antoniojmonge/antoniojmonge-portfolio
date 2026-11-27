import type { ReactNode } from "react";

type Country = "pe" | "co";

const FLAGS: Record<Country, ReactNode> = {
  pe: (
    <svg viewBox="0 0 24 16" className="h-full w-full" preserveAspectRatio="none">
      <rect width="24" height="16" fill="#ffffff" />
      <rect width="8" height="16" fill="#d91023" />
      <rect x="16" width="8" height="16" fill="#d91023" />
    </svg>
  ),
  co: (
    <svg viewBox="0 0 24 16" className="h-full w-full" preserveAspectRatio="none">
      <rect width="24" height="16" fill="#fcd116" />
      <rect y="8" width="24" height="4" fill="#003893" />
      <rect y="12" width="24" height="4" fill="#ce1126" />
    </svg>
  ),
};

export default function CountryFlag({
  country,
  className = "h-3.5 w-5",
}: {
  country: Country;
  className?: string;
}) {
  return (
    <span
      className={`inline-block shrink-0 overflow-hidden rounded-[2px] align-middle ring-1 ring-black/30 ${className}`}
      aria-hidden="true"
    >
      {FLAGS[country]}
    </span>
  );
}
