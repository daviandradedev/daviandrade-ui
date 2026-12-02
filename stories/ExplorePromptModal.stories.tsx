import type { Meta, StoryObj } from "@storybook/react";
import type { CSSProperties } from "react";
import { ExplorePromptModal } from "../src";

const meta: Meta<typeof ExplorePromptModal> = {
  title: "Patterns/ExplorePromptModal",
  component: ExplorePromptModal,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      story: {
        inline: false,
        iframeHeight: 420,
      },
    },
  },
  args: {
    open: true,
    language: "pt",
    onSignIn: () => {},
    onContinue: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof ExplorePromptModal>;

export const Portuguese: Story = {};

export const English: Story = {
  args: {
    language: "en",
  },
};

export const DarkMode: Story = {
  globals: { theme: "dark" },
};

export const VioletProductTheme: Story = {
  render: (args) => (
    <div
      style={
        {
          "--da-accent": "#7c3aed",
          "--da-accent-fg": "#ffffff",
          "--da-radius-card": "20px",
        } as CSSProperties
      }
    >
      <ExplorePromptModal {...args} />
    </div>
  ),
};
