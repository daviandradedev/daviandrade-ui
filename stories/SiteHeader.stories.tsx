import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { HeaderButton, SiteHeader } from "../src";

const ptLinks = [
  { href: "#cv", label: "Currículo" },
  { href: "#projects", label: "Projetos" },
  { href: "#contributions", label: "Contribuições" },
  { href: "#contact", label: "Contato" },
];

const enLinks = [
  { href: "#cv", label: "Resume" },
  { href: "#projects", label: "Projects" },
  { href: "#contributions", label: "Contributions" },
  { href: "#contact", label: "Contact" },
];

const meta: Meta<typeof SiteHeader> = {
  title: "Shell/SiteHeader",
  component: SiteHeader,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    language: {
      control: "inline-radio",
      options: ["en", "pt"],
    },
    theme: {
      control: "inline-radio",
      options: ["light", "dark"],
    },
    appName: {
      control: "text",
    },
    brandUppercase: {
      control: "boolean",
    },
    onLanguageChange: { action: "language changed" },
    onThemeChange: { action: "theme changed" },
    onOpenCommand: { action: "command opened" },
    onAccountClick: { action: "account clicked" },
    onSignOut: { action: "signed out" },
  },
};

export default meta;
type Story = StoryObj<typeof SiteHeader>;

export const SignedOutPortuguese: Story = {
  args: {
    language: "pt",
    theme: "light",
    user: null,
    links: ptLinks,
  },
};

export const SignedOutEnglish: Story = {
  args: {
    language: "en",
    theme: "light",
    user: null,
    links: enLinks,
  },
};

export const DarkSignedOut: Story = {
  args: {
    language: "pt",
    theme: "dark",
    user: null,
    links: ptLinks,
  },
};

export const SignedIn: Story = {
  args: {
    language: "pt",
    theme: "light",
    user: {
      id: "owner",
      email: "daviandrade.dev@gmail.com",
      name: "Davi Andrade",
    },
    links: ptLinks,
  },
};

export const WithExtraActions: Story = {
  args: {
    language: "pt",
    theme: "light",
    user: {
      id: "owner",
      email: "daviandrade.dev@gmail.com",
      name: "Davi Andrade",
    },
    links: ptLinks,
    extraActions: (
      <>
        <HeaderButton variant="primary">Salvar</HeaderButton>
        <HeaderButton>Cancelar</HeaderButton>
      </>
    ),
  },
};

export const WithStatusMessage: Story = {
  args: {
    language: "pt",
    theme: "light",
    user: {
      id: "owner",
      email: "daviandrade.dev@gmail.com",
      name: "Davi Andrade",
    },
    links: ptLinks,
    statusMessage: "Alterações salvas no portfólio.",
  },
};

export const MinimalAppShell: Story = {
  args: {
    language: "pt",
    theme: "light",
    user: null,
    links: [],
    onOpenCommand: undefined,
  },
};

export const AppBrandedDesktop: Story = {
  args: {
    language: "pt",
    theme: "light",
    appName: "WORK SCHEDULE",
    user: null,
    links: [],
    onOpenCommand: undefined,
  },
  decorators: [
    (Story) => (
      <div style={{ "--da-accent": "#b91c1c" } as CSSProperties}>
        <Story />
      </div>
    ),
  ],
};

export const MobileViewport: Story = {
  args: {
    language: "pt",
    theme: "light",
    appName: "RITEFLOW",
    user: null,
    links: [
      { href: "#data", label: "Dados" },
      { href: "#report", label: "Relatório" },
      { href: "#daily", label: "Daily" },
      { href: "#retro", label: "Retrospectiva" },
      { href: "#loop", label: "Combinados" },
      { href: "#planning", label: "Planning" },
      { href: "#compare", label: "Fechamento" },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ "--da-accent": "#1d4ed8" } as CSSProperties}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
  },
};
