import type { CSSProperties } from "react";

type SliderStyle = CSSProperties & { "--p": string; "--accent": string };

export function SliderField({
  label,
  valueLabel,
  min,
  max,
  step,
  value,
  accent,
  temperature = false,
  onChange,
}: {
  label: string;
  valueLabel: string;
  min: number;
  max: number;
  step: number;
  value: number;
  accent: string;
  temperature?: boolean;
  onChange: (value: number) => void;
}) {
  const percent = ((value - min) / (max - min)) * 100;
  const style: SliderStyle = { "--p": `${percent}%`, "--accent": accent };

  return (
    <label className="block min-w-0">
      <span className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
        <span className="min-w-0 font-medium text-[#1d1d1f] dark:text-white">{label}</span>
        <span className="shrink-0 tabular-nums text-[#3a3a3c] dark:text-white/65">{valueLabel}</span>
      </span>
      <input
        className={temperature ? "slider slider-temp max-w-full min-w-0" : "slider max-w-full min-w-0"}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={valueLabel}
        style={style}
        onChange={(event) => {
          const next = Number(event.target.value);
          if (Number.isFinite(next)) onChange(next);
        }}
      />
    </label>
  );
}
