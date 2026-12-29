import type { ReactNode } from "react";

export default function Container({
  children,
  className = "",
  size = "lg",
}: {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const max =
    size === "sm" ? "max-w-3xl" : size === "md" ? "max-w-5xl" : "max-w-6xl";

  return (
    <div className={`mx-auto w-full ${max} px-6 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}
