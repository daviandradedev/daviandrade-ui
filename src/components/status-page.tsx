"use client";

import {
  AlertTriangle,
  Compass,
  Home,
  Lock,
  LogIn,
  RefreshCw,
  WifiOff,
  Wrench,
} from "lucide-react";
import { useId, type ReactNode } from "react";
import type { ShellLanguage } from "../lib/i18n";
import { DEFAULT_SYSTEM_PAGES_COPY } from "../lib/system-copy";
import type { ShellLinkRenderer } from "./site-header";

export type StatusPageProps = {
  code?: string;
  icon?: ReactNode;
  title: string;
  description: string;
  digest?: string;
  digestLabel?: string;
  primaryAction?: ReactNode;
  secondaryAction?: ReactNode;
  fullscreen?: boolean;
  className?: string;
};

export function StatusPage({
  code,
  icon,
  title,
  description,
  digest,
  digestLabel = "Reference",
  primaryAction,
  secondaryAction,
  fullscreen = false,
  className,
}: StatusPageProps) {
  const titleId = useId();

  return (
    <div
      className={[
        "da-status-page",
        fullscreen ? "da-status-page-full" : "",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <section className="da-status-card" aria-labelledby={titleId}>
        {icon ? (
          <div className="da-status-card-icon" aria-hidden="true">
            {icon}
          </div>
        ) : null}
        {code ? <p className="da-status-card-code">{code}</p> : null}
        <h1 id={titleId} className="da-status-card-title">
          {title}
        </h1>
        <p className="da-status-card-desc">{description}</p>
        {digest ? (
          <p className="da-status-card-digest">
            <span>{digestLabel}:</span> <code>{digest}</code>
          </p>
        ) : null}
        {primaryAction || secondaryAction ? (
          <div className="da-status-card-actions">
            {primaryAction}
            {secondaryAction}
          </div>
        ) : null}
      </section>
    </div>
  );
}

function renderActionLink(
  href: string,
  className: string,
  children: ReactNode,
  renderLink?: ShellLinkRenderer,
) {
  if (renderLink) {
    return renderLink({ href, className, children });
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

export type NotFoundPageProps = {
  language?: ShellLanguage;
  title?: string;
  description?: string;
  homeHref?: string;
  homeLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  renderLink?: ShellLinkRenderer;
  fullscreen?: boolean;
  className?: string;
};

export function NotFoundPage({
  language = "pt",
  title,
  description,
  homeHref = "/",
  homeLabel,
  secondaryHref,
  secondaryLabel,
  renderLink,
  fullscreen = false,
  className,
}: NotFoundPageProps) {
  const copy = DEFAULT_SYSTEM_PAGES_COPY[language];

  return (
    <StatusPage
      code={copy.notFound.code}
      icon={<Compass size={26} />}
      title={title ?? copy.notFound.title}
      description={description ?? copy.notFound.description}
      fullscreen={fullscreen}
      className={className}
      primaryAction={renderActionLink(
        homeHref,
        "da-accent-button",
        <>
          <Home size={15} aria-hidden="true" />
          <span>{homeLabel ?? copy.backHome}</span>
        </>,
        renderLink,
      )}
      secondaryAction={
        secondaryHref && secondaryLabel
          ? renderActionLink(secondaryHref, "da-secondary-button", secondaryLabel, renderLink)
          : undefined
      }
    />
  );
}

export type ErrorPageProps = {
  language?: ShellLanguage;
  code?: string;
  title?: string;
  description?: string;
  digest?: string;
  onRetry?: () => void;
  retryLabel?: string;
  homeHref?: string;
  homeLabel?: string;
  renderLink?: ShellLinkRenderer;
  fullscreen?: boolean;
  className?: string;
};

export function ErrorPage({
  language = "pt",
  code,
  title,
  description,
  digest,
  onRetry,
  retryLabel,
  homeHref = "/",
  homeLabel,
  renderLink,
  fullscreen = false,
  className,
}: ErrorPageProps) {
  const copy = DEFAULT_SYSTEM_PAGES_COPY[language];

  return (
    <StatusPage
      code={code ?? copy.error.code}
      icon={<AlertTriangle size={26} />}
      title={title ?? copy.error.title}
      description={description ?? copy.error.description}
      digest={digest}
      digestLabel={copy.error.digestLabel}
      fullscreen={fullscreen}
      className={className}
      primaryAction={
        onRetry ? (
          <button type="button" className="da-accent-button" onClick={onRetry}>
            <RefreshCw size={15} aria-hidden="true" />
            <span>{retryLabel ?? copy.tryAgain}</span>
          </button>
        ) : (
          renderActionLink(
            homeHref,
            "da-accent-button",
            <>
              <Home size={15} aria-hidden="true" />
              <span>{homeLabel ?? copy.backHome}</span>
            </>,
            renderLink,
          )
        )
      }
      secondaryAction={
        onRetry
          ? renderActionLink(
              homeHref,
              "da-secondary-button",
              <>
                <Home size={15} aria-hidden="true" />
                <span>{homeLabel ?? copy.backHome}</span>
              </>,
              renderLink,
            )
          : undefined
      }
    />
  );
}

export type ForbiddenPageProps = {
  language?: ShellLanguage;
  title?: string;
  description?: string;
  onSignIn?: () => void;
  signInHref?: string;
  signInLabel?: string;
  homeHref?: string;
  homeLabel?: string;
  renderLink?: ShellLinkRenderer;
  fullscreen?: boolean;
  className?: string;
};

export function ForbiddenPage({
  language = "pt",
  title,
  description,
  onSignIn,
  signInHref,
  signInLabel,
  homeHref = "/",
  homeLabel,
  renderLink,
  fullscreen = false,
  className,
}: ForbiddenPageProps) {
  const copy = DEFAULT_SYSTEM_PAGES_COPY[language];
  const signInContent = (
    <>
      <LogIn size={15} aria-hidden="true" />
      <span>{signInLabel ?? copy.signIn}</span>
    </>
  );

  const primaryAction = onSignIn ? (
    <button type="button" className="da-accent-button" onClick={onSignIn}>
      {signInContent}
    </button>
  ) : signInHref ? (
    renderActionLink(signInHref, "da-accent-button", signInContent, renderLink)
  ) : (
    renderActionLink(
      homeHref,
      "da-accent-button",
      <>
        <Home size={15} aria-hidden="true" />
        <span>{homeLabel ?? copy.backHome}</span>
      </>,
      renderLink,
    )
  );

  return (
    <StatusPage
      code={copy.forbidden.code}
      icon={<Lock size={26} />}
      title={title ?? copy.forbidden.title}
      description={description ?? copy.forbidden.description}
      fullscreen={fullscreen}
      className={className}
      primaryAction={primaryAction}
      secondaryAction={
        onSignIn || signInHref
          ? renderActionLink(
              homeHref,
              "da-secondary-button",
              <>
                <Home size={15} aria-hidden="true" />
                <span>{homeLabel ?? copy.backHome}</span>
              </>,
              renderLink,
            )
          : undefined
      }
    />
  );
}

export type OfflinePageProps = {
  language?: ShellLanguage;
  title?: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
  fullscreen?: boolean;
  className?: string;
};

export function OfflinePage({
  language = "pt",
  title,
  description,
  onRetry,
  retryLabel,
  fullscreen = false,
  className,
}: OfflinePageProps) {
  const copy = DEFAULT_SYSTEM_PAGES_COPY[language];

  return (
    <StatusPage
      code={copy.offline.code}
      icon={<WifiOff size={26} />}
      title={title ?? copy.offline.title}
      description={description ?? copy.offline.description}
      fullscreen={fullscreen}
      className={className}
      primaryAction={
        onRetry ? (
          <button type="button" className="da-accent-button" onClick={onRetry}>
            <RefreshCw size={15} aria-hidden="true" />
            <span>{retryLabel ?? copy.tryAgain}</span>
          </button>
        ) : undefined
      }
    />
  );
}

export type MaintenancePageProps = {
  language?: ShellLanguage;
  title?: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
  contactHref?: string;
  contactLabel?: string;
  fullscreen?: boolean;
  className?: string;
};

export function MaintenancePage({
  language = "pt",
  title,
  description,
  onRetry,
  retryLabel,
  contactHref,
  contactLabel,
  fullscreen = false,
  className,
}: MaintenancePageProps) {
  const copy = DEFAULT_SYSTEM_PAGES_COPY[language];

  return (
    <StatusPage
      code={copy.maintenance.code}
      icon={<Wrench size={26} />}
      title={title ?? copy.maintenance.title}
      description={description ?? copy.maintenance.description}
      fullscreen={fullscreen}
      className={className}
      primaryAction={
        onRetry ? (
          <button type="button" className="da-accent-button" onClick={onRetry}>
            <RefreshCw size={15} aria-hidden="true" />
            <span>{retryLabel ?? copy.tryAgain}</span>
          </button>
        ) : undefined
      }
      secondaryAction={
        contactHref ? (
          <a href={contactHref} className="da-secondary-button">
            {contactLabel ?? copy.contact}
          </a>
        ) : undefined
      }
    />
  );
}
