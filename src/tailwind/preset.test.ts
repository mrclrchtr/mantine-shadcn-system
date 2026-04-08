import { describe, expect, it } from "vitest";

import { mantineShadcnPreset } from "./preset";

describe("mantineShadcnPreset", () => {
  it("has theme.extend.colors.app with all color tokens", () => {
    const colors = mantineShadcnPreset.theme.extend.colors.app;
    expect(colors.background).toBe("var(--app-background)");
    expect(colors.foreground).toBe("var(--app-foreground)");
    expect(colors.primary).toBe("var(--app-primary)");
    expect(colors.destructive).toBe("var(--app-destructive)");
    expect(colors.border).toBe("var(--app-border)");
    expect(colors.ring).toBe("var(--app-ring)");
  });

  it("has borderRadius, boxShadow, and fontFamily extensions", () => {
    const { borderRadius, boxShadow, fontFamily } =
      mantineShadcnPreset.theme.extend;
    expect(borderRadius.app).toBe("var(--app-radius)");
    expect(boxShadow["app-sm"]).toBe("var(--app-shadow-sm)");
    expect(fontFamily["app-sans"]).toBe("var(--app-font-sans)");
  });
});
