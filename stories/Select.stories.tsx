import { MultiSelect, Select, Stack } from "@mantine/core";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = {
  title: "Components/Select",
};

export default meta;

type Story = StoryObj;

const OPTIONS = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "angular", label: "Angular" },
  { value: "svelte", label: "Svelte" },
];

export const Default: Story = {
  render: () => (
    <Stack gap="md" style={{ maxWidth: 400 }}>
      <Select label="Framework" placeholder="Pick one" data={OPTIONS} />
      <Select
        label="With error"
        placeholder="Pick one"
        data={OPTIONS}
        error="Required"
      />
      <Select label="Disabled" placeholder="Pick one" data={OPTIONS} disabled />
    </Stack>
  ),
};

export const Multi: Story = {
  render: () => (
    <Stack gap="md" style={{ maxWidth: 400 }}>
      <MultiSelect label="Frameworks" placeholder="Pick any" data={OPTIONS} />
    </Stack>
  ),
};
