import type { CSSVariablesResolver, MantineThemeOverride } from "@mantine/core";
import { createTheme } from "@mantine/core";
import { PRESETS } from "../presets";
import type { PresetName } from "../presets/types";
import { generateColorTuple } from "./color-utils";
import { getComponentOverrides } from "./component-overrides";
import { createCssVariablesResolver } from "./css-variables-resolver";
import { variantColorResolver } from "./variant-color-resolver";

export interface GetThemeOptions {
  preset: PresetName;
}

export interface ThemeResult {
  theme: MantineThemeOverride;
  cssVariablesResolver: CSSVariablesResolver;
}

/**
 * Generate a Mantine theme override and CSS variables resolver from a preset.
 *
 * The returned theme uses the light tokens for JS-side values (fontFamily,
 * radius, shadows, other.semanticTokens). The cssVariablesResolver handles
 * both light and dark tokens via Mantine's CSS-based color scheme switching.
 */
export function getTheme(options: GetThemeOptions): ThemeResult {
  const presetDef = PRESETS[options.preset];
  const { light: lightTokens, dark: darkTokens } = presetDef;

  const theme = createTheme({
    fontFamily: lightTokens.fontSans,

    defaultRadius: "md",
    radius: {
      xs: `calc(${lightTokens.radiusBase} * 0.5)`,
      sm: `calc(${lightTokens.radiusBase} * 0.75)`,
      md: lightTokens.radiusBase,
      lg: `calc(${lightTokens.radiusBase} * 1.5)`,
      xl: `calc(${lightTokens.radiusBase} * 2)`,
    },

    shadows: {
      xs: lightTokens.shadowXs,
      sm: lightTokens.shadowSm,
      md: lightTokens.shadowMd,
      lg: lightTokens.shadowMd,
      xl: lightTokens.shadowMd,
    },

    primaryColor: "app-primary",
    primaryShade: { light: 6, dark: 6 },

    colors: {
      "app-primary": generateColorTuple(lightTokens.primary),
      "app-destructive": generateColorTuple(lightTokens.destructive),
    },

    variantColorResolver,

    components: getComponentOverrides(),

    other: {
      semanticTokens: lightTokens,
      preset: options.preset,
    },
  });

  const cssVariablesResolver = createCssVariablesResolver(
    lightTokens,
    darkTokens,
  );

  return { theme, cssVariablesResolver };
}
