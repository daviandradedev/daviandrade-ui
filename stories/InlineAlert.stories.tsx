import type { Meta, StoryObj } from "@storybook/react";
import { InlineAlert } from "../src";

const meta: Meta<typeof InlineAlert> = {
  title: "Patterns/InlineAlert",
  component: InlineAlert,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof InlineAlert>;

export const AllTones: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "0.75rem", maxWidth: "28rem" }}>
      <InlineAlert tone="error" message="Enter a valid Pix key (CPF, CNPJ, email, or phone)." />
      <InlineAlert tone="warning" message="Demo mode active. Sign in to save permanently." />
      <InlineAlert tone="success" message="Payment confirmed and ledger updated." />
      <InlineAlert tone="info" message="Receipts keep sensitive keys masked automatically." />
    </div>
  ),
};
