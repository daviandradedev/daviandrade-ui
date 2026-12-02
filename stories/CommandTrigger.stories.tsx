import type { Meta, StoryObj } from "@storybook/react";
import { CommandTrigger } from "../src";

const meta: Meta<typeof CommandTrigger> = {
  title: "Controls/CommandTrigger",
  component: CommandTrigger,
  tags: ["autodocs"],
  argTypes: {
    language: {
      control: "inline-radio",
      options: ["en", "pt"],
    },
    onClick: { action: "command opened" },
  },
};

export default meta;
type Story = StoryObj<typeof CommandTrigger>;

export const EnglishDefault: Story = {
  args: {
    language: "en",
    shortcut: "⌘K",
  },
};

export const PortugueseDefault: Story = {
  args: {
    language: "pt",
    shortcut: "⌘K",
  },
};

export const WindowsShortcut: Story = {
  args: {
    language: "en",
    shortcut: "Ctrl K",
  },
};
