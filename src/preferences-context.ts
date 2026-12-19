import { createContext } from "react";
import type { Copy } from "./copy.ts";
import type { Lang } from "./lib/lang.ts";

export type Theme = "dark" | "light";

export type Preferences = {
  lang: Lang;
  theme: Theme;
  t: Copy;
  setLang: (lang: Lang) => void;
  toggleTheme: () => void;
};

export const PreferencesContext = createContext<Preferences | null>(null);
