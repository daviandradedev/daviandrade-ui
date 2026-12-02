import type { Meta, StoryObj } from "@storybook/react";
import { BrandIcon } from "../src";

const meta: Meta<typeof BrandIcon> = {
  title: "Brand/BrandIcon",
  component: BrandIcon,
  tags: ["autodocs"],
  argTypes: {
    size: { control: { type: "range", min: 12, max: 72, step: 4 } },
  },
};

export default meta;
type Story = StoryObj<typeof BrandIcon>;

export const FooterDefault16px: Story = {
  args: {
    size: 16,
  },
};

export const Medium24px: Story = {
  args: {
    size: 24,
  },
};

export const Large48px: Story = {
  args: {
    size: 48,
  },
};

export const BrandGreenHoverState: Story = {
  render: () => (
    <span style={{ color: "var(--da-brand-green)", display: "inline-flex" }}>
      <BrandIcon size={32} />
    </span>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
      <BrandIcon size={16} />
      <BrandIcon size={24} />
      <BrandIcon size={36} />
      <BrandIcon size={48} />
    </div>
  ),
};
