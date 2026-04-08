import { Button, Modal, Stack, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta = {
  title: "Components/Modal",
};

export default meta;

type Story = StoryObj;

function ModalDemo() {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <>
      <Button onClick={open}>Open Modal</Button>
      <Modal opened={opened} onClose={close} title="Modal Title">
        <Stack gap="sm">
          <Text size="sm">
            This modal uses semantic tokens for background, text, and border
            colors.
          </Text>
          <Button onClick={close} variant="outline">
            Close
          </Button>
        </Stack>
      </Modal>
    </>
  );
}

export const Default: Story = {
  render: () => <ModalDemo />,
};
