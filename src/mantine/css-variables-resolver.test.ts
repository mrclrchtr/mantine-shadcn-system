import { describe, expect, it } from "vitest";

import { zinc } from "../presets/zinc";
import { TOKEN_CSS_VAR_MAP } from "../tokens/maps";
import { createCssVariablesResolver } from "./css-variables-resolver";

const TOKEN_COUNT = 24;

describe("createCssVariablesResolver", () => {
  const resolver = createCssVariablesResolver(zinc.light, zinc.dark);
  // The resolver ignores the theme argument for our purposes; pass empty object
  const result = resolver({} as Parameters<typeof resolver>[0]);

  it("returns variables, light, and dark buckets", () => {
    expect(result).toHaveProperty("variables");
    expect(result).toHaveProperty("light");
    expect(result).toHaveProperty("dark");
  });

  it(`light bucket has ${TOKEN_COUNT} --app-* entries`, () => {
    const appVars = Object.keys(result.light).filter((k) =>
      k.startsWith("--app-"),
    );
    expect(appVars).toHaveLength(TOKEN_COUNT);
  });

  it(`dark bucket has ${TOKEN_COUNT} --app-* entries`, () => {
    const appVars = Object.keys(result.dark).filter((k) =>
      k.startsWith("--app-"),
    );
    expect(appVars).toHaveLength(TOKEN_COUNT);
  });

  it("light and dark background values differ", () => {
    const bgVar = TOKEN_CSS_VAR_MAP.background;
    expect(result.light[bgVar]).not.toBe(result.dark[bgVar]);
  });

  it("variables bucket overrides Mantine body/text vars", () => {
    expect(result.variables["--mantine-color-body"]).toBe(
      "var(--app-background)",
    );
    expect(result.variables["--mantine-color-text"]).toBe(
      "var(--app-foreground)",
    );
  });
});
