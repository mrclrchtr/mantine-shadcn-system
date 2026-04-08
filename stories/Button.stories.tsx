import { Group, Stack } from "@mantine/core";
import type { Meta, StoryObj } from "@storybook/react";
import type { ButtonSize, ButtonVariant } from "../src/wrappers/Button";
import { Button } from "../src/wrappers/Button";

const VARIANTS: ButtonVariant[] = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
];

const SIZES: ButtonSize[] = ["sm", "md", "lg"];

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
};

export default meta;

type Story = StoryObj<typeof Button>;

export const AllVariants: Story = {
  render: () => (
    <Stack gap="md">
      {VARIANTS.map((variant) => (
        <Group key={variant} gap="sm">
          <span
            style={{
              width: 100,
              fontSize: 13,
              color: "var(--app-muted-foreground)",
            }}
          >
            {variant}
          </span>
          {SIZES.map((size) => (
            <Button key={`${variant}-${size}`} variant={variant} size={size}>
              {variant} {size}
            </Button>
          ))}
          <Button variant={variant} size="md" disabled>
            disabled
          </Button>
        </Group>
      ))}
    </Stack>
  ),
};

export const Default: Story = {
  args: {
    children: "Button",
    variant: "default",
    size: "md",
  },
};

export const IconSize: Story = {
  render: () => (
    <Button variant="outline" size="icon">
      +
    </Button>
  ),
};
