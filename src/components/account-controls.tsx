import { LogOut } from "lucide-react";
import { cn } from "../lib/cn";
import { resolveShellLabels, type ShellLabels, type ShellLanguage } from "../lib/i18n";
import { HeaderButton } from "./header-button";

export const DEFAULT_AUTH_HUB_URL = "https://auth.daviandrade.dev/";

export type ShellUser = {
  id: string;
  email: string;
  name?: string | null;
  image?: string | null;
};

export type AccountControlsProps = {
  user?: ShellUser | null;
  language?: ShellLanguage;
  loginHref?: string;
  accountHref?: string;
  onAccountClick?: () => void;
  onSignOut?: () => void;
  labels?: Partial<ShellLabels>;
  className?: string;
};

export function AccountControls({
  user = null,
  language = "en",
  loginHref = DEFAULT_AUTH_HUB_URL,
  accountHref = "/api/auth/handoff",
  onAccountClick,
  onSignOut,
  labels,
  className,
}: AccountControlsProps) {
  const copy = resolveShellLabels(language, labels);

  if (!user) {
    return (
      <HeaderButton href={loginHref} className={className}>
        {copy.signIn}
      </HeaderButton>
    );
  }

  const label = user.name?.trim() || user.email;

  return (
    <div className={cn("da-header-account-menu", className)}>
      {onAccountClick ? (
        <HeaderButton
          className="da-header-account-link"
          onClick={onAccountClick}
        >
          {label}
          <span className="da-sr-only">. {copy.account}</span>
        </HeaderButton>
      ) : (
        <HeaderButton
          href={accountHref}
          className="da-header-account-link"
        >
          {label}
          <span className="da-sr-only">. {copy.account}</span>
        </HeaderButton>
      )}
      {onSignOut ? (
        <div className="da-header-account-dropdown">
          <button
            type="button"
            className="da-header-account-signout"
            onClick={onSignOut}
          >
            <LogOut size={14} aria-hidden="true" />
            <span>{copy.signOut}</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
