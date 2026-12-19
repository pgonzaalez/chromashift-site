import type { ReactNode } from "react";
import type { FeatureCopy } from "../copy.ts";
import { REPO_PAGE } from "../lib/release.ts";
import { usePreferences } from "../usePreferences.ts";
import { panel } from "../ui.ts";
import { IconApps, IconCode, IconCpu, IconGpu, IconKeys } from "./Icons.tsx";

const span: Record<FeatureCopy["id"], string> = {
  apps: "md:col-span-2 lg:col-span-4",
  gpu: "lg:col-span-2",
  hotkeys: "md:col-span-2 lg:col-span-3",
  engine: "lg:col-span-3",
  source: "md:col-span-2 lg:col-span-6",
};

const icons: Record<FeatureCopy["id"], ReactNode> = {
  apps: <IconApps className="size-5" />,
  gpu: <IconGpu className="size-5" />,
  hotkeys: <IconKeys className="size-5" />,
  engine: <IconCpu className="size-5" />,
  source: <IconCode className="size-5" />,
};

export function Features() {
  const { t } = usePreferences();

  return (
    <section id="features" className="scroll-mt-28 py-8 md:py-12">
      <div className="mx-auto max-w-[1120px] px-5 md:px-6">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold tracking-[0.14em] text-[#0040dd] uppercase dark:text-[#0a84ff]">
            {t.features.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance md:text-5xl">{t.features.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-[#3a3a3c] dark:text-white/75">{t.features.intro}</p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {t.features.items.map((feature) => (
            <article
              key={feature.id}
              className={`${panel} p-6 transition duration-300 hover:-translate-y-0.5 ${span[feature.id]}`}
            >
              <div className="flex size-10 items-center justify-center rounded-2xl bg-[#0a84ff]/10 text-[#0040dd] dark:text-[#0a84ff]">
                {icons[feature.id]}
              </div>
              <p className="mt-5 text-[13px] font-semibold tracking-[0.14em] text-[#0040dd] uppercase dark:text-[#0a84ff]">
                {feature.eyebrow}
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-balance">{feature.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#3a3a3c] dark:text-white/75">{feature.body}</p>
              {feature.hotkeys && (
                <ul className="mt-4 space-y-2">
                  {feature.hotkeys.map((hotkey) => (
                    <li key={hotkey.keys} className="flex items-center justify-between gap-3 text-sm">
                      <kbd className="rounded-lg border border-black/10 bg-black/[0.04] px-2 py-1 font-mono text-xs dark:border-white/10 dark:bg-white/8">
                        {hotkey.keys}
                      </kbd>
                      <span className="text-right text-[#3a3a3c] dark:text-white/70">{hotkey.action}</span>
                    </li>
                  ))}
                </ul>
              )}
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#3a3a3c] dark:text-white/70">
                {feature.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-[#0a84ff]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              {feature.id === "source" && (
                <a
                  href={REPO_PAGE}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-5 inline-flex text-sm font-medium text-[#0040dd] underline-offset-4 hover:underline dark:text-[#0a84ff]"
                >
                  github.com/pgonzaalez/chromashift
                </a>
              )}
            </article>
          ))}
        </div>

        <div className="mt-16 max-w-2xl">
          <p className="text-[13px] font-semibold tracking-[0.14em] text-[#0040dd] uppercase dark:text-[#0a84ff]">
            {t.steps.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance md:text-4xl">{t.steps.title}</h2>
        </div>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {t.steps.items.map((step, index) => (
            <li key={step.title} className={`${panel} p-6`}>
              <span className="font-display text-sm font-semibold text-[#0040dd] dark:text-[#0a84ff]">0{index + 1}</span>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3a3a3c] dark:text-white/70">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
