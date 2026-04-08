import type { MantineThemeComponent } from "@mantine/core";
import { Tabs } from "@mantine/core";

export const tabsOverride: MantineThemeComponent = Tabs.extend({
  defaultProps: {
    radius: "md",
  },
  styles: () => ({
    tab: {
      color: "var(--app-muted-foreground)",
      fontWeight: 500,
      "&[data-active]": {
        color: "var(--app-foreground)",
        borderColor: "var(--app-primary)",
      },
      "&:hover:not([data-active])": {
        backgroundColor: "var(--app-accent)",
        color: "var(--app-accent-foreground)",
      },
    },
    tabsList: {
      borderColor: "var(--app-border)",
    },
  }),
});
