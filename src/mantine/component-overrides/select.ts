import type { MantineThemeComponent } from "@mantine/core";
import { MultiSelect, Select } from "@mantine/core";

const selectStyles = () => ({
  input: {
    borderColor: "var(--app-input)",
    backgroundColor: "transparent",
    color: "var(--app-foreground)",
    "&:focus, &:focus-within": {
      borderColor: "var(--app-ring)",
    },
  },
  label: {
    color: "var(--app-foreground)",
    fontWeight: 500,
    marginBottom: 4,
  },
  description: {
    color: "var(--app-muted-foreground)",
  },
  error: {
    color: "var(--app-destructive)",
  },
  dropdown: {
    backgroundColor: "var(--app-popover)",
    borderColor: "var(--app-border)",
  },
  option: {
    color: "var(--app-popover-foreground)",
    "&[data-combobox-selected]": {
      backgroundColor: "var(--app-accent)",
      color: "var(--app-accent-foreground)",
    },
    "&[data-combobox-active]": {
      backgroundColor: "var(--app-accent)",
      color: "var(--app-accent-foreground)",
    },
  },
});

export const selectOverride: MantineThemeComponent = Select.extend({
  defaultProps: { radius: "md" },
  styles: selectStyles,
});

export const multiSelectOverride: MantineThemeComponent = MultiSelect.extend({
  defaultProps: { radius: "md" },
  styles: selectStyles,
});
