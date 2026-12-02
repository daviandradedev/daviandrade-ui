import type { Preview } from "@storybook/react";
import { useEffect, type ReactNode } from "react";
import "../src/styles/shell.css";

function StoryThemeRoot({
  theme,
  children,
}: {
  theme: "light" | "dark";
  children: ReactNode;
}) {
  useEffect(() => {
    const isDark = theme === "dark";
    const bg = isDark ? "#0c0c0b" : "#f8f8f5";
    const ink = isDark ? "#f4f4f0" : "#141413";
    const root = document.documentElement;
    root.classList.toggle("dark", isDark);
    root.classList.toggle("light", !isDark);
    root.style.colorScheme = isDark ? "dark" : "light";
    root.style.backgroundColor = bg;
    document.body.style.backgroundColor = bg;
    document.body.style.color = ink;
    document.body.style.fontFamily = 'Inter, "Segoe UI", system-ui, sans-serif';
    document.body.style.margin = "0";
  }, [theme]);

  return <>{children}</>;
}

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Color theme",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "light",
  },
  decorators: [
    (Story, context) => {
      const argTheme =
        context.args && typeof context.args.theme === "string"
          ? context.args.theme
          : null;
      const resolvedTheme =
        context.globals.theme === "dark" || argTheme === "dark"
          ? "dark"
          : "light";
      return (
        <StoryThemeRoot theme={resolvedTheme}>
          <Story />
        </StoryThemeRoot>
      );
    },
  ],
  parameters: {
    backgrounds: { disable: true },
    layout: "centered",
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
