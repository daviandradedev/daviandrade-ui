import type { Meta, StoryObj } from "@storybook/react";
import { ForbiddenPage } from "../src";

const meta: Meta<typeof ForbiddenPage> = {
  title: "Pages/ForbiddenPage",
  component: ForbiddenPage,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  args: {
    language: "pt",
    onSignIn: () => {},
    homeHref: "/",
  },
};

export default meta;
type Story = StoryObj<typeof ForbiddenPage>;

export const Portuguese: Story = {};

export const English: Story = {
  args: {
    language: "en",
  },
};

export const DarkMode: Story = {
  globals: { theme: "dark" },
};
