export type Adjustments = {
  brightness: number;
  contrast: number;
  gamma: number;
  temperature: number;
  vibrance: number;
};

export type PresetId = "default" | "gaming" | "night" | "cinema";

export const NEUTRAL: Adjustments = {
  brightness: 1,
  contrast: 1,
  gamma: 1,
  temperature: 6500,
  vibrance: 0,
};

export const PRESETS: Record<PresetId, Adjustments> = {
  default: NEUTRAL,
  gaming: { brightness: 1, contrast: 1.12, gamma: 1.05, temperature: 6500, vibrance: 70 },
  night: { brightness: 0.86, contrast: 1, gamma: 1, temperature: 4200, vibrance: 8 },
  cinema: { brightness: 1, contrast: 1.08, gamma: 1, temperature: 5600, vibrance: 42 },
};

export const LIMITS = {
  brightness: { min: 0.4, max: 1.6, step: 0.01 },
  contrast: { min: 0.4, max: 1.8, step: 0.01 },
  gamma: { min: 0.4, max: 2.8, step: 0.01 },
  temperature: { min: 1000, max: 10000, step: 50 },
  vibrance: { min: 0, max: 100, step: 1 },
} as const;

const WINDOWS_GAMMA_MAX_DEVIATION = 32768;
const TABLE_STEPS = 32;

function clamp255(value: number): number {
  return Math.min(255, Math.max(0, value));
}

/** Tanner Helland black-body approximation, matching ChromaShift's color_temp.rs. */
export function kelvinToRgb(kelvin: number): [number, number, number] {
  const temp = Math.min(40000, Math.max(1000, kelvin)) / 100;
  const red =
    temp <= 66 ? 255 : clamp255(329.698727446 * (temp - 60) ** -0.1332047592);
  const green =
    temp <= 66
      ? clamp255(99.4708025861 * Math.log(temp) - 161.1195681661)
      : clamp255(288.1221695283 * (temp - 60) ** -0.0755148492);
  const blue =
    temp >= 66
      ? 255
      : temp <= 19
        ? 0
        : clamp255(138.5177312231 * Math.log(temp - 10) - 305.0447927307);
  return [red, green, blue];
}

export function kelvinToMultipliers(kelvin: number): [number, number, number] {
  const [red, green, blue] = kelvinToRgb(kelvin);
  const [baseRed, baseGreen, baseBlue] = kelvinToRgb(6500);
  const clampMultiplier = (value: number) => Math.min(1.35, Math.max(0, value));
  return [
    clampMultiplier(red / baseRed),
    clampMultiplier(green / baseGreen),
    clampMultiplier(blue / baseBlue),
  ];
}

function applyCurve(
  sample: number,
  brightness: number,
  contrast: number,
  gamma: number,
  tint: number,
): number {
  let y = (sample - 0.5) * contrast + 0.5;
  y *= brightness;
  y = Math.min(1, Math.max(0, y));
  y = y ** (1 / Math.max(0.05, gamma));
  y *= tint;
  return Math.min(1, Math.max(0, y));
}

function clampWindowsSample(step: number, steps: number, value: number): number {
  const rampIndex = Math.round((step / steps) * 255);
  const identity = rampIndex * 257;
  const raw = Math.round(value * 65535);
  const min = Math.max(0, identity - WINDOWS_GAMMA_MAX_DEVIATION);
  const max = Math.min(65535, identity + WINDOWS_GAMMA_MAX_DEVIATION);
  return Math.min(max, Math.max(min, raw)) / 65535;
}

export function vibranceToSaturation(vibrance: number): number {
  return 1 + Math.min(100, Math.max(0, vibrance)) / 100;
}

export type ChannelCurves = [number[], number[], number[]];

/** 33-point RGB curves, including the Windows gamma-ramp window and monotonic clamp. */
export function buildCurves(adjustments: Adjustments): ChannelCurves {
  const tints = kelvinToMultipliers(adjustments.temperature);
  const curves = tints.map((tint) => {
    const values: number[] = [];
    for (let step = 0; step <= TABLE_STEPS; step += 1) {
      const curved = applyCurve(
        step / TABLE_STEPS,
        adjustments.brightness,
        adjustments.contrast,
        adjustments.gamma,
        tint,
      );
      values.push(clampWindowsSample(step, TABLE_STEPS, curved));
    }
    for (let index = 1; index < values.length; index += 1) {
      if (values[index] < values[index - 1]) values[index] = values[index - 1];
    }
    return values;
  });
  return [curves[0], curves[1], curves[2]];
}

export function curvesToTables(curves: ChannelCurves): { r: string; g: string; b: string } {
  const join = (channel: number[]) => channel.map((value) => value.toFixed(4)).join(" ");
  return { r: join(curves[0]), g: join(curves[1]), b: join(curves[2]) };
}

export function presetMatching(adjustments: Adjustments): PresetId | "custom" {
  const ids = Object.keys(PRESETS) as PresetId[];
  for (const id of ids) {
    const preset = PRESETS[id];
    const same = (Object.keys(preset) as (keyof Adjustments)[]).every(
      (key) => Math.abs(preset[key] - adjustments[key]) < 0.001,
    );
    if (same) return id;
  }
  return "custom";
}
