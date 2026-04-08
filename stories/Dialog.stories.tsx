import { useDisclosure } from "@mantine/hooks";
import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "../src/wrappers/Button";
import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../src/wrappers/Dialog";

const meta: Meta = {
  title: "Components/Dialog",
};

export default meta;

type Story = StoryObj;

function DialogDemo() {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <>
      <Button onClick={open}>Open Dialog</Button>
      <DialogContent opened={opened} onClose={close}>
        <DialogHeader>
          <DialogTitle>Are you sure?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. This will permanently delete your
            account.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={close}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={close}>
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </>
  );
}

export const Default: Story = {
  render: () => <DialogDemo />,
};
