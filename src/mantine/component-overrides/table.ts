import type { MantineThemeComponent } from "@mantine/core";
import { Table } from "@mantine/core";

export const tableOverride: MantineThemeComponent = Table.extend({
  defaultProps: {
    striped: "odd",
    highlightOnHover: true,
    withTableBorder: true,
    withColumnBorders: false,
  },
  styles: () => ({
    table: {
      borderColor: "var(--app-border)",
    },
    thead: {
      backgroundColor: "var(--app-muted)",
    },
    th: {
      color: "var(--app-muted-foreground)",
      fontWeight: 500,
      borderColor: "var(--app-border)",
    },
    td: {
      borderColor: "var(--app-border)",
    },
    tr: {
      "&[data-striped]": {
        backgroundColor: "var(--app-muted)",
      },
      "&[data-hover]:hover": {
        backgroundColor: "var(--app-accent)",
      },
    },
  }),
});
