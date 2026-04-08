import { PasswordInput, Stack, Textarea, TextInput } from "@mantine/core";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = {
  title: "Components/Input",
};

export default meta;

type Story = StoryObj;

export const TextInputVariants: Story = {
  render: () => (
    <Stack gap="md" style={{ maxWidth: 400 }}>
      <TextInput label="Default" placeholder="Enter text..." />
      <TextInput
        label="With description"
        description="Helper text below"
        placeholder="Enter text..."
      />
      <TextInput
        label="With error"
        error="This field is required"
        placeholder="Enter text..."
      />
      <TextInput label="Disabled" disabled placeholder="Cannot edit" />
    </Stack>
  ),
};

export const PasswordInputVariants: Story = {
  render: () => (
    <Stack gap="md" style={{ maxWidth: 400 }}>
      <PasswordInput label="Password" placeholder="Enter password..." />
      <PasswordInput
        label="With error"
        error="Password too short"
        placeholder="Enter password..."
      />
    </Stack>
  ),
};

export const TextareaVariants: Story = {
  render: () => (
    <Stack gap="md" style={{ maxWidth: 400 }}>
      <Textarea label="Message" placeholder="Type your message..." rows={4} />
      <Textarea label="Disabled" disabled placeholder="Cannot edit" rows={4} />
    </Stack>
  ),
};
