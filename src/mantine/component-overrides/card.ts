import type { MantineThemeComponent } from "@mantine/core";
import { Card } from "@mantine/core";

export const cardOverride: MantineThemeComponent = Card.extend({
  defaultProps: {
    radius: "md",
    padding: "lg",
  },
  styles: () => ({
    root: {
      backgroundColor: "var(--app-card)",
      color: "var(--app-card-foreground)",
      border: "1px solid var(--app-border)",
    },
  }),
});
