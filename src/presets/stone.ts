import type { PresetDefinition } from "./types";

const FONT_SANS =
  "'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif";

/**
 * Stone preset — warm yellow-brown tones (hue ~49-58).
 * Values sourced from shadcn/ui's theme registry (oklch).
 */
export const stone: PresetDefinition = {
  name: "stone",
  label: "Stone",
  light: {
    background: "oklch(1 0 0)",
    foreground: "oklch(0.147 0.004 49.25)",

    card: "oklch(1 0 0)",
    cardForeground: "oklch(0.147 0.004 49.25)",

    popover: "oklch(1 0 0)",
    popoverForeground: "oklch(0.147 0.004 49.25)",

    primary: "oklch(0.216 0.006 56.043)",
    primaryForeground: "oklch(0.985 0.001 106.423)",

    secondary: "oklch(0.97 0.001 106.424)",
    secondaryForeground: "oklch(0.216 0.006 56.043)",

    muted: "oklch(0.97 0.001 106.424)",
    mutedForeground: "oklch(0.553 0.013 58.071)",

    accent: "oklch(0.97 0.001 106.424)",
    accentForeground: "oklch(0.216 0.006 56.043)",

    destructive: "oklch(0.577 0.245 27.325)",
    destructiveForeground: "oklch(0.985 0.001 106.423)",

    border: "oklch(0.923 0.003 48.717)",
    input: "oklch(0.923 0.003 48.717)",
    ring: "oklch(0.709 0.01 56.259)",

    radiusBase: "0.625rem",

    shadowXs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    shadowSm: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
    shadowMd:
      "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",

    fontSans: FONT_SANS,
  },
  dark: {
    background: "oklch(0.147 0.004 49.25)",
    foreground: "oklch(0.985 0.001 106.423)",

    card: "oklch(0.216 0.006 56.043)",
    cardForeground: "oklch(0.985 0.001 106.423)",

    popover: "oklch(0.216 0.006 56.043)",
    popoverForeground: "oklch(0.985 0.001 106.423)",

    primary: "oklch(0.923 0.003 48.717)",
    primaryForeground: "oklch(0.216 0.006 56.043)",

    secondary: "oklch(0.268 0.007 34.298)",
    secondaryForeground: "oklch(0.985 0.001 106.423)",

    muted: "oklch(0.268 0.007 34.298)",
    mutedForeground: "oklch(0.709 0.01 56.259)",

    accent: "oklch(0.268 0.007 34.298)",
    accentForeground: "oklch(0.985 0.001 106.423)",

    destructive: "oklch(0.704 0.191 22.216)",
    destructiveForeground: "oklch(0.985 0.001 106.423)",

    border: "oklch(1 0 0 / 10%)",
    input: "oklch(1 0 0 / 15%)",
    ring: "oklch(0.553 0.013 58.071)",

    radiusBase: "0.625rem",

    shadowXs: "0 1px 2px 0 rgb(0 0 0 / 0.15)",
    shadowSm: "0 1px 3px 0 rgb(0 0 0 / 0.25), 0 1px 2px -1px rgb(0 0 0 / 0.25)",
    shadowMd:
      "0 4px 6px -1px rgb(0 0 0 / 0.3), 0 2px 4px -2px rgb(0 0 0 / 0.3)",

    fontSans: FONT_SANS,
  },
};
