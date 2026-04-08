// Types

export { generateColorTuple } from "./mantine/color-utils";
// Mantine theme generation
export { createCssVariablesResolver } from "./mantine/css-variables-resolver";
export type { GetThemeOptions, ThemeResult } from "./mantine/get-theme";
export { getTheme } from "./mantine/get-theme";
// Variant resolver
export { variantColorResolver } from "./mantine/variant-color-resolver";
export { PRESETS, stone, zinc } from "./presets";
// Presets
export type { PresetDefinition, PresetName } from "./presets/types";
export type { AppThemeProviderProps } from "./provider/AppThemeProvider";
// Provider
export { AppThemeProvider } from "./provider/AppThemeProvider";
export type { ThemePresetContextValue } from "./provider/use-theme-preset";
export { useThemePreset } from "./provider/use-theme-preset";
export { TOKEN_CSS_VAR_MAP } from "./tokens/maps";
export type { SemanticTokens } from "./tokens/semantic-tokens";
export type { ButtonProps, ButtonSize, ButtonVariant } from "./wrappers/Button";
// Wrappers
export { Button } from "./wrappers/Button";
export type { CardProps } from "./wrappers/Card";
export { Card } from "./wrappers/Card";
export type {
  DialogContentProps,
  DialogDescriptionProps,
  DialogFooterProps,
  DialogHeaderProps,
  DialogTitleProps,
} from "./wrappers/Dialog";
export {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./wrappers/Dialog";

// Declaration merging side-effect
import "./types/mantine.d";
