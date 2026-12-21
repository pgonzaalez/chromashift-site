import { REPO_PAGE } from "../lib/release.ts";
import { usePreferences } from "../usePreferences.ts";
import { LogoMark } from "./Icons.tsx";

export function Footer() {
  const { t } = usePreferences();

  return (
    <footer className="border-t border-black/10 py-10 dark:border-white/10">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-4 px-5 text-sm text-[#3a3a3c] md:flex-row md:items-start md:justify-between md:px-6 dark:text-white/60">
        <div className="flex items-start gap-3">
          <LogoMark className="mt-0.5 size-8 shrink-0" />
          <div>
            <p className="font-semibold text-[#1d1d1f] dark:text-white">ChromaShift</p>
            <p className="mt-1 max-w-xl leading-relaxed">{t.footer.disclaimer}</p>
          </div>
        </div>
        <a
          href={REPO_PAGE}
          target="_blank"
          rel="noreferrer noopener"
          className="font-medium text-[#0040dd] underline-offset-4 hover:underline dark:text-[#0a84ff]"
        >
          {t.footer.source}
        </a>
      </div>
    </footer>
  );
}
