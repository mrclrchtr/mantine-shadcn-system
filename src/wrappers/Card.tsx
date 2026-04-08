import type { CardProps as MantineCardProps } from "@mantine/core";
import { Card as MantineCard } from "@mantine/core";
import { forwardRef } from "react";

export interface CardProps extends MantineCardProps {
  /** When false, removes the default border. Defaults to true. */
  bordered?: boolean;
}

/**
 * Thin Card wrapper that uses semantic token colors
 * and provides a `bordered` prop for toggling the border.
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ bordered = true, style, ...rest }, ref) => {
    const borderStyle = bordered ? style : { border: "none", ...style };

    return <MantineCard ref={ref} style={borderStyle} {...rest} />;
  },
);

Card.displayName = "Card";
