import type { Meta, StoryObj } from "@storybook/react";
import { AccountControls } from "../src";

const meta: Meta<typeof AccountControls> = {
  title: "Shell/AccountControls",
  component: AccountControls,
  tags: ["autodocs"],
  argTypes: {
    language: {
      control: "inline-radio",
      options: ["en", "pt"],
    },
    onAccountClick: { action: "account clicked" },
    onSignOut: { action: "signed out" },
  },
};

export default meta;
type Story = StoryObj<typeof AccountControls>;

export const SignedOutPortuguese: Story = {
  args: {
    user: null,
    language: "pt",
  },
};

export const SignedOutEnglish: Story = {
  args: {
    user: null,
    language: "en",
  },
};

export const SignedInWithName: Story = {
  args: {
    language: "pt",
    user: {
      id: "owner",
      email: "daviandrade.dev@gmail.com",
      name: "Davi Andrade",
    },
    onAccountClick: () => {},
    onSignOut: () => {},
  },
};

export const SignedInEnglish: Story = {
  args: {
    language: "en",
    user: {
      id: "owner",
      email: "daviandrade.dev@gmail.com",
      name: "Davi Andrade",
    },
    onAccountClick: () => {},
    onSignOut: () => {},
  },
};

export const SignedInEmailFallback: Story = {
  args: {
    language: "pt",
    user: {
      id: "guest",
      email: "visitor@daviandrade.dev",
      name: "",
    },
    onAccountClick: () => {},
    onSignOut: () => {},
  },
};

export const SignedInLinkOnly: Story = {
  args: {
    language: "pt",
    user: {
      id: "owner",
      email: "daviandrade.dev@gmail.com",
      name: "Davi Andrade",
    },
    accountHref: "https://auth.daviandrade.dev/",
  },
};
