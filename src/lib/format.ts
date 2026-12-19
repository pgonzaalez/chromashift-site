import type { Lang } from "./lang.ts";

function locale(lang: Lang): string {
  return lang === "es" ? "es-ES" : "en-US";
}

export function formatMegabytes(bytes: number, lang: Lang): string {
  const formatted = new Intl.NumberFormat(locale(lang), {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(bytes / (1024 * 1024));
  return `${formatted} MB`;
}

export function formatReleaseDate(iso: string, lang: Lang): string | null {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat(locale(lang), {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function formatDecimal(value: number, lang: Lang, digits: number): string {
  return new Intl.NumberFormat(locale(lang), {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function formatKelvin(value: number, lang: Lang): string {
  return `${new Intl.NumberFormat(locale(lang), { maximumFractionDigits: 0 }).format(value)} K`;
}
