import type { MantineThemeComponent } from "@mantine/core";
import { Menu } from "@mantine/core";

export const menuOverride: MantineThemeComponent = Menu.extend({
  defaultProps: {
    radius: "md",
  },
  styles: () => ({
    dropdown: {
      backgroundColor: "var(--app-popover)",
      borderColor: "var(--app-border)",
    },
    item: {
      color: "var(--app-popover-foreground)",
      "&[data-hovered]": {
        backgroundColor: "var(--app-accent)",
        color: "var(--app-accent-foreground)",
      },
    },
    divider: {
      borderColor: "var(--app-border)",
    },
    label: {
      color: "var(--app-muted-foreground)",
    },
  }),
});
