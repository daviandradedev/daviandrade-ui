import { Search } from "lucide-react";
import { cn } from "../lib/cn";
import {
  resolveShellLabels,
  type ShellLabels,
  type ShellLanguage,
} from "../lib/i18n";
import { useCommandShortcutLabel } from "../lib/shortcut";

export type CommandTriggerProps = {
  onClick: () => void;
  language?: ShellLanguage;
  shortcut?: string;
  label?: string;
  labels?: Partial<ShellLabels>;
  className?: string;
};

export function CommandTrigger({
  onClick,
  language = "en",
  shortcut,
  label,
  labels,
  className,
}: CommandTriggerProps) {
  const copy = resolveShellLabels(language, labels);
  const adaptiveShortcut = useCommandShortcutLabel();
  const resolvedLabel = label ?? copy.commandButton;
  const resolvedShortcut = shortcut ?? adaptiveShortcut;

  return (
    <button
      type="button"
      className={cn("da-command-trigger", className)}
      onClick={onClick}
      title={resolvedLabel}
      aria-keyshortcuts="Meta+K Control+K"
    >
      <Search size={15} aria-hidden="true" />
      <span className="da-sr-only">{resolvedLabel} </span>
      <kbd className="da-command-trigger-kbd">{resolvedShortcut}</kbd>
    </button>
  );
}
