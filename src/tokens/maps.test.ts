import { describe, expect, it } from "vitest";
import { TOKEN_CSS_VAR_MAP } from "./maps";
import type { SemanticTokens } from "./semantic-tokens";

const TOKEN_COUNT = 24;

describe("TOKEN_CSS_VAR_MAP", () => {
  it(`has exactly ${TOKEN_COUNT} entries`, () => {
    expect(Object.keys(TOKEN_CSS_VAR_MAP)).toHaveLength(TOKEN_COUNT);
  });

  it("all values start with --app-", () => {
    for (const [key, value] of Object.entries(TOKEN_CSS_VAR_MAP)) {
      expect(value, `${key} should start with --app-`).toMatch(/^--app-/);
    }
  });

  it("keys match SemanticTokens interface", () => {
    const expectedKeys: (keyof SemanticTokens)[] = [
      "background",
      "foreground",
      "card",
      "cardForeground",
      "popover",
      "popoverForeground",
      "primary",
      "primaryForeground",
      "secondary",
      "secondaryForeground",
      "muted",
      "mutedForeground",
      "accent",
      "accentForeground",
      "destructive",
      "destructiveForeground",
      "border",
      "input",
      "ring",
      "radiusBase",
      "shadowXs",
      "shadowSm",
      "shadowMd",
      "fontSans",
    ];
    for (const key of expectedKeys) {
      expect(TOKEN_CSS_VAR_MAP).toHaveProperty(key);
    }
  });
});
