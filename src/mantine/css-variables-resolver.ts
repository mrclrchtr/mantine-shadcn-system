import type { CSSVariablesResolver } from "@mantine/core";

import type { SemanticTokens } from "../tokens/semantic-tokens";
import { TOKEN_CSS_VAR_MAP } from "../tokens/maps";

/**
 * Create a Mantine CSSVariablesResolver that maps all semantic tokens
 * to --app-* CSS variables in the light/dark buckets.
 *
 * Color scheme switching is pure CSS — Mantine swaps the active bucket
 * when [data-mantine-color-scheme] changes, so no React re-render is needed.
 */
export function createCssVariablesResolver(
  lightTokens: SemanticTokens,
  darkTokens: SemanticTokens,
): CSSVariablesResolver {
  return () => {
    const light: Record<string, string> = {};
    const dark: Record<string, string> = {};

    for (const key of Object.keys(TOKEN_CSS_VAR_MAP) as (keyof SemanticTokens)[]) {
      const cssVar = TOKEN_CSS_VAR_MAP[key];
      light[cssVar] = lightTokens[key];
      dark[cssVar] = darkTokens[key];
    }

    return {
      // Scheme-agnostic: point Mantine internals at our token vars
      variables: {
        "--mantine-color-body": "var(--app-background)",
        "--mantine-color-text": "var(--app-foreground)",
      },
      light,
      dark,
    };
  };
}
