import type { MantineThemeComponent } from "@mantine/core";
import { Modal } from "@mantine/core";

export const modalOverride: MantineThemeComponent = Modal.extend({
  defaultProps: {
    radius: "md",
    centered: true,
  },
  styles: () => ({
    content: {
      backgroundColor: "var(--app-popover)",
      color: "var(--app-popover-foreground)",
    },
    header: {
      backgroundColor: "var(--app-popover)",
      borderBottom: "1px solid var(--app-border)",
    },
    overlay: {
      opacity: 0.5,
    },
  }),
});
