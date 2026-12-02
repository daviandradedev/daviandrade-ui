import type { Meta, StoryObj } from "@storybook/react";
import { StatusBanner } from "../src";

const meta: Meta<typeof StatusBanner> = {
  title: "Feedback/StatusBanner",
  component: StatusBanner,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  args: {
    tone: "info",
    title: "Sincronização ativa",
    description: "Suas alterações estão vinculadas à conta daviandrade.dev.",
  },
};

export default meta;
type Story = StoryObj<typeof StatusBanner>;

export const Info: Story = {};

export const Warning: Story = {
  args: {
    tone: "warning",
    title: "Dados temporários",
    description: "Ao atualizar a página sem login, o rascunho atual será descartado.",
  },
};

export const Success: Story = {
  args: {
    tone: "success",
    title: "Alterações salvas",
    description: "Todos os dados foram gravados com sucesso na sua conta.",
  },
};

export const ErrorTone: Story = {
  args: {
    tone: "error",
    title: "Falha ao conectar",
    description: "Não foi possível salvar agora. Tente novamente em instantes.",
    onDismiss: () => {},
  },
};

export const DarkMode: Story = {
  globals: { theme: "dark" },
  args: {
    tone: "warning",
    title: "Modo visitante",
    description: "Entre para manter suas alterações entre sessões.",
  },
};
