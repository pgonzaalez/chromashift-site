import { IconMoon, IconSun, LogoMark } from "./Icons.tsx";
import { REPO_PAGE } from "../lib/release.ts";
import { usePreferences } from "../usePreferences.ts";

const links = [
  ["demo", "#demo"],
  ["features", "#features"],
  ["download", "#download"],
] as const;

export function Nav() {
  const { theme, t, toggleTheme } = usePreferences();

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-[#f5f5f7]/75 backdrop-blur-xl dark:border-white/10 dark:bg-[#050506]/70">
      <nav className="mx-auto max-w-[1120px] px-5 md:px-6" aria-label={t.nav.home}>
        <div className="flex h-16 items-center gap-3">
        <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <img src="/ChromaShift.png" alt={t.nav.home} className="h-15 w-auto" />
          ChromaShift
        </a>

        <div className="ml-auto hidden items-center gap-1 md:flex">
          {links.map(([key, href]) => (
            <a
              key={key}
              href={href}
              className="rounded-full px-3 py-1.5 text-sm text-[#3a3a3c] transition hover:bg-black/5 hover:text-black dark:text-white/75 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {t.nav[key]}
            </a>
          ))}
          <a
            href={REPO_PAGE}
            target="_blank"
            rel="noreferrer noopener"
            className="rounded-full px-3 py-1.5 text-sm text-[#3a3a3c] transition hover:bg-black/5 hover:text-black dark:text-white/75 dark:hover:bg-white/10 dark:hover:text-white"
          >
            {t.nav.github}
          </a>
        </div>

        <div className="ml-auto flex items-center gap-2 md:ml-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.nav.themeToLight : t.nav.themeToDark}
            className="flex size-9 items-center justify-center rounded-full bg-black/[0.06] text-[#1d1d1f] transition hover:bg-black/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/16"
          >
            {theme === "dark" ? <IconSun className="size-[18px]" /> : <IconMoon className="size-[18px]" />}
          </button>
        </div>
        </div>
        <div className="-mt-1 flex gap-1 overflow-x-auto pb-3 md:hidden">
          {links.map(([key, href]) => (
            <a key={key} href={href} className="rounded-full px-3 py-1 text-sm text-[#3a3a3c] dark:text-white/75">
              {t.nav[key]}
            </a>
          ))}
          <a href={REPO_PAGE} target="_blank" rel="noreferrer noopener" className="rounded-full px-3 py-1 text-sm text-[#3a3a3c] dark:text-white/75">
            {t.nav.github}
          </a>
        </div>
      </nav>
    </header>
  );
}
