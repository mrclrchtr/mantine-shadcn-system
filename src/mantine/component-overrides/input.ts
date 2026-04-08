import type { MantineThemeComponent } from "@mantine/core";
import { PasswordInput, Textarea, TextInput } from "@mantine/core";

const inputStyles = () => ({
  input: {
    borderColor: "var(--app-input)",
    backgroundColor: "transparent",
    color: "var(--app-foreground)",
    "&::placeholder": {
      color: "var(--app-muted-foreground)",
    },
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
});

export const textInputOverride: MantineThemeComponent = TextInput.extend({
  defaultProps: { radius: "md" },
  styles: inputStyles,
});

export const passwordInputOverride: MantineThemeComponent =
  PasswordInput.extend({
    defaultProps: { radius: "md" },
    styles: inputStyles,
  });

export const textareaOverride: MantineThemeComponent = Textarea.extend({
  defaultProps: { radius: "md" },
  styles: inputStyles,
});
