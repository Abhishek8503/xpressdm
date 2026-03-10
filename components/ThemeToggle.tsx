"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="fixed top-4 right-4 z-50 flex items-center gap-2
        px-3 py-1.5 rounded-lg text-sm font-medium
        bg-white dark:bg-[#1E1118] shadow-md
        text-[#060b13] dark:text-white
        border border-[#EDE8E8] dark:border-[#2E1E28]
        hover:opacity-80 transition-opacity"
      aria-label="Toggle theme"
    >
      {isDark ? "☀️" : "🌙"}
    </button>
  );
}
