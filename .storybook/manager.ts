import { addons } from "storybook/internal/manager-api";
import { create } from "storybook/internal/theming/create";

const theme = create({
  base: "light",
  brandTitle: "@daviandrade/ui",
  brandUrl: "https://daviandrade.dev",
  brandTarget: "_blank",
  colorPrimary: "#243c1d",
  colorSecondary: "#243c1d",
  appBg: "#f8f8f5",
  appContentBg: "#ffffff",
  appBorderColor: "#e5e4dc",
  textColor: "#141413",
  textMutedColor: "#5a5955",
  fontBase: 'Inter, "Segoe UI", system-ui, sans-serif',
  fontCode: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
});

addons.setConfig({
  theme,
});
