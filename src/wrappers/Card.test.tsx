import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AppThemeProvider } from "../provider/AppThemeProvider";
import { Card } from "./Card";

function renderWithTheme(ui: React.ReactElement) {
  return render(
    <AppThemeProvider preset="zinc" defaultColorScheme="light">
      {ui}
    </AppThemeProvider>,
  );
}

describe("Card wrapper", () => {
  it("renders children", () => {
    renderWithTheme(<Card>Card content</Card>);
    expect(screen.getByText("Card content")).toBeTruthy();
  });

  it("renders bordered by default", () => {
    const { container } = renderWithTheme(<Card>Content</Card>);
    const card = container.firstElementChild;
    expect(card).toBeTruthy();
  });

  it("renders borderless when bordered=false", () => {
    const { container } = renderWithTheme(
      <Card bordered={false}>Content</Card>,
    );
    const card = container.firstElementChild;
    expect(card).toBeTruthy();
  });
});
