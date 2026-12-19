"use client";
import { useEffect, useState } from "react";
import { LuMoon, LuSun } from "react-icons/lu";

export default function ThemeToggle() {
  // null until mounted: the server can't know the theme, so render a neutral button first.
  const [dark, setDark] = useState(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="grid h-10 w-10 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-brand hover:text-brand"
    >
      {dark ? <LuSun size={18} aria-hidden="true" /> : <LuMoon size={18} aria-hidden="true" />}
    </button>
  );
}
