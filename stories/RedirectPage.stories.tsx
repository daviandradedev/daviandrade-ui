import type { Meta, StoryObj } from "@storybook/react";
import type { CSSProperties } from "react";
import { RedirectPage } from "../src";

const meta: Meta<typeof RedirectPage> = {
  title: "Pages/RedirectPage",
  component: RedirectPage,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  args: {
    language: "pt",
    fullscreen: false,
  },
};

export default meta;
type Story = StoryObj<typeof RedirectPage>;

export const OpeningAppPortuguese: Story = {
  args: {
    destinationName: "Riteflow",
    fallbackHref: "https://riteflow.daviandrade.dev",
  },
};

export const ReturningEnglish: Story = {
  args: {
    language: "en",
    title: "Returning to your account...",
    subtitle: "Completing your single sign-on session.",
  },
};

export const DarkMode: Story = {
  globals: { theme: "dark" },
  args: {
    destinationName: "Seriesaholic",
    fallbackHref: "https://seriesaholic.daviandrade.dev",
  },
};

export const IndigoProductTheme: Story = {
  render: (args) => (
    <div
      style={
        {
          "--da-accent": "#4f46e5",
          "--da-accent-fg": "#ffffff",
        } as CSSProperties
      }
    >
      <RedirectPage {...args} destinationName="Riteflow" />
    </div>
  ),
};
