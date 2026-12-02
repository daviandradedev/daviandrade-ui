import type { Meta, StoryObj } from "@storybook/react";
import type { CSSProperties } from "react";
import { ErrorPage } from "../src";

const meta: Meta<typeof ErrorPage> = {
  title: "Pages/ErrorPage",
  component: ErrorPage,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  args: {
    language: "pt",
    onRetry: () => {},
    homeHref: "/",
  },
};

export default meta;
type Story = StoryObj<typeof ErrorPage>;

export const Portuguese: Story = {
  args: {
    digest: "ERR-9F42A1",
  },
};

export const English: Story = {
  args: {
    language: "en",
    digest: "ERR-9F42A1",
  },
};

export const DarkMode: Story = {
  globals: { theme: "dark" },
  args: {
    digest: "ERR-9F42A1",
  },
};

export const BlueProductTheme: Story = {
  render: (args) => (
    <div
      style={
        {
          "--da-accent": "#2563eb",
          "--da-accent-fg": "#ffffff",
        } as CSSProperties
      }
    >
      <ErrorPage {...args} />
    </div>
  ),
};
