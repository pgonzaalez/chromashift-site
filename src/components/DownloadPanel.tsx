import { useState } from "react";
import { IconDownload } from "./Icons.tsx";
import { formatMegabytes, formatReleaseDate } from "../lib/format.ts";
import { LATEST_PAGE, RELEASES_PAGE, type ReleaseFailure } from "../lib/release.ts";
import type { ReleaseView } from "../lib/useRelease.ts";
import { usePreferences } from "../usePreferences.ts";
import { primaryButton } from "../ui.ts";

function fallbackCopy(reason: ReleaseFailure, t: ReturnType<typeof usePreferences>["t"]): string {
  if (reason === "rate-limit") return t.download.fallbackRate;
  if (reason === "no-installer") return t.download.fallbackMissing;
  return t.download.fallbackUnreachable;
}

export function DownloadPanel({ release, align = "center" }: { release: ReleaseView; align?: "center" | "start" }) {
  const { lang, t } = usePreferences();
  const [copied, setCopied] = useState(false);
  const ready = release.status === "ready";
  const href = ready ? release.release.exe.url : LATEST_PAGE;
  const published = ready && release.release.publishedAt ? formatReleaseDate(release.release.publishedAt, lang) : null;

  const copyDigest = async () => {
    if (!ready || !release.release.exe.digest) return;
    try {
      await navigator.clipboard.writeText(release.release.exe.digest);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={align === "center" ? "mx-auto max-w-xl text-center" : "max-w-xl text-left"}>
      <div className={`flex flex-wrap items-center gap-x-5 gap-y-3 ${align === "center" ? "justify-center" : ""}`}>
        <a
          href={href}
          className={primaryButton}
          {...(ready ? {} : { target: "_blank", rel: "noreferrer noopener" })}
        >
          <IconDownload className="size-[18px]" />
          {release.status === "loading" ? t.download.loading : ready ? t.download.cta : t.download.ctaFallback}
        </a>
        <div className={`flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium ${align === "center" ? "justify-center" : ""}`}>
          {ready && release.release.msi && (
            <a className="text-[#0040dd] underline-offset-4 hover:underline dark:text-[#0a84ff]" href={release.release.msi.url}>
              {t.download.msi}
              <span className="font-normal text-[#3a3a3c] dark:text-white/60">
                {" "}
                · {formatMegabytes(release.release.msi.size, lang)}
              </span>
            </a>
          )}
          <a
            className="text-[#0040dd] underline-offset-4 hover:underline dark:text-[#0a84ff]"
            href={RELEASES_PAGE}
            target="_blank"
            rel="noreferrer noopener"
          >
            {t.download.allReleases}
          </a>
        </div>
      </div>

      <div className="mt-5 min-h-8" aria-live="polite">
        {release.status === "loading" && (
          <div className={`flex gap-2 ${align === "center" ? "justify-center" : ""}`}>
            <span className="h-7 w-16 animate-pulse rounded-full bg-black/10 dark:bg-white/10" />
            <span className="h-7 w-20 animate-pulse rounded-full bg-black/10 dark:bg-white/10" />
            <span className="h-7 w-24 animate-pulse rounded-full bg-black/10 dark:bg-white/10" />
          </div>
        )}
        {ready && (
          <dl className={`flex flex-wrap gap-2 ${align === "center" ? "justify-center" : ""}`}>
            <Chip label={t.download.version} value={release.release.version} />
            <Chip label={t.download.size} value={formatMegabytes(release.release.exe.size, lang)} />
            {published && <Chip label={t.download.published} value={published} />}
          </dl>
        )}
        {release.status === "fallback" && (
          <p className="text-sm leading-relaxed text-[#3a3a3c] dark:text-white/70">{fallbackCopy(release.reason, t)}</p>
        )}
      </div>

      {ready && (
        <p className={`mt-3 break-all font-mono text-xs text-[#3a3a3c] dark:text-white/55 ${align === "center" ? "" : ""}`}>
          <span className="font-sans">{t.download.file}: </span>
          {release.release.exe.name}
        </p>
      )}

      {ready && release.release.exe.digest && (
        <div className={`mt-3 ${align === "center" ? "mx-auto max-w-lg" : ""}`}>
          <div className="flex items-start justify-between gap-3 rounded-2xl border border-black/10 bg-black/[0.03] px-3 py-2 text-left dark:border-white/10 dark:bg-white/[0.04]">
            <p className="min-w-0 break-all font-mono text-[11px] leading-relaxed text-[#3a3a3c] dark:text-white/60">
              <span className="font-sans font-medium text-[#1d1d1f] dark:text-white/80">{t.download.sha} </span>
              {release.release.exe.digest}
            </p>
            <button
              type="button"
              onClick={() => void copyDigest()}
              className="shrink-0 rounded-full px-2 py-1 text-xs font-medium text-[#0040dd] hover:bg-black/5 dark:text-[#0a84ff] dark:hover:bg-white/10"
            >
              {copied ? t.download.copied : t.download.copySha}
            </button>
          </div>
        </div>
      )}

      <p
        className={`mt-4 rounded-2xl border border-black/10 bg-black/[0.03] px-4 py-3 text-sm leading-relaxed text-[#3a3a3c] dark:border-white/10 dark:bg-white/[0.04] dark:text-white/70 ${
          align === "center" ? "text-left" : ""
        }`}
      >
        {t.download.note}
      </p>
    </div>
  );
}

function Chip({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-full border border-black/10 bg-white/70 px-3 py-1 text-xs dark:border-white/10 dark:bg-white/8">
      <dt className="sr-only">{label}</dt>
      <dd className="font-medium tabular-nums text-[#1d1d1f] dark:text-white">
        <span className="mr-1 font-normal text-[#3a3a3c] dark:text-white/55">{label}</span>
        {value}
      </dd>
    </div>
  );
}
