import type { Meta, StoryObj } from "@storybook/react";
import { MaintenancePage, OfflinePage } from "../src";

const meta: Meta<typeof OfflinePage> = {
  title: "Pages/OfflineAndMaintenance",
  component: OfflinePage,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  args: {
    language: "pt",
    onRetry: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof OfflinePage>;

export const OfflinePortuguese: Story = {};

export const OfflineEnglish: Story = {
  args: {
    language: "en",
  },
};

export const MaintenancePortuguese: Story = {
  render: () => (
    <MaintenancePage
      language="pt"
      onRetry={() => {}}
      contactHref="https://daviandrade.dev/contact?lang=pt"
    />
  ),
};

export const MaintenanceDark: Story = {
  globals: { theme: "dark" },
  render: () => (
    <MaintenancePage
      language="en"
      onRetry={() => {}}
      contactHref="https://daviandrade.dev/contact?lang=en"
    />
  ),
};
