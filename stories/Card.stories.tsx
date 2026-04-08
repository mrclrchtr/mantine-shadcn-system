import { Stack, Text } from "@mantine/core";
import type { Meta, StoryObj } from "@storybook/react";

import { Card } from "../src/wrappers/Card";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <Card style={{ maxWidth: 400 }}>
      <Text fw={600} size="lg">
        Card Title
      </Text>
      <Text size="sm" c="var(--app-muted-foreground)">
        This is a card with default bordered style using semantic tokens.
      </Text>
    </Card>
  ),
};

export const Borderless: Story = {
  render: () => (
    <Card bordered={false} style={{ maxWidth: 400 }}>
      <Text fw={600} size="lg">
        Borderless Card
      </Text>
      <Text size="sm" c="var(--app-muted-foreground)">
        Same card without a border.
      </Text>
    </Card>
  ),
};

export const Stacked: Story = {
  render: () => (
    <Stack gap="md" style={{ maxWidth: 400 }}>
      <Card>
        <Text fw={600}>First Card</Text>
        <Text size="sm" c="var(--app-muted-foreground)">
          Content here.
        </Text>
      </Card>
      <Card>
        <Text fw={600}>Second Card</Text>
        <Text size="sm" c="var(--app-muted-foreground)">
          More content.
        </Text>
      </Card>
    </Stack>
  ),
};
