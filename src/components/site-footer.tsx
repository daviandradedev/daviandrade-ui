import { Mail } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../lib/cn";
import { resolveShellLabels, type ShellLabels, type ShellLanguage } from "../lib/i18n";
import { BrandIcon } from "./brand-icon";

function LinkedInIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export type FooterLinkKind = "home" | "linkedin" | "github" | "mail" | "custom";

export type FooterLink = {
  id: string;
  href: string;
  label: string;
  kind?: FooterLinkKind;
  external?: boolean;
  icon?: ReactNode;
};

export type SiteFooterProps = {
  language?: ShellLanguage;
  copyright?: string;
  links?: FooterLink[];
  labels?: Partial<ShellLabels>;
  className?: string;
};

export const DEFAULT_FOOTER_LINKS: readonly FooterLink[] = [
  {
    id: "home",
    href: "https://daviandrade.dev",
    label: "daviandrade.dev",
    kind: "home",
    external: false,
  },
  {
    id: "linkedin",
    href: "https://linkedin.com/in/daviandradedev",
    label: "LinkedIn",
    kind: "linkedin",
    external: true,
  },
  {
    id: "github",
    href: "https://github.com/daviandradedev",
    label: "GitHub",
    kind: "github",
    external: true,
  },
  {
    id: "mail",
    href: "mailto:daviandrade.dev@gmail.com",
    label: "E-mail",
    kind: "mail",
    external: false,
  },
];

function renderDefaultIcon(kind: FooterLinkKind) {
  switch (kind) {
    case "home":
      return <BrandIcon size={16} />;
    case "linkedin":
      return <LinkedInIcon />;
    case "github":
      return <GitHubIcon />;
    case "mail":
      return <Mail size={16} aria-hidden="true" />;
    default:
      return null;
  }
}

export function SiteFooter({
  language = "en",
  copyright,
  links = [...DEFAULT_FOOTER_LINKS],
  labels,
  className,
}: SiteFooterProps) {
  const copy = resolveShellLabels(language, labels);

  return (
    <footer className={cn("da-site-footer", className)}>
      <div className="da-site-footer-inner">
        <div className="da-site-footer-grid">
          <p className="da-site-footer-copy">{copyright ?? copy.footerCopy}</p>
          <nav className="da-site-footer-links" aria-label={copy.footerLinks}>
            {links.map((item) => {
              const kind = item.kind ?? "custom";
              const opensNewTab = Boolean(item.external);
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`da-site-footer-${kind}`}
                  title={item.label}
                  {...(opensNewTab
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {item.icon ?? renderDefaultIcon(kind)}
                  <span className="da-sr-only">
                    {opensNewTab ? `${item.label}. ${copy.opensInNewTab}` : item.label}
                  </span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </footer>
  );
}
