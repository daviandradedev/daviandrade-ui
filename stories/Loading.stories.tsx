import type { Meta, StoryObj } from "@storybook/react";
import { LoadingSkeleton, LoadingSpinner, PageLoader, RouteSkeleton } from "../src";

const meta: Meta<typeof PageLoader> = {
  title: "Feedback/Loading",
  component: PageLoader,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  args: {
    language: "pt",
    fullscreen: false,
  },
};

export default meta;
type Story = StoryObj<typeof PageLoader>;

export const LoaderPortuguese: Story = {};

export const LoaderEnglish: Story = {
  args: {
    language: "en",
  },
};

export const LoaderDark: Story = {
  globals: { theme: "dark" },
};

export const SpinnerSizes: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
      <LoadingSpinner size="sm" label="Small loading" />
      <LoadingSpinner size="md" label="Medium loading" />
      <LoadingSpinner size="lg" label="Large loading" />
    </div>
  ),
};

export const SkeletonCard: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gap: "0.75rem",
        maxWidth: "24rem",
        padding: "1.25rem",
        borderRadius: "16px",
        border: "1px solid var(--da-border)",
        background: "var(--da-surface)",
      }}
    >
      <LoadingSkeleton width="35%" height="0.75rem" />
      <LoadingSkeleton width="80%" height="1.35rem" />
      <LoadingSkeleton width="100%" height="0.9rem" />
      <LoadingSkeleton width="68%" height="0.9rem" />
    </div>
  ),
};

export const FullRouteSkeleton: Story = {
  parameters: {
    layout: "fullscreen",
  },
  render: () => <RouteSkeleton language="pt" cards={3} />,
};
