import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { NEUTRAL, PRESETS, buildCurves, kelvinToMultipliers, vibranceToSaturation } from "../src/lib/color.ts";

describe("color curve", () => {
  it("keeps 6500 K near identity", () => {
    const [red, green, blue] = kelvinToMultipliers(6500);
    assert.ok(Math.abs(red - 1) < 0.02);
    assert.ok(Math.abs(green - 1) < 0.02);
    assert.ok(Math.abs(blue - 1) < 0.02);
  });

  it("keeps the default curve close to a straight ramp", () => {
    const [red] = buildCurves(NEUTRAL);
    red.forEach((value, index) => {
      const expected = index / (red.length - 1);
      assert.ok(Math.abs(value - expected) < 0.03, `index ${index}: ${value}`);
    });
  });

  it("brightens midtones when gamma rises", () => {
    const low = buildCurves({ ...NEUTRAL, gamma: 0.7 })[1][16];
    const high = buildCurves({ ...NEUTRAL, gamma: 1.6 })[1][16];
    assert.ok(high > low);
  });

  it("warms the blue channel at 3400 K", () => {
    const [red, , blue] = buildCurves({ ...NEUTRAL, temperature: 3400 });
    assert.ok(blue[24] < red[24]);
  });

  it("maps vibrance 0 to neutral saturation and 100 to double", () => {
    assert.equal(vibranceToSaturation(0), 1);
    assert.equal(vibranceToSaturation(100), 2);
    assert.equal(vibranceToSaturation(70), 1.7);
  });

  it("keeps the built-in presets inside the app ranges", () => {
    for (const preset of Object.values(PRESETS)) {
      assert.ok(preset.brightness >= 0.4 && preset.brightness <= 1.6);
      assert.ok(preset.contrast >= 0.4 && preset.contrast <= 1.8);
      assert.ok(preset.gamma >= 0.4 && preset.gamma <= 2.8);
      assert.ok(preset.temperature >= 1000 && preset.temperature <= 10000);
      assert.ok(preset.vibrance >= 0 && preset.vibrance <= 100);
    }
  });
});
