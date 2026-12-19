export const LATEST_API = "https://api.github.com/repos/pgonzaalez/chromashift/releases/latest";
export const LATEST_PAGE = "https://github.com/pgonzaalez/chromashift/releases/latest";
export const RELEASES_PAGE = "https://github.com/pgonzaalez/chromashift/releases";
export const REPO_PAGE = "https://github.com/pgonzaalez/chromashift";

const DOWNLOAD_PREFIX = "https://github.com/pgonzaalez/chromashift/releases/download/";

export type InstallerAsset = {
  name: string;
  size: number;
  url: string;
  digest: string | null;
};

export type ReleaseInfo = {
  version: string;
  publishedAt: string | null;
  exe: InstallerAsset;
  msi: InstallerAsset | null;
};

export type ReleaseFailure = "rate-limit" | "unreachable" | "no-installer";

export type ReleaseResult =
  | { ok: true; release: ReleaseInfo }
  | { ok: false; reason: ReleaseFailure };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function isSafeDownloadUrl(url: string): boolean {
  if (!url.startsWith(DOWNLOAD_PREFIX) || /[\s\\]/.test(url)) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && parsed.hostname === "github.com";
  } catch {
    return false;
  }
}

function parseAsset(value: unknown): InstallerAsset | null {
  if (!isRecord(value)) return null;
  const { name, size, browser_download_url: url, digest } = value;
  if (typeof name !== "string" || typeof url !== "string" || typeof size !== "number") return null;
  if (!Number.isFinite(size) || size < 0 || name.length > 180 || !isSafeDownloadUrl(url)) return null;
  const sha =
    typeof digest === "string" && /^sha256:[a-f0-9]{64}$/i.test(digest)
      ? digest.slice("sha256:".length).toLowerCase()
      : null;
  return { name, size, url, digest: sha };
}

export function selectInstallers(assets: unknown): { exe: InstallerAsset | null; msi: InstallerAsset | null } {
  if (!Array.isArray(assets)) return { exe: null, msi: null };
  const parsed = assets.flatMap((asset) => {
    const item = parseAsset(asset);
    return item ? [item] : [];
  });
  const exes = parsed.filter((asset) => /\.exe$/i.test(asset.name));
  const exe = exes.find((asset) => /setup/i.test(asset.name)) ?? exes[0] ?? null;
  const msi = parsed.find((asset) => /\.msi$/i.test(asset.name)) ?? null;
  return { exe, msi };
}

export function parseRelease(payload: unknown): ReleaseInfo | null {
  if (!isRecord(payload) || typeof payload.tag_name !== "string") return null;
  const tag = payload.tag_name.trim();
  if (!/^v?\d+\.\d+\.\d+(?:[-+.][\w.-]+)?$/.test(tag)) return null;
  const { exe, msi } = selectInstallers(payload.assets);
  if (!exe) return null;
  return {
    version: tag.startsWith("v") ? tag : `v${tag}`,
    publishedAt: typeof payload.published_at === "string" ? payload.published_at : null,
    exe,
    msi,
  };
}

export function classifyHttpFailure(status: number, remaining: string | null, body: string): ReleaseFailure {
  if (status === 429 || remaining === "0" || /rate limit/i.test(body)) return "rate-limit";
  return "unreachable";
}

export async function fetchLatestRelease(signal?: AbortSignal): Promise<ReleaseResult> {
  try {
    const response = await fetch(LATEST_API, { signal, cache: "no-cache" });
    if (!response.ok) {
      const body = await response.text();
      return {
        ok: false,
        reason: classifyHttpFailure(response.status, response.headers.get("x-ratelimit-remaining"), body),
      };
    }
    const payload: unknown = await response.json();
    const release = parseRelease(payload);
    return release ? { ok: true, release } : { ok: false, reason: "no-installer" };
  } catch {
    return { ok: false, reason: "unreachable" };
  }
}
