import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { PreferencesBar, type ShellLanguage, type ShellTheme } from "../src";

function InteractivePreferencesBar() {
  const [language, setLanguage] = useState<ShellLanguage>("pt");
  const [theme, setTheme] = useState<ShellTheme>("light");

  return (
    <PreferencesBar
      language={language}
      onLanguageChange={setLanguage}
      theme={theme}
      onThemeChange={(next) => {
        setTheme(next);
        document.documentElement.classList.toggle("dark", next === "dark");
      }}
    />
  );
}

const meta: Meta<typeof PreferencesBar> = {
  title: "Shell/PreferencesBar",
  component: PreferencesBar,
  tags: ["autodocs"],
  argTypes: {
    language: {
      control: "inline-radio",
      options: ["en", "pt"],
    },
    theme: {
      control: "inline-radio",
      options: ["light", "dark"],
    },
    onLanguageChange: { action: "language changed" },
    onThemeChange: { action: "theme changed" },
  },
};

export default meta;
type Story = StoryObj<typeof PreferencesBar>;

export const EnglishLight: Story = {
  args: {
    language: "en",
    theme: "light",
  },
};

export const PortugueseLight: Story = {
  args: {
    language: "pt",
    theme: "light",
  },
};

export const EnglishDark: Story = {
  args: {
    language: "en",
    theme: "dark",
  },
};

export const PortugueseDark: Story = {
  args: {
    language: "pt",
    theme: "dark",
  },
};

export const Interactive: Story = {
  render: () => <InteractivePreferencesBar />,
};
