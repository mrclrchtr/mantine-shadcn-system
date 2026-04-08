import "@mantine/core/styles.css";
import "../src/styles/globals.css";

import type { Preview } from "@storybook/react";

import type { PresetName } from "../src/presets/types";
import { AppThemeProvider } from "../src/provider/AppThemeProvider";

const PRESETS: PresetName[] = ["zinc", "stone"];
const COLOR_SCHEMES = ["light", "dark", "auto"];

const preview: Preview = {
  globalTypes: {
    preset: {
      description: "Theme preset",
      toolbar: {
        title: "Preset",
        items: PRESETS.map((p) => ({ value: p, title: p })),
        dynamicTitle: true,
      },
    },
    colorScheme: {
      description: "Color scheme",
      toolbar: {
        title: "Scheme",
        items: COLOR_SCHEMES.map((s) => ({ value: s, title: s })),
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    preset: "zinc",
    colorScheme: "light",
  },
  decorators: [
    (Story, context) => {
      const preset = (context.globals.preset ?? "zinc") as PresetName;
      const colorScheme = context.globals.colorScheme ?? "light";

      return (
        <AppThemeProvider
          preset={preset}
          defaultColorScheme={colorScheme}
          mantineProviderProps={{ forceColorScheme: colorScheme === "auto" ? undefined : colorScheme }}
        >
          <div style={{ padding: "1rem" }}>
            <Story />
          </div>
        </AppThemeProvider>
      );
    },
  ],
};

export default preview;
