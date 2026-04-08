import { createContext, useContext } from "react";

import type { PresetName } from "../presets/types";

export interface ThemePresetContextValue {
  preset: PresetName;
}

export const ThemePresetContext = createContext<ThemePresetContextValue | null>(
  null,
);

/**
 * Read the current theme preset from the nearest AppThemeProvider.
 * Throws if used outside a provider.
 */
export function useThemePreset(): ThemePresetContextValue {
  const ctx = useContext(ThemePresetContext);
  if (!ctx) {
    throw new Error("useThemePreset must be used within an AppThemeProvider");
  }
  return ctx;
}
