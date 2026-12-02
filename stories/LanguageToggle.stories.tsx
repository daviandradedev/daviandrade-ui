import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { LanguageToggle, type ShellLanguage } from "../src";

function InteractiveLanguageToggle({ initial }: { initial: ShellLanguage }) {
  const [language, setLanguage] = useState<ShellLanguage>(initial);
  return <LanguageToggle language={language} onLanguageChange={setLanguage} />;
}

const meta: Meta<typeof LanguageToggle> = {
  title: "Controls/LanguageToggle",
  component: LanguageToggle,
  tags: ["autodocs"],
  argTypes: {
    language: {
      control: "inline-radio",
      options: ["en", "pt"],
    },
    onLanguageChange: { action: "language changed" },
  },
};

export default meta;
type Story = StoryObj<typeof LanguageToggle>;

export const EnglishSelected: Story = {
  args: {
    language: "en",
  },
};

export const PortugueseSelected: Story = {
  args: {
    language: "pt",
  },
};

export const Interactive: Story = {
  render: () => <InteractiveLanguageToggle initial="pt" />,
};
