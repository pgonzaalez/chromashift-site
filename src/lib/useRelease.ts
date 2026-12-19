import { useEffect, useState } from "react";
import { fetchLatestRelease, type ReleaseFailure, type ReleaseInfo } from "./release.ts";

export type ReleaseView =
  | { status: "loading" }
  | { status: "ready"; release: ReleaseInfo }
  | { status: "fallback"; reason: ReleaseFailure };

export function useLatestRelease(): ReleaseView {
  const [view, setView] = useState<ReleaseView>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timeout = window.setTimeout(() => controller.abort(), 8000);

    void fetchLatestRelease(controller.signal).then((result) => {
      if (!active) return;
      setView(result.ok ? { status: "ready", release: result.release } : { status: "fallback", reason: result.reason });
    });

    return () => {
      active = false;
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, []);

  return view;
}
