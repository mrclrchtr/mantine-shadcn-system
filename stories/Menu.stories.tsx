import { Button, Menu } from "@mantine/core";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = {
  title: "Components/Menu",
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Menu shadow="md" width={200}>
      <Menu.Target>
        <Button variant="outline">Open menu</Button>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>Application</Menu.Label>
        <Menu.Item>Settings</Menu.Item>
        <Menu.Item>Messages</Menu.Item>
        <Menu.Divider />
        <Menu.Label>Danger zone</Menu.Label>
        <Menu.Item color="red">Delete account</Menu.Item>
      </Menu.Dropdown>
    </Menu>
  ),
};
