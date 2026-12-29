import type { ReactNode } from "react";

export default function ExternalLink({
  href,
  children,
  className = "",
  showArrow = true,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  showArrow?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)] ${className}`}
    >
      {children}
      {showArrow && (
        <span aria-hidden="true" className="text-xs">
          ↗
        </span>
      )}
    </a>
  );
}
