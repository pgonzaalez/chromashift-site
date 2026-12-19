import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { copy } from "./copy.ts";
import type { Lang } from "./lib/lang.ts";
import { PreferencesContext, type Preferences, type Theme } from "./preferences-context.ts";
const THEME_KEY = "chromashift-theme";
const LANG_KEY = "chromashift-lang";

function readLang(): Lang {
  try {
    return localStorage.getItem(LANG_KEY) === "en" ? "en" : "es";
  } catch {
    return "es";
  }
}

function readTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readLang);
  const [theme, setTheme] = useState<Theme>(readTheme);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = copy[lang].meta.title;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute("content", copy[lang].meta.description);
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* Storage can be blocked. The choice still applies for this visit. */
    }
  }, [lang]);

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
    () => ({ lang, theme, t: copy[lang], setLang, toggleTheme }),
    [lang, theme, setLang, toggleTheme],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}
