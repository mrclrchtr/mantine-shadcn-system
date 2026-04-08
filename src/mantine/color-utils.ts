import type { MantineColorsTuple } from "@mantine/core";

const SHADE_COUNT = 10;
const LIGHTEST_L = 0.95;
const DARKEST_L = 0.19;

/**
 * Parse an oklch() string into { l, c, h } components.
 * Handles formats: oklch(L C H), oklch(L C H / alpha%).
 */
function parseOklch(value: string): { l: number; c: number; h: number } {
  const match = /oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(value);
  if (!match?.[1] || !match[2] || !match[3]) {
    throw new Error(`Cannot parse oklch value: ${value}`);
  }
  return {
    l: Number.parseFloat(match[1]),
    c: Number.parseFloat(match[2]),
    h: Number.parseFloat(match[3]),
  };
}

/**
 * Generate a Mantine 10-shade color tuple from a single oklch value.
 * Holds chroma (C) and hue (H) constant while varying lightness (L)
 * linearly from lightest (index 0) to darkest (index 9).
 */
export function generateColorTuple(oklchValue: string): MantineColorsTuple {
  const { c, h } = parseOklch(oklchValue);
  const step = (LIGHTEST_L - DARKEST_L) / (SHADE_COUNT - 1);

  const shades = Array.from({ length: SHADE_COUNT }, (_, i) => {
    const l = LIGHTEST_L - step * i;
    return `oklch(${l.toFixed(3)} ${c.toFixed(3)} ${h.toFixed(3)})`;
  });

  return shades as unknown as MantineColorsTuple;
}
