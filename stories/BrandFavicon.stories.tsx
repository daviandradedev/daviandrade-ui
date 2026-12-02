import type { Meta, StoryObj } from "@storybook/react";
import { BrandFavicon } from "../src";

const meta: Meta<typeof BrandFavicon> = {
  title: "Brand/BrandFavicon",
  component: BrandFavicon,
  tags: ["autodocs"],
  args: {
    letter: "D",
    size: 48,
    title: "daviandrade.dev favicon",
  },
};

export default meta;
type Story = StoryObj<typeof BrandFavicon>;

export const Default: Story = {};

export const EcosystemSet: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap" }}>
      {[
        ["D", "#243c1d", "Portfolio"],
        ["A", "#243c1d", "Auth"],
        ["S", "#0f766e", "Seriesaholic"],
        ["W", "#b91c1c", "Work Schedule"],
        ["R", "#1d4ed8", "Riteflow"],
        ["A", "#6d5df6", "Asebili"],
      ].map(([letter, bg, label]) => (
        <div
          key={label}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem" }}
        >
          <BrandFavicon letter={letter} background={bg} size={48} title={label} />
          <span style={{ fontSize: "0.75rem", color: "var(--da-muted)" }}>{label}</span>
        </div>
      ))}
    </div>
  ),
};
