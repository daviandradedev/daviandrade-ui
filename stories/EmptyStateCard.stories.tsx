import type { Meta, StoryObj } from "@storybook/react";
import { Calendar, LogIn } from "lucide-react";
import { EmptyStateCard } from "../src";

const meta: Meta<typeof EmptyStateCard> = {
  title: "Patterns/EmptyStateCard",
  component: EmptyStateCard,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  args: {
    eyebrow: "Conta necessária",
    title: "Entre para salvar sua biblioteca",
    description:
      "Os dados salvos ficam vinculados à sua conta daviandrade.dev. Entre ou crie uma conta para manter suas informações entre sessões.",
    icon: <Calendar size={24} />,
    primaryAction: (
      <button type="button" className="da-accent-button">
        <LogIn size={15} aria-hidden="true" />
        <span>Entrar para salvar</span>
      </button>
    ),
    secondaryAction: (
      <button type="button" className="da-secondary-button">
        Explorar catálogo
      </button>
    ),
  },
};

export default meta;
type Story = StoryObj<typeof EmptyStateCard>;

export const Light: Story = {};

export const DarkMode: Story = {
  globals: { theme: "dark" },
};
