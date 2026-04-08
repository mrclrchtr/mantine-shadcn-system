import type { MantineColorScheme, MantineProviderProps } from "@mantine/core";
import { MantineProvider } from "@mantine/core";
import type { ReactNode } from "react";
import { useMemo } from "react";
import { getTheme } from "../mantine/get-theme";
import type { PresetName } from "../presets/types";
import {
  ThemePresetContext,
  type ThemePresetContextValue,
} from "./use-theme-preset";

export interface AppThemeProviderProps {
  preset: PresetName;
  defaultColorScheme?: MantineColorScheme;
  children: ReactNode;
  /** Extra props forwarded to MantineProvider (e.g. forceColorScheme). */
  mantineProviderProps?: Omit<
    MantineProviderProps,
    "theme" | "cssVariablesResolver" | "defaultColorScheme" | "children"
  >;
}

/**
 * Root theme provider that wires up semantic tokens, CSS variables,
 * and Mantine theming for the chosen preset.
 *
 * Color scheme switching (light/dark/auto) is handled by Mantine's
 * CSS-based mechanism — no React re-render is needed for that axis.
 */
export function AppThemeProvider({
  preset,
  defaultColorScheme = "auto",
  children,
  mantineProviderProps,
}: AppThemeProviderProps) {
  const { theme, cssVariablesResolver } = useMemo(
    () => getTheme({ preset }),
    [preset],
  );

  const ctxValue = useMemo<ThemePresetContextValue>(
    () => ({ preset }),
    [preset],
  );

  return (
    <ThemePresetContext.Provider value={ctxValue}>
      <MantineProvider
        theme={theme}
        cssVariablesResolver={cssVariablesResolver}
        defaultColorScheme={defaultColorScheme}
        {...mantineProviderProps}
      >
        {children}
      </MantineProvider>
    </ThemePresetContext.Provider>
  );
}
