import { useMemo, useState } from "react";
import {
  LIMITS,
  NEUTRAL,
  PRESETS,
  buildCurves,
  curvesToTables,
  presetMatching,
  vibranceToSaturation,
  type Adjustments,
  type PresetId,
} from "../lib/color.ts";
import { formatDecimal, formatKelvin } from "../lib/format.ts";
import { usePreferences } from "../usePreferences.ts";
import { panel, quietButton } from "../ui.ts";
import { PreviewScene } from "./PreviewScene.tsx";
import { SliderField } from "./SliderField.tsx";

const FILTER_ID = "chromashift-preview";

const apps: { exe: string; preset: PresetId; label: "explorer" | "game" | "reader" | "player" }[] = [
  { exe: "explorer.exe", preset: "default", label: "explorer" },
  { exe: "game.exe", preset: "gaming", label: "game" },
  { exe: "reader.exe", preset: "night", label: "reader" },
  { exe: "player.exe", preset: "cinema", label: "player" },
];

export function ColorDemo() {
  const { lang, t } = usePreferences();
  const [adjustments, setAdjustments] = useState<Adjustments>(PRESETS.default);
  const [appExe, setAppExe] = useState("explorer.exe");
  const [holding, setHolding] = useState(false);

  const shown = holding ? NEUTRAL : adjustments;
  const curves = useMemo(() => buildCurves(shown), [shown]);
  const tables = useMemo(() => curvesToTables(curves), [curves]);
  const saturation = vibranceToSaturation(shown.vibrance);
  const active = apps.find((app) => app.exe === appExe) ?? apps[0];
  const preset = presetMatching(adjustments);
  const profileName = t.demo.presets[preset];

  const setSlider = (key: keyof Adjustments, value: number) => {
    setAdjustments((current) => ({ ...current, [key]: value }));
  };

  const selectApp = (exe: string, presetId: PresetId) => {
    setAppExe(exe);
    setAdjustments(PRESETS[presetId]);
    setHolding(false);
  };

  return (
    <section id="demo" className="scroll-mt-28 py-16 md:py-24">
      <div className="mx-auto min-w-0 max-w-[1120px] px-5 md:px-6">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold tracking-[0.14em] text-[#0040dd] uppercase dark:text-[#0a84ff]">
            {t.demo.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-balance md:text-5xl">{t.demo.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-[#3a3a3c] dark:text-white/75">{t.demo.body}</p>
        </div>

        <div className={`${panel} relative mt-8 min-w-0 overflow-hidden p-3 md:p-5`}>
          <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true" focusable="false">
            <filter id={FILTER_ID} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feComponentTransfer>
                <feFuncR type="table" tableValues={tables.r} />
                <feFuncG type="table" tableValues={tables.g} />
                <feFuncB type="table" tableValues={tables.b} />
              </feComponentTransfer>
              <feColorMatrix type="saturate" values={String(saturation)} />
            </filter>
          </svg>

          <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
            <div className="min-w-0">
              <div className="min-w-0 max-w-full overflow-hidden rounded-[22px]" style={{ filter: `url(#${FILTER_ID})` }}>
                <PreviewScene appName={active.exe} profileName={profileName} label={t.demo.scene} />
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  className={quietButton}
                  aria-pressed={holding}
                  onPointerDown={() => setHolding(true)}
                  onPointerUp={() => setHolding(false)}
                  onPointerLeave={() => setHolding(false)}
                  onPointerCancel={() => setHolding(false)}
                  onBlur={() => setHolding(false)}
                  onKeyDown={(event) => {
                    if (event.repeat) return;
                    if (event.key === " " || event.key === "Enter") {
                      event.preventDefault();
                      setHolding(true);
                    }
                  }}
                  onKeyUp={(event) => {
                    if (event.key === " " || event.key === "Enter") setHolding(false);
                  }}
                >
                  {holding ? t.demo.holding : t.demo.hold}
                </button>
                <button
                  type="button"
                  className={quietButton}
                  onClick={() => {
                    setAdjustments(PRESETS[active.preset]);
                    setHolding(false);
                  }}
                >
                  {t.demo.reset}
                </button>
              </div>
            </div>

            <div className="min-w-0 space-y-5">
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.12em] text-[#3a3a3c] uppercase dark:text-white/55">
                  {t.demo.foreground}
                </p>
                <div className="grid min-w-0 grid-cols-2 gap-2" role="radiogroup" aria-label={t.demo.foreground}>
                  {apps.map((app) => {
                    const selected = app.exe === appExe;
                    return (
                      <button
                        key={app.exe}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => selectApp(app.exe, app.preset)}
                        className={`min-w-0 rounded-2xl px-3 py-2.5 text-left transition ${
                          selected
                            ? "bg-[#1d1d1f] text-white dark:bg-white dark:text-black"
                            : "bg-black/[0.04] text-[#1d1d1f] hover:bg-black/[0.07] dark:bg-white/[0.06] dark:text-white dark:hover:bg-white/10"
                        }`}
                      >
                        <span className="block text-sm font-medium">{t.demo.apps[app.label]}</span>
                        <span className={`block text-xs ${selected ? "opacity-70" : "text-[#3a3a3c] dark:text-white/55"}`}>
                          {app.exe}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3.5">
                <SliderField
                  label={t.demo.sliders.brightness}
                  valueLabel={formatDecimal(adjustments.brightness, lang, 2)}
                  {...LIMITS.brightness}
                  value={adjustments.brightness}
                  accent="#ffd60a"
                  onChange={(value) => setSlider("brightness", value)}
                />
                <SliderField
                  label={t.demo.sliders.contrast}
                  valueLabel={formatDecimal(adjustments.contrast, lang, 2)}
                  {...LIMITS.contrast}
                  value={adjustments.contrast}
                  accent="#8e8e93"
                  onChange={(value) => setSlider("contrast", value)}
                />
                <SliderField
                  label={t.demo.sliders.gamma}
                  valueLabel={formatDecimal(adjustments.gamma, lang, 2)}
                  {...LIMITS.gamma}
                  value={adjustments.gamma}
                  accent="#0a84ff"
                  onChange={(value) => setSlider("gamma", value)}
                />
                <SliderField
                  label={t.demo.sliders.temperature}
                  valueLabel={formatKelvin(adjustments.temperature, lang)}
                  {...LIMITS.temperature}
                  value={adjustments.temperature}
                  accent="#ff9f0a"
                  temperature
                  onChange={(value) => setSlider("temperature", value)}
                />
                <SliderField
                  label={t.demo.sliders.vibrance}
                  valueLabel={`${Math.round(adjustments.vibrance)}%`}
                  {...LIMITS.vibrance}
                  value={adjustments.vibrance}
                  accent="#bf5af2"
                  onChange={(value) => setSlider("vibrance", value)}
                />
              </div>

              <Curve curves={curves} label={t.demo.curve} />
            </div>
          </div>

          <p className="mt-4 px-1 text-sm leading-relaxed text-[#3a3a3c] dark:text-white/60">{t.demo.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}

function Curve({ curves, label }: { curves: [number[], number[], number[]]; label: string }) {
  const path = (channel: number[]) =>
    channel
      .map((value, index) => {
        const x = (index / (channel.length - 1)) * 100;
        const y = 100 - value * 100;
        return `${index === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
      })
      .join(" ");

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-xs text-[#3a3a3c] dark:text-white/55">
        <span className="font-semibold tracking-[0.12em] uppercase">{label}</span>
        <span className="flex gap-2 font-medium">
          <span className="text-[#ff453a]">R</span>
          <span className="text-[#30d158]">G</span>
          <span className="text-[#0a84ff]">B</span>
        </span>
      </div>
      <svg viewBox="0 0 100 100" className="h-24 w-full rounded-2xl bg-black/[0.04] dark:bg-white/[0.04]" aria-hidden="true">
        <path d="M0 100 L100 0" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <path d={path(curves[0])} fill="none" stroke="#ff453a" strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
        <path d={path(curves[1])} fill="none" stroke="#30d158" strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
        <path d={path(curves[2])} fill="none" stroke="#0a84ff" strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}
