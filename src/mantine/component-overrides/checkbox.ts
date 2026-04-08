import type { MantineThemeComponent } from "@mantine/core";
import { Checkbox } from "@mantine/core";

export const checkboxOverride: MantineThemeComponent = Checkbox.extend({
  defaultProps: {
    radius: "sm",
  },
  styles: () => ({
    input: {
      borderColor: "var(--app-input)",
      "&:checked": {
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
