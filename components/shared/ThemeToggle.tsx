"use client";

import { useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [light, setLight] = useState(false);

  const toggle = () => {
    const next = !document.documentElement.classList.contains("light-mode");
    document.documentElement.classList.toggle("light-mode", next);
    setLight(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={light ? "Activar modo oscuro" : "Activar modo claro"}
      className="theme-button"
    >
      {light ? (
        <Moon size={18} aria-hidden="true" />
      ) : (
        <Sun size={18} aria-hidden="true" />
      )}
    </button>
  );
}
