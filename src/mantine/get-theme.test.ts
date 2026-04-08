import { describe, expect, it } from "vitest";

import { getTheme } from "./get-theme";

const TOKEN_COUNT = 24;

describe("getTheme", () => {
  it("returns theme and cssVariablesResolver", () => {
    const result = getTheme({ preset: "zinc" });
    expect(result).toHaveProperty("theme");
    expect(result).toHaveProperty("cssVariablesResolver");
    expect(typeof result.cssVariablesResolver).toBe("function");
  });

  it("sets fontFamily from preset", () => {
    const { theme } = getTheme({ preset: "zinc" });
    expect(theme.fontFamily).toContain("Inter");
  });

  it("sets radius.md to radiusBase", () => {
    const { theme } = getTheme({ preset: "zinc" });
    expect(theme.radius?.md).toBe("0.625rem");
  });

  it("sets primaryColor to app-primary", () => {
    const { theme } = getTheme({ preset: "zinc" });
    expect(theme.primaryColor).toBe("app-primary");
  });

  it("generates app-primary and app-destructive color tuples", () => {
    const { theme } = getTheme({ preset: "zinc" });
    expect(theme.colors?.["app-primary"]).toHaveLength(10);
    expect(theme.colors?.["app-destructive"]).toHaveLength(10);
  });

  it("stores semanticTokens in theme.other", () => {
    const { theme } = getTheme({ preset: "zinc" });
    expect(Object.keys(theme.other?.semanticTokens ?? {})).toHaveLength(
      TOKEN_COUNT,
    );
    expect(theme.other?.preset).toBe("zinc");
  });

  it("produces different tokens for zinc vs stone", () => {
    const zincResult = getTheme({ preset: "zinc" });
    const stoneResult = getTheme({ preset: "stone" });
    expect(zincResult.theme.other?.semanticTokens.foreground).not.toBe(
      stoneResult.theme.other?.semanticTokens.foreground,
    );
  });
});
