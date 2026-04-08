import { describe, expect, it } from "vitest";

import { generateColorTuple } from "./color-utils";

const SHADE_COUNT = 10;

describe("generateColorTuple", () => {
  it("returns an array of 10 shades", () => {
    const result = generateColorTuple("oklch(0.21 0.006 285.885)");
    expect(result).toHaveLength(SHADE_COUNT);
  });

  it("all shades are oklch strings", () => {
    const result = generateColorTuple("oklch(0.21 0.006 285.885)");
    for (const shade of result) {
      expect(shade).toMatch(/^oklch\(/);
    }
  });

  it("index 0 is lightest, index 9 is darkest", () => {
    const result = generateColorTuple("oklch(0.21 0.006 285.885)");
    const firstL = Number.parseFloat(result[0].replace("oklch(", ""));
    const lastL = Number.parseFloat(result[9].replace("oklch(", ""));
    expect(firstL).toBeGreaterThan(lastL);
  });

  it("preserves chroma and hue from input", () => {
    const result = generateColorTuple("oklch(0.577 0.245 27.325)");
    for (const shade of result) {
      expect(shade).toContain("0.245");
      expect(shade).toContain("27.325");
    }
  });

  it("throws on invalid input", () => {
    expect(() => generateColorTuple("rgb(255, 0, 0)")).toThrow();
  });
});
