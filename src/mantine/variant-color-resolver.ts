import {
  defaultVariantColorsResolver,
  type VariantColorsResolver,
} from "@mantine/core";

/**
 * Custom variant color resolver that adds shadcn-inspired variants
 * on top of Mantine's defaults.
 *
 * Custom variants:
 * - **surface**: secondary bg with border, for default/secondary buttons
 * - **ghost**: transparent bg, accent on hover, for subtle actions
 * - **danger**: destructive bg, for delete/remove actions
 */
export const variantColorResolver: VariantColorsResolver = (input) => {
  if (input.variant === "surface") {
    return {
      background: "var(--app-secondary)",
      hover: "var(--app-accent)",
      color: "var(--app-secondary-foreground)",
      border: "1px solid var(--app-border)",
    };
  }

  if (input.variant === "ghost") {
    return {
      background: "transparent",
      hover: "var(--app-accent)",
      color: "var(--app-accent-foreground)",
      border: "transparent",
    };
  }

  if (input.variant === "danger") {
    return {
      background: "var(--app-destructive)",
      hover: "var(--app-destructive)",
      color: "var(--app-destructive-foreground)",
      border: "transparent",
    };
  }

  return defaultVariantColorsResolver(input);
};
