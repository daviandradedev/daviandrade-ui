import { cn } from "../lib/cn";
import {
  resolveShellLabels,
  type ShellLabels,
  type ShellLanguage,
  type ShellTheme,
} from "../lib/i18n";
import { LanguageToggle } from "./language-toggle";
import { ThemeToggle } from "./theme-toggle";

export type PreferencesBarProps = {
  language: ShellLanguage;
  onLanguageChange: (next: ShellLanguage) => void;
  theme: ShellTheme;
  onThemeChange: (next: ShellTheme) => void;
  labels?: Partial<ShellLabels>;
  className?: string;
};

export function PreferencesBar({
  language,
  onLanguageChange,
  theme,
  onThemeChange,
  labels,
  className,
}: PreferencesBarProps) {
  const copy = resolveShellLabels(language, labels);

  return (
    <div
      className={cn("da-preferences-bar", className)}
      role="group"
      aria-label={copy.preferencesGroup}
    >
      <LanguageToggle
        language={language}
        onLanguageChange={onLanguageChange}
        labels={labels}
      />
      <ThemeToggle
        theme={theme}
        onThemeChange={onThemeChange}
        language={language}
        labels={labels}
      />
    </div>
  );
}
