import { Component } from "react";
import type { ReactNode } from "react";
import { ColorDemo } from "./components/ColorDemo.tsx";
import { DownloadPanel } from "./components/DownloadPanel.tsx";
import { Features } from "./components/Features.tsx";
import { Footer } from "./components/Footer.tsx";
import { Nav } from "./components/Nav.tsx";
import { useLatestRelease } from "./lib/useRelease.ts";
import { usePreferences } from "./usePreferences.ts";
import { panel } from "./ui.ts";

export default function App() {
  const release = useLatestRelease();
  const { t } = usePreferences();

  return (
    <div id="top" className="atmosphere min-h-screen overflow-x-clip text-[#1d1d1f] dark:text-white">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        {t.nav.skip}
      </a>
      <Nav />
      <main id="content">
        <Hero release={release} />
        <SectionBoundary fallback={<DemoFallback />}>
          <ColorDemo />
        </SectionBoundary>
        <Features />
        <DownloadBand release={release} />
      </main>
      <Footer />
    </div>
  );
}

function Hero({ release }: { release: ReturnType<typeof useLatestRelease> }) {
  const { t } = usePreferences();

  return (
    <section className="px-5 pt-16 pb-4 md:px-6 md:pt-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-[13px] font-semibold tracking-[0.16em] text-[#0040dd] uppercase dark:text-[#0a84ff]">{t.hero.kicker}</p>
        <h1 className="font-display mt-4 text-[clamp(2.7rem,7vw,5.4rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance">
          {t.hero.titleLead}{" "}
          <span className="bg-gradient-to-r from-[#0040dd] via-[#bf5af2] to-[#ff9f0a] bg-clip-text text-transparent dark:from-[#0a84ff] dark:via-[#e07bff] dark:to-[#ffd60a]">
            {t.hero.titleAccent}
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#3a3a3c] md:text-xl dark:text-white/75">
          {t.hero.subtitle}
        </p>
      </div>
      <div className="mx-auto mt-10 max-w-[1120px]">
        <DownloadPanel release={release} />
      </div>
    </section>
  );
}

function DownloadBand({ release }: { release: ReturnType<typeof useLatestRelease> }) {
  const { t } = usePreferences();

  return (
    <section id="download" className="scroll-mt-28 px-5 py-16 md:px-6 md:py-24">
      <div className={`${panel} mx-auto max-w-[1120px] px-5 py-12 md:px-12 md:py-16`}>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-balance md:text-5xl">{t.band.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-[#3a3a3c] dark:text-white/75">{t.band.body}</p>
        </div>
        <div className="mt-8">
          <DownloadPanel release={release} />
        </div>
      </div>
    </section>
  );
}

function DemoFallback() {
  const { t } = usePreferences();
  return <p className="mx-auto max-w-[1120px] px-6 py-10 text-sm text-[#3a3a3c] dark:text-white/70">{t.boundary}</p>;
}

class SectionBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
