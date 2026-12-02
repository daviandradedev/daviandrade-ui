import { Moon, Sun } from "lucide-react";
import {
  resolveShellLabels,
  type ShellLabels,
  type ShellLanguage,
  type ShellTheme,
} from "../lib/i18n";
import { PreferenceSwitch } from "./preference-switch";

export type ThemeToggleProps = {
  theme: ShellTheme;
  onThemeChange: (next: ShellTheme) => void;
  language?: ShellLanguage;
  labels?: Partial<ShellLabels>;
  className?: string;
};

export function ThemeToggle({
  theme,
  onThemeChange,
  language = "en",
  labels,
  className,
}: ThemeToggleProps) {
  const copy = resolveShellLabels(language, labels);
  const isDark = theme === "dark";
  const themeName = isDark ? copy.dark : copy.light;

  return (
    <PreferenceSwitch
      activeOnRight={isDark}
      onClick={() => onThemeChange(isDark ? "light" : "dark")}
      aria-label={`${copy.theme}: ${themeName}`}
      title={`${copy.theme}: ${themeName}`}
      className={className}
    >
      <span className="da-preference-mark">
        <Sun
          size={16}
          strokeWidth={2}
          className={isDark ? "da-preference-icon-muted" : "da-preference-icon-sun"}
        />
      </span>
      <span className="da-preference-mark">
        <Moon
          size={16}
          strokeWidth={2}
          className={isDark ? "da-preference-icon-moon" : "da-preference-icon-muted"}
        />
      </span>
    </PreferenceSwitch>
  );
}
