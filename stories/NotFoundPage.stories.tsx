import type { Meta, StoryObj } from "@storybook/react";
import type { CSSProperties } from "react";
import { NotFoundPage } from "../src";

const meta: Meta<typeof NotFoundPage> = {
  title: "Pages/NotFoundPage",
  component: NotFoundPage,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  args: {
    language: "pt",
    homeHref: "/",
    secondaryHref: "https://daviandrade.dev/contact",
    secondaryLabel: "Contato",
  },
};

export default meta;
type Story = StoryObj<typeof NotFoundPage>;

export const Portuguese: Story = {};

export const English: Story = {
  args: {
    language: "en",
    secondaryLabel: "Contact",
  },
};

export const DarkMode: Story = {
  globals: { theme: "dark" },
};

export const ProductThemeOverride: Story = {
  render: (args) => (
    <div
      style={
        {
          "--da-accent": "#7c3aed",
          "--da-accent-fg": "#ffffff",
        } as CSSProperties
      }
    >
      <NotFoundPage {...args} />
    </div>
  ),
};
