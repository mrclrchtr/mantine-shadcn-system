/**
 * Semantic design tokens — the contract between presets and the Mantine theme.
 * Each preset (zinc, stone, …) provides a light and dark instance of this interface.
 */
export interface SemanticTokens {
  // Surface colors
  background: string;
  foreground: string;

  card: string;
  cardForeground: string;

  popover: string;
  popoverForeground: string;

  // Primary action
  primary: string;
  primaryForeground: string;

  // Secondary action
  secondary: string;
  secondaryForeground: string;

  // Muted / disabled
  muted: string;
  mutedForeground: string;

  // Accent (hover highlights, subtle fills)
  accent: string;
  accentForeground: string;

  // Destructive
  destructive: string;
  destructiveForeground: string;

  // Structural
  border: string;
  input: string;
  ring: string;

  // Layout
  radiusBase: string;

  // Shadows
  shadowXs: string;
  shadowSm: string;
  shadowMd: string;

  // Typography
  fontSans: string;
}
