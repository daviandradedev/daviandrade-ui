import type { Meta, StoryObj } from "@storybook/react";
import { Globe } from "lucide-react";
import { DEFAULT_FOOTER_LINKS, SiteFooter } from "../src";

const meta: Meta<typeof SiteFooter> = {
  title: "Shell/SiteFooter",
  component: SiteFooter,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    language: {
      control: "inline-radio",
      options: ["en", "pt"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof SiteFooter>;

export const Portuguese: Story = {
  args: {
    language: "pt",
    copyright: "© 2026 Davi Andrade. Portfólio e projetos.",
  },
};

export const English: Story = {
  args: {
    language: "en",
    copyright: "© 2026 Davi Andrade. Portfolio and projects.",
  },
};

export const DarkMode: Story = {
  args: {
    language: "pt",
    copyright: "© 2026 Davi Andrade. Portfólio e projetos.",
  },
  globals: {
    theme: "dark",
  },
};

export const CustomLinks: Story = {
  args: {
    language: "en",
    copyright: "© 2026 Davi Andrade. Show tracker.",
    links: [
      ...DEFAULT_FOOTER_LINKS,
      {
        id: "docs",
        href: "https://ui.daviandrade.dev",
        label: "Design System",
        kind: "custom",
        external: true,
        icon: <Globe size={16} aria-hidden="true" />,
      },
    ],
  },
};

export const MobileViewport: Story = {
  args: {
    language: "pt",
    copyright: "© 2026 Davi Andrade. Portfólio e projetos.",
  },
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
  },
};
