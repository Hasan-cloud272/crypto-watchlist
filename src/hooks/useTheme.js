import { useEffect, useCallback } from "react";
import { useLocalStorage } from "./useLocalStorage";

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function useTheme() {
  const [storedTheme, setTheme] = useLocalStorage("theme", getSystemTheme());
  const theme = storedTheme === "dark" || storedTheme === "light"
    ? storedTheme
    : getSystemTheme();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(
    () => setTheme(theme === "dark" ? "light" : "dark"),
    [setTheme, theme]
  );

  return { theme, toggleTheme };
}