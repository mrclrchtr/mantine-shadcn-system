import type { PresetDefinition } from "./types";

const FONT_SANS =
  "'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif";

/**
 * Zinc preset — cool blue-gray tones (hue ~286).
 * Values sourced from shadcn/ui's theme registry (oklch).
 */
export const zinc: PresetDefinition = {
  name: "zinc",
  label: "Zinc",
  light: {
    background: "oklch(1 0 0)",
    foreground: "oklch(0.141 0.005 285.823)",

    card: "oklch(1 0 0)",
    cardForeground: "oklch(0.141 0.005 285.823)",

    popover: "oklch(1 0 0)",
    popoverForeground: "oklch(0.141 0.005 285.823)",

    primary: "oklch(0.21 0.006 285.885)",
    primaryForeground: "oklch(0.985 0 0)",

    secondary: "oklch(0.967 0.001 286.375)",
    secondaryForeground: "oklch(0.21 0.006 285.885)",

    muted: "oklch(0.967 0.001 286.375)",
    mutedForeground: "oklch(0.552 0.016 285.938)",

    accent: "oklch(0.967 0.001 286.375)",
    accentForeground: "oklch(0.21 0.006 285.885)",

    destructive: "oklch(0.577 0.245 27.325)",
    destructiveForeground: "oklch(0.985 0 0)",

    border: "oklch(0.92 0.004 286.32)",
    input: "oklch(0.92 0.004 286.32)",
    ring: "oklch(0.705 0.015 286.067)",

    radiusBase: "0.625rem",

    shadowXs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    shadowSm: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
    shadowMd:
      "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",

    fontSans: FONT_SANS,
  },
  dark: {
    background: "oklch(0.141 0.005 285.823)",
    foreground: "oklch(0.985 0 0)",

    card: "oklch(0.21 0.006 285.885)",
    cardForeground: "oklch(0.985 0 0)",

    popover: "oklch(0.21 0.006 285.885)",
    popoverForeground: "oklch(0.985 0 0)",

    primary: "oklch(0.92 0.004 286.32)",
    primaryForeground: "oklch(0.21 0.006 285.885)",

    secondary: "oklch(0.274 0.006 286.033)",
    secondaryForeground: "oklch(0.985 0 0)",

    muted: "oklch(0.274 0.006 286.033)",
    mutedForeground: "oklch(0.705 0.015 286.067)",

    accent: "oklch(0.274 0.006 286.033)",
    accentForeground: "oklch(0.985 0 0)",

    destructive: "oklch(0.704 0.191 22.216)",
    destructiveForeground: "oklch(0.985 0 0)",

    border: "oklch(1 0 0 / 10%)",
    input: "oklch(1 0 0 / 15%)",
    ring: "oklch(0.552 0.016 285.938)",

    radiusBase: "0.625rem",

    shadowXs: "0 1px 2px 0 rgb(0 0 0 / 0.15)",
    shadowSm: "0 1px 3px 0 rgb(0 0 0 / 0.25), 0 1px 2px -1px rgb(0 0 0 / 0.25)",
    shadowMd:
      "0 4px 6px -1px rgb(0 0 0 / 0.3), 0 2px 4px -2px rgb(0 0 0 / 0.3)",

    fontSans: FONT_SANS,
  },
};
