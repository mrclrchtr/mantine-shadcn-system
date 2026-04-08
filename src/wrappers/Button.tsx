import type { ButtonProps as MantineButtonProps } from "@mantine/core";
import { Button as MantineButton } from "@mantine/core";
import type { ComponentPropsWithoutRef } from "react";
import { forwardRef } from "react";

/** shadcn-inspired variant names mapped to Mantine variants. */
const VARIANT_MAP = {
  default: "filled",
  secondary: "surface",
  outline: "outline",
  ghost: "ghost",
  destructive: "danger",
  link: "transparent",
} as const;

/** shadcn-inspired size names mapped to Mantine sizes. */
const SIZE_MAP = {
  sm: "xs",
  md: "sm",
  lg: "md",
  icon: "xs",
} as const;

export type ButtonVariant = keyof typeof VARIANT_MAP;
export type ButtonSize = keyof typeof SIZE_MAP;

export interface ButtonProps
  extends Omit<MantineButtonProps, "variant" | "size">,
    Omit<
      ComponentPropsWithoutRef<"button">,
      keyof MantineButtonProps | "variant" | "size"
    > {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

/**
 * Thin Button wrapper that maps shadcn-style variant/size names
 * to Mantine's internal variants and sizes.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "default", size = "md", style, ...rest }, ref) => {
    const mantineVariant = VARIANT_MAP[variant];
    const mantineSize = SIZE_MAP[size];

    const iconStyle =
      size === "icon"
        ? { width: "2.25rem", height: "2.25rem", padding: 0, ...style }
        : style;

    return (
      <MantineButton
        ref={ref}
        variant={mantineVariant}
        size={mantineSize}
        style={iconStyle}
        {...rest}
      />
    );
  },
);

Button.displayName = "Button";
