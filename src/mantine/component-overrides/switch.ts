import type { MantineThemeComponent } from "@mantine/core";
import { Switch } from "@mantine/core";

export const switchOverride: MantineThemeComponent = Switch.extend({
  styles: () => ({
    track: {
      borderColor: "var(--app-input)",
      backgroundColor: "var(--app-muted)",
      "&[data-checked]": {
        backgroundColor: "var(--app-primary)",
        borderColor: "var(--app-primary)",
      },
    },
    label: {
      color: "var(--app-foreground)",
    },
    description: {
      color: "var(--app-muted-foreground)",
    },
  }),
});
