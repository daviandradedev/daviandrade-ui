import type { Meta, StoryObj } from "@storybook/react";
import { BrandWordmark } from "../src";

const meta: Meta<typeof BrandWordmark> = {
  title: "Brand/BrandWordmark",
  component: BrandWordmark,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["dandrade", "daviandrade", "compact"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof BrandWordmark>;

export const Dandrade: Story = {
  args: {
    variant: "dandrade",
    title: "daviandrade.dev",
  },
};

export const FullDaviandrade: Story = {
  args: {
    variant: "daviandrade",
    title: "daviandrade.dev",
  },
};

export const Compact: Story = {
  args: {
    variant: "compact",
    title: "d.dev",
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "1.5rem", justifyItems: "center" }}>
      <BrandWordmark variant="dandrade" title="daviandrade.dev" />
      <BrandWordmark variant="daviandrade" title="daviandrade.dev" />
      <BrandWordmark variant="compact" title="d.dev" />
    </div>
  ),
};
