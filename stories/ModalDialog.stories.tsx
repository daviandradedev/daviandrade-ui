import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ModalDialog } from "../src";

const meta: Meta<typeof ModalDialog> = {
  title: "Patterns/ModalDialog",
  component: ModalDialog,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ModalDialog>;

function InteractiveModalDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div>
      <button type="button" className="da-accent-button" onClick={() => setOpen(true)}>
        Open dialog
      </button>
      <ModalDialog
        open={open}
        title="Leader panel"
        closeLabel="Close"
        scrollable
        onClose={() => setOpen(false)}
      >
        <p className="da-modal-body" style={{ marginTop: 0 }}>
          Opaque accessible dialog with mobile bottom-sheet alignment, Escape dismissal, and scroll
          containment.
        </p>
        <div className="da-modal-actions">
          <button type="button" className="da-accent-button" onClick={() => setOpen(false)}>
            Save changes
          </button>
          <button type="button" className="da-secondary-button" onClick={() => setOpen(false)}>
            Cancel
          </button>
        </div>
      </ModalDialog>
    </div>
  );
}

export const Interactive: Story = {
  render: () => <InteractiveModalDemo />,
};
