import { createContext } from "react";
import type { Copy } from "./copy.ts";

export type Theme = "dark" | "light";

export type Preferences = {
  theme: Theme;
  t: Copy;
  toggleTheme: () => void;
};

export const PreferencesContext = createContext<Preferences | null>(null);
