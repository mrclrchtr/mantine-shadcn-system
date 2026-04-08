import { Tabs, Text } from "@mantine/core";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = {
  title: "Components/Tabs",
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="account">
      <Tabs.List>
        <Tabs.Tab value="account">Account</Tabs.Tab>
        <Tabs.Tab value="password">Password</Tabs.Tab>
        <Tabs.Tab value="notifications">Notifications</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="account" pt="md">
        <Text size="sm">Account settings panel</Text>
      </Tabs.Panel>
      <Tabs.Panel value="password" pt="md">
        <Text size="sm">Password settings panel</Text>
      </Tabs.Panel>
      <Tabs.Panel value="notifications" pt="md">
        <Text size="sm">Notification preferences panel</Text>
      </Tabs.Panel>
    </Tabs>
  ),
};
