import type { MantineThemeComponent } from "@mantine/core";
import { Button } from "@mantine/core";

export const buttonOverride: MantineThemeComponent = Button.extend({
  defaultProps: {
    radius: "md",
  },
  styles: () => ({
    root: {
      fontWeight: 500,
      transition: "background-color 150ms ease, border-color 150ms ease",
    },
  }),
});
