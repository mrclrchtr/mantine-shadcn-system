import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AppThemeProvider } from "../provider/AppThemeProvider";
import { Button } from "./Button";

function renderWithTheme(ui: React.ReactElement) {
  return render(
    <AppThemeProvider preset="zinc" defaultColorScheme="light">
      {ui}
    </AppThemeProvider>,
  );
}

describe("Button wrapper", () => {
  it("renders with default variant", () => {
    renderWithTheme(<Button>Click me</Button>);
    expect(screen.getByRole("button", { name: "Click me" })).toBeTruthy();
  });

  it("renders all variant names without errors", () => {
    const variants = [
      "default",
      "secondary",
      "outline",
      "ghost",
      "destructive",
      "link",
    ] as const;
    for (const variant of variants) {
      const { unmount } = renderWithTheme(
        <Button variant={variant}>{variant}</Button>,
      );
      expect(screen.getByRole("button", { name: variant })).toBeTruthy();
      unmount();
    }
  });

  it("renders all size names without errors", () => {
    const sizes = ["sm", "md", "lg", "icon"] as const;
    for (const size of sizes) {
      const { unmount } = renderWithTheme(<Button size={size}>{size}</Button>);
      expect(screen.getByRole("button", { name: size })).toBeTruthy();
      unmount();
    }
  });

  it("forwards disabled prop", () => {
    renderWithTheme(<Button disabled>Disabled</Button>);
    expect(screen.getByRole("button", { name: "Disabled" })).toHaveProperty(
      "disabled",
      true,
    );
  });
});
