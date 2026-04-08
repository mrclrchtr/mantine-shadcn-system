import { Checkbox, Stack, Switch } from "@mantine/core";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = {
  title: "Components/Checkbox & Switch",
};

export default meta;

type Story = StoryObj;

export const Checkboxes: Story = {
  render: () => (
    <Stack gap="sm">
      <Checkbox label="Accept terms and conditions" />
      <Checkbox label="Checked" defaultChecked />
      <Checkbox label="Disabled" disabled />
      <Checkbox
        label="With description"
        description="Extra info below the label"
      />
    </Stack>
  ),
};

export const Switches: Story = {
  render: () => (
    <Stack gap="sm">
      <Switch label="Enable notifications" />
      <Switch label="Checked" defaultChecked />
      <Switch label="Disabled" disabled />
      <Switch label="With description" description="Toggle this setting" />
    </Stack>
  ),
};
