"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";

/** localStorage key shared with the no-FOUC bootstrap script in layout.tsx. */
const STORAGE_KEY = "theme";

function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
}

/**
 * Day / night switch. The correct theme is already applied before paint by the
 * inline script in the document head, so this only mirrors that state, persists
 * the user's choice, and animates the icon swap.
 */
export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    setMounted(true);
    // Enable colour cross-fades only after the first paint, so loading the page
    // straight into night mode doesn't fade in from white.
    const id = requestAnimationFrame(() =>
      document.documentElement.classList.add("theme-transitions"),
    );
    return () => cancelAnimationFrame(id);
  }, []);

  // Keep in sync with the OS preference while the user hasn't chosen explicitly.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => {
      if (localStorage.getItem(STORAGE_KEY)) return;
      setDark(e.matches);
      applyTheme(e.matches);
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
    } catch {
      /* ignore unavailable storage */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      role="switch"
      aria-checked={dark}
      aria-label={dark ? "Switch to day theme" : "Switch to night theme"}
      title={dark ? "Switch to day theme" : "Switch to night theme"}
      className="focus-ring relative flex h-10 w-10 items-center justify-center rounded-xl border border-ink-200 bg-surface text-ink-600 transition-colors hover:bg-ink-50 hover:text-ink-900"
    >
      {/* Render the icon only after mount to avoid an SSR/client mismatch. */}
      {mounted && (
        <AnimatePresence initial={false} mode="wait">
          <motion.span
            key={dark ? "moon" : "sun"}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {dark ? (
              <Moon className="h-5 w-5" strokeWidth={2} />
            ) : (
              <Sun className="h-5 w-5" strokeWidth={2} />
            )}
          </motion.span>
        </AnimatePresence>
      )}
    </button>
  );
}
