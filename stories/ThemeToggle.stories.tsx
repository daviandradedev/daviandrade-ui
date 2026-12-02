import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { ThemeToggle, type ShellTheme } from "../src";

function InteractiveThemeToggle({ initial }: { initial: ShellTheme }) {
  const [theme, setTheme] = useState<ShellTheme>(initial);
  return (
    <ThemeToggle
      theme={theme}
      language="pt"
      onThemeChange={(next) => {
        setTheme(next);
        document.documentElement.classList.toggle("dark", next === "dark");
      }}
    />
  );
}

const meta: Meta<typeof ThemeToggle> = {
  title: "Controls/ThemeToggle",
  component: ThemeToggle,
  tags: ["autodocs"],
  argTypes: {
    theme: {
      control: "inline-radio",
      options: ["light", "dark"],
    },
    language: {
      control: "inline-radio",
      options: ["en", "pt"],
    },
    onThemeChange: { action: "theme changed" },
  },
};

export default meta;
type Story = StoryObj<typeof ThemeToggle>;

export const LightSelected: Story = {
  args: {
    theme: "light",
    language: "pt",
  },
};

export const DarkSelected: Story = {
  args: {
    theme: "dark",
    language: "pt",
  },
};

export const Interactive: Story = {
  render: () => <InteractiveThemeToggle initial="light" />,
};
