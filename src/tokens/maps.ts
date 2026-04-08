import type { SemanticTokens } from "./semantic-tokens";

/**
 * Maps each camelCase token key to its corresponding --app-* CSS custom property name.
 * This is the single source of truth for variable naming.
 */
export const TOKEN_CSS_VAR_MAP: Record<keyof SemanticTokens, string> = {
  background: "--app-background",
  foreground: "--app-foreground",

  card: "--app-card",
  cardForeground: "--app-card-foreground",

  popover: "--app-popover",
  popoverForeground: "--app-popover-foreground",

  primary: "--app-primary",
  primaryForeground: "--app-primary-foreground",

  secondary: "--app-secondary",
  secondaryForeground: "--app-secondary-foreground",

  muted: "--app-muted",
  mutedForeground: "--app-muted-foreground",

  accent: "--app-accent",
  accentForeground: "--app-accent-foreground",

  destructive: "--app-destructive",
  destructiveForeground: "--app-destructive-foreground",

  border: "--app-border",
  input: "--app-input",
  ring: "--app-ring",

  radiusBase: "--app-radius",

  shadowXs: "--app-shadow-xs",
  shadowSm: "--app-shadow-sm",
  shadowMd: "--app-shadow-md",

  fontSans: "--app-font-sans",
};
