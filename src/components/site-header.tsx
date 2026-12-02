import { Compass, ExternalLink, Menu, X } from "lucide-react";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "../lib/cn";
import {
  resolveShellLabels,
  type ShellLabels,
  type ShellLanguage,
  type ShellTheme,
} from "../lib/i18n";
import { AccountControls, type ShellUser } from "./account-controls";
import { BrandWordmark, type BrandVariant } from "./brand-wordmark";
import { CommandTrigger } from "./command-trigger";
import { PreferencesBar } from "./preferences-bar";
import { ProjectBrand } from "./project-brand";

export type ShellNavLink = {
  href: string;
  label: string;
  external?: boolean;
};

export type ShellLinkRenderer = (props: {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) => ReactNode;

export type SiteHeaderProps = {
  brandHref?: string;
  brandTitle?: string;
  appName?: string;
  appHref?: string;
  brandVariant?: BrandVariant;
  brandUppercase?: boolean;
  renderLink?: ShellLinkRenderer;
  links?: ShellNavLink[];
  mobileLinks?: ShellNavLink[];
  language: ShellLanguage;
  onLanguageChange: (next: ShellLanguage) => void;
  theme: ShellTheme;
  onThemeChange: (next: ShellTheme) => void;
  user?: ShellUser | null;
  showAccount?: boolean;
  loginHref?: string;
  accountHref?: string;
  onAccountClick?: () => void;
  onSignOut?: () => void;
  onOpenCommand?: () => void;
  commandShortcut?: string;
  extraActions?: ReactNode;
  statusMessage?: string | null;
  labels?: Partial<ShellLabels>;
  className?: string;
};

export function SiteHeader({
  brandHref = "https://daviandrade.dev",
  brandTitle = "daviandrade.dev",
  appName,
  appHref = "/",
  brandVariant = "dandrade",
  brandUppercase,
  renderLink,
  links = [],
  mobileLinks,
  language,
  onLanguageChange,
  theme,
  onThemeChange,
  user = null,
  showAccount = true,
  loginHref,
  accountHref,
  onAccountClick,
  onSignOut,
  onOpenCommand,
  commandShortcut,
  extraActions,
  statusMessage,
  labels,
  className,
}: SiteHeaderProps) {
  const copy = resolveShellLabels(language, labels);
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerLinks = mobileLinks ?? links;
  const useGlassGrid = drawerLinks.length > 4;
  const hasAppCenter = Boolean(appName);
  const brandName = appName ?? brandTitle;
  const uppercase = brandUppercase ?? brandName !== "daviandrade.dev";

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const wordmarkNode = (
    <BrandWordmark
      className="da-brand-wordmark-header"
      title={brandTitle}
      variant={brandVariant}
    />
  );

  const projectBrandNode = <ProjectBrand name={brandName} uppercase={uppercase} />;

  const renderDesktopAnchor = (item: ShellNavLink) => {
    if (item.external) {
      return (
        <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">
          {item.label}
          <span className="da-sr-only"> {copy.opensInNewTab}</span>
        </a>
      );
    }
    if (renderLink) {
      return <span key={item.href}>{renderLink({ href: item.href, children: item.label })}</span>;
    }
    return (
      <a key={item.href} href={item.href}>
        {item.label}
      </a>
    );
  };

  const renderGlassLink = (item: ShellNavLink, index: number) => {
    const style = { "--lg-i": index + 1 } as CSSProperties;
    const inner = (
      <>
        <span className="da-glass-icon" aria-hidden="true">
          {item.external ? <ExternalLink size={15} /> : <Compass size={15} />}
        </span>
        <span className="da-glass-label">{item.label}</span>
      </>
    );

    if (item.external) {
      return (
        <a
          key={item.href}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="da-glass-pill"
          style={style}
          onClick={() => setMenuOpen(false)}
        >
          {inner}
          <span className="da-sr-only"> {copy.opensInNewTab}</span>
        </a>
      );
    }
    if (renderLink) {
      return (
        <div key={item.href} style={style}>
          {renderLink({
            href: item.href,
            className: "da-glass-pill",
            children: inner,
            onClick: () => setMenuOpen(false),
          })}
        </div>
      );
    }
    return (
      <a
        key={item.href}
        href={item.href}
        className="da-glass-pill"
        style={style}
        onClick={() => setMenuOpen(false)}
      >
        {inner}
      </a>
    );
  };

  return (
    <>
      <header className={cn("da-site-header", className)}>
        <div className="da-site-header-inner">
          {renderLink ? (
            <>
              {renderLink({
                href: brandHref,
                className: "da-brand-lockup da-header-wordmark",
                children: wordmarkNode,
              })}
              {renderLink({
                href: hasAppCenter ? appHref : brandHref,
                className: cn(
                  "da-brand-lockup da-header-project-brand",
                  hasAppCenter ? "is-desktop-centered" : "is-mobile-only",
                ),
                children: projectBrandNode,
              })}
            </>
          ) : (
            <>
              <a className="da-brand-lockup da-header-wordmark" href={brandHref}>
                {wordmarkNode}
              </a>
              <a
                className={cn(
                  "da-brand-lockup da-header-project-brand",
                  hasAppCenter ? "is-desktop-centered" : "is-mobile-only",
                )}
                href={hasAppCenter ? appHref : brandHref}
              >
                {projectBrandNode}
              </a>
            </>
          )}

          {links.length > 0 ? (
            <nav className="da-site-nav" aria-label={copy.primaryNavigation}>
              {links.map((item) => renderDesktopAnchor(item))}
            </nav>
          ) : null}

          <div className="da-site-header-tools">
            {onOpenCommand ? (
              <CommandTrigger
                onClick={onOpenCommand}
                language={language}
                shortcut={commandShortcut}
                labels={labels}
              />
            ) : null}

            <div className="da-site-header-desktop-controls">
              <PreferencesBar
                language={language}
                onLanguageChange={onLanguageChange}
                theme={theme}
                onThemeChange={onThemeChange}
                labels={labels}
              />
              {extraActions}
              {showAccount ? (
                <AccountControls
                  user={user}
                  language={language}
                  loginHref={loginHref}
                  accountHref={accountHref}
                  onAccountClick={onAccountClick}
                  onSignOut={onSignOut}
                  labels={labels}
                />
              ) : null}
            </div>

            <button
              type="button"
              className="da-mobile-menu-trigger"
              aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {statusMessage ? (
          <p className="da-header-status" role="status" aria-live="polite">
            {statusMessage}
          </p>
        ) : null}
      </header>

      {menuOpen ? (
        <div
          className="da-glass-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={brandName}
        >
          <button
            type="button"
            className="da-glass-backdrop"
            aria-label={copy.closeMenu}
            tabIndex={-1}
            onClick={() => setMenuOpen(false)}
          />
          <button
            type="button"
            className="da-glass-close"
            aria-label={copy.closeMenu}
            onClick={() => setMenuOpen(false)}
          >
            <X size={18} aria-hidden="true" />
          </button>

          <div className={cn("da-glass-stack", useGlassGrid && "is-grid")}>
            <div
              className="da-glass-toggles-row"
              style={{ "--lg-i": 0 } as CSSProperties}
            >
              <PreferencesBar
                language={language}
                onLanguageChange={onLanguageChange}
                theme={theme}
                onThemeChange={onThemeChange}
                labels={labels}
              />
            </div>

            {drawerLinks.length > 0 ? (
              <nav
                className={cn("da-glass-nav", useGlassGrid && "is-grid")}
                aria-label={copy.primaryNavigation}
              >
                {drawerLinks.map((item, idx) => renderGlassLink(item, idx))}
              </nav>
            ) : null}

            {extraActions || showAccount ? (
              <div
                className="da-glass-account-row"
                style={{ "--lg-i": drawerLinks.length + 1 } as CSSProperties}
              >
                {extraActions}
                {showAccount ? (
                  <AccountControls
                    user={user}
                    language={language}
                    loginHref={loginHref}
                    accountHref={accountHref}
                    onAccountClick={onAccountClick}
                    onSignOut={onSignOut}
                    labels={labels}
                  />
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
