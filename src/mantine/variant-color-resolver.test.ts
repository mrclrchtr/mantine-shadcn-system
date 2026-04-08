import { DEFAULT_THEME, type MantineTheme } from "@mantine/core";
import { describe, expect, it } from "vitest";

import { variantColorResolver } from "./variant-color-resolver";

const MOCK_THEME: MantineTheme = DEFAULT_THEME;

describe("variantColorResolver", () => {
  it("returns surface variant styles", () => {
    const result = variantColorResolver({
      color: undefined,
      theme: MOCK_THEME,
      variant: "surface",
    });
    expect(result.background).toBe("var(--app-secondary)");
    expect(result.hover).toBe("var(--app-accent)");
    expect(result.color).toBe("var(--app-secondary-foreground)");
    expect(result.border).toContain("var(--app-border)");
  });

  it("returns ghost variant styles", () => {
    const result = variantColorResolver({
      color: undefined,
      theme: MOCK_THEME,
      variant: "ghost",
    });
    expect(result.background).toBe("transparent");
    expect(result.hover).toBe("var(--app-accent)");
    expect(result.color).toBe("var(--app-accent-foreground)");
  });

  it("returns danger variant styles", () => {
    const result = variantColorResolver({
      color: undefined,
      theme: MOCK_THEME,
      variant: "danger",
    });
    expect(result.background).toBe("var(--app-destructive)");
    expect(result.color).toBe("var(--app-destructive-foreground)");
  });

  it("falls through to default resolver for standard variants", () => {
    const result = variantColorResolver({
      color: "blue",
      theme: MOCK_THEME,
      variant: "filled",
    });
    expect(result).toHaveProperty("background");
    expect(result).toHaveProperty("color");
  });
});
