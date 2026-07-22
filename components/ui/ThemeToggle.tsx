"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  const toggleTheme = () => {
    if (dark) {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }

    setDark(!dark);
  };

  return (
    <button
      onClick={toggleTheme}
      className="fixed bottom-8 left-8 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-black/70 backdrop-blur-xl transition hover:scale-110"
      aria-label="Toggle Theme"
    >
      {dark ? (
        <Sun className="text-yellow-400" size={24} />
      ) : (
        <Moon className="text-violet-400" size={24} />
      )}
    </button>
  );
}