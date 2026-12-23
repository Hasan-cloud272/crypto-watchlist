import { useEffect, useCallback } from "react";
import { flushSync } from "react-dom";
import { useLocalStorage } from "./useLocalStorage";

const THEME_SHIFT_MS = 700;

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function applyTheme(theme, setTheme) {
  document.documentElement.dataset.theme = theme;
  setTheme(theme);
}

export function useTheme() {
  const [storedTheme, setTheme] = useLocalStorage("theme", getSystemTheme());
  const theme = storedTheme === "dark" || storedTheme === "light"
    ? storedTheme
    : getSystemTheme();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark";

    if (prefersReducedMotion()) {
      applyTheme(next, setTheme);
      return;
    }

    if (typeof document.startViewTransition === "function") {
      document.startViewTransition(() => {
        flushSync(() => applyTheme(next, setTheme));
      });
      return;
    }

    const root = document.documentElement;
    root.classList.add("theme-shift");
    applyTheme(next, setTheme);
    window.setTimeout(() => {
      root.classList.remove("theme-shift");
    }, THEME_SHIFT_MS);
  }, [setTheme, theme]);

  return { theme, toggleTheme };
}
