import type { Meta, StoryObj } from "@storybook/react";
import { HeaderButton } from "../src";

const meta: Meta<typeof HeaderButton> = {
  title: "Controls/HeaderButton",
  component: HeaderButton,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["default", "primary"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof HeaderButton>;

export const Default: Story = {
  args: {
    variant: "default",
    children: "Entrar",
  },
};

export const Primary: Story = {
  args: {
    variant: "primary",
    children: "Salvar",
  },
};

export const Disabled: Story = {
  args: {
    variant: "default",
    disabled: true,
    children: "Salvando",
  },
};

export const PrimaryDisabled: Story = {
  args: {
    variant: "primary",
    disabled: true,
    children: "Salvando",
  },
};

export const AsLink: Story = {
  args: {
    variant: "default",
    href: "https://auth.daviandrade.dev/",
    children: "Entrar",
  },
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
      <HeaderButton>Entrar</HeaderButton>
      <HeaderButton variant="primary">Salvar</HeaderButton>
      <HeaderButton disabled>Desabilitado</HeaderButton>
      <HeaderButton variant="primary" disabled>
        Salvando
      </HeaderButton>
      <HeaderButton href="https://auth.daviandrade.dev/">Link Auth</HeaderButton>
    </div>
  ),
};
