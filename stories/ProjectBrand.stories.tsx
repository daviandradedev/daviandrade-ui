import type { CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ProjectBrand } from "../src";

const meta: Meta<typeof ProjectBrand> = {
  title: "Brand/ProjectBrand",
  component: ProjectBrand,
  tags: ["autodocs"],
  args: {
    name: "WORK SCHEDULE",
    uppercase: true,
  },
};

export default meta;
type Story = StoryObj<typeof ProjectBrand>;

export const Default: Story = {};

export const EcosystemSet: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "1rem" }}>
      {[
        { name: "daviandrade.dev", accent: "#243c1d", uppercase: false },
        { name: "DAVIANDRADE AUTH", accent: "#243c1d", uppercase: true },
        { name: "SERIESAHOLIC", accent: "#0f766e", uppercase: true },
        { name: "WORK SCHEDULE", accent: "#b91c1c", uppercase: true },
        { name: "RITEFLOW", accent: "#1d4ed8", uppercase: true },
        { name: "ASEBILI", accent: "#6d5df6", uppercase: true },
      ].map((item) => (
        <div
          key={item.name}
          style={{ "--da-accent": item.accent } as CSSProperties}
        >
          <ProjectBrand name={item.name} uppercase={item.uppercase} />
        </div>
      ))}
    </div>
  ),
};
