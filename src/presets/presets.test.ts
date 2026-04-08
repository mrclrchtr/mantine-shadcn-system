import { describe, expect, it } from "vitest";

import type { SemanticTokens } from "../tokens/semantic-tokens";
import { PRESETS, stone, zinc } from "./index";

const TOKEN_KEYS = [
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
] as const satisfies readonly (keyof SemanticTokens)[];

const TOKEN_COUNT = 24;

describe("preset definitions", () => {
  for (const preset of [zinc, stone]) {
    describe(preset.name, () => {
      for (const scheme of ["light", "dark"] as const) {
        describe(scheme, () => {
          const tokens = preset[scheme];

          it(`has exactly ${TOKEN_COUNT} token keys`, () => {
            expect(Object.keys(tokens)).toHaveLength(TOKEN_COUNT);
          });

          it("has all required keys with non-empty string values", () => {
            for (const key of TOKEN_KEYS) {
              expect(
                tokens[key],
                `${key} should be a non-empty string`,
              ).toBeTruthy();
              expect(typeof tokens[key]).toBe("string");
            }
          });

          it("has oklch color values for color tokens", () => {
            expect(tokens.destructive).toContain("oklch");
            expect(tokens.primary).toContain("oklch");
            expect(tokens.background).toContain("oklch");
          });
        });
      }
    });
  }

  it("PRESETS record contains zinc and stone", () => {
    expect(Object.keys(PRESETS)).toEqual(["zinc", "stone"]);
    expect(PRESETS.zinc).toBe(zinc);
    expect(PRESETS.stone).toBe(stone);
  });

  it("zinc and stone have distinct foreground hues", () => {
    expect(zinc.light.foreground).not.toBe(stone.light.foreground);
  });
});
