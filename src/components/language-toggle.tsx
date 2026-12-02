import {
  resolveShellLabels,
  type ShellLabels,
  type ShellLanguage,
} from "../lib/i18n";
import { PreferenceSwitch } from "./preference-switch";

export type LanguageToggleProps = {
  language: ShellLanguage;
  onLanguageChange: (next: ShellLanguage) => void;
  labels?: Partial<ShellLabels>;
  className?: string;
};

const LANGUAGE_LABELS: Record<ShellLanguage, string> = {
  en: "🇺🇸",
  pt: "🇧🇷",
};

const LANGUAGE_ORDER = ["en", "pt"] as const satisfies readonly ShellLanguage[];

export function LanguageToggle({
  language,
  onLanguageChange,
  labels,
  className,
}: LanguageToggleProps) {
  const copy = resolveShellLabels(language, labels);
  const isPortuguese = language === "pt";
  const languageName = isPortuguese ? copy.portuguese : copy.english;

  return (
    <PreferenceSwitch
      activeOnRight={isPortuguese}
      onClick={() => onLanguageChange(isPortuguese ? "en" : "pt")}
      aria-label={`${copy.language}: ${languageName}`}
      title={`${copy.language}: ${languageName}`}
      className={className}
    >
      {LANGUAGE_ORDER.map((option) => (
        <span className="da-preference-mark" key={option}>
          {LANGUAGE_LABELS[option]}
        </span>
      ))}
    </PreferenceSwitch>
  );
}
