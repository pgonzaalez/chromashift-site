import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { copy } from "./copy.ts";
import { PreferencesContext, type Preferences, type Theme } from "./preferences-context.ts";
const THEME_KEY = "chromashift-theme";

function readTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(readTheme);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }, []);

  useEffect(() => {
    document.documentElement.lang = "en";
    document.title = copy.meta.title;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute("content", copy.meta.description);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    themeColor?.setAttribute("content", theme === "dark" ? "#050506" : "#f5f5f7");
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* Storage can be blocked. The choice still applies for this visit. */
    }
  }, [theme]);

  const value = useMemo<Preferences>(
    () => ({ theme, t: copy, toggleTheme }),
    [theme, toggleTheme],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}
