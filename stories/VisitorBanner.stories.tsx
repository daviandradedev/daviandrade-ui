import type { Meta, StoryObj } from "@storybook/react";
import type { CSSProperties } from "react";
import { VisitorBanner } from "../src";

const meta: Meta<typeof VisitorBanner> = {
  title: "Patterns/VisitorBanner",
  component: VisitorBanner,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  args: {
    language: "pt",
    onDismiss: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof VisitorBanner>;

export const Portuguese: Story = {};

export const English: Story = {
  args: {
    language: "en",
  },
};

export const WithoutDismiss: Story = {
  args: {
    language: "pt",
    onDismiss: undefined,
  },
};

export const DarkMode: Story = {
  globals: { theme: "dark" },
};

export const ProductAccents: Story = {
  render: (args) => (
    <div style={{ display: "grid", gap: "0.75rem" }}>
      <div style={{ "--accent": "#b91c1c", "--accent-fg": "#ffffff" } as CSSProperties}>
        <VisitorBanner {...args} />
      </div>
      <div style={{ "--accent": "#0f766e", "--accent-fg": "#ffffff" } as CSSProperties}>
        <VisitorBanner {...args} />
      </div>
      <div style={{ "--accent": "#1d4ed8", "--accent-fg": "#ffffff" } as CSSProperties}>
        <VisitorBanner {...args} />
      </div>
      <div style={{ "--accent": "#6d5df6", "--accent-fg": "#ffffff" } as CSSProperties}>
        <VisitorBanner {...args} />
      </div>
    </div>
  ),
};
