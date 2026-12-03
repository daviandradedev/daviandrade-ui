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
        { name: "daviandrade.dev", accent: "#243c1d", fg: "#ffffff", uppercase: false },
        { name: "DAVIANDRADE AUTH", accent: "#243c1d", fg: "#ffffff", uppercase: true },
        { name: "SERIESAHOLIC", accent: "#0f766e", fg: "#ffffff", uppercase: true },
        { name: "WORK SCHEDULE", accent: "#b91c1c", fg: "#ffffff", uppercase: true },
        { name: "RITEFLOW", accent: "#1d4ed8", fg: "#ffffff", uppercase: true },
        { name: "CLEARSPLIT", accent: "#eab308", fg: "#141413", uppercase: true },
        { name: "ASEBILI", accent: "#6d5df6", fg: "#ffffff", uppercase: true },
      ].map((item) => (
        <div
          key={item.name}
          style={
            {
              "--da-accent": item.accent,
              "--da-accent-fg": item.fg,
            } as CSSProperties
          }
        >
          <ProjectBrand name={item.name} uppercase={item.uppercase} />
        </div>
      ))}
    </div>
  ),
};
