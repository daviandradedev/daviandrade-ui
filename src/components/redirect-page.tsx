"use client";

import { ArrowUpRight } from "lucide-react";
import type { ShellLanguage } from "../lib/i18n";
import { DEFAULT_SYSTEM_PAGES_COPY } from "../lib/system-copy";

export type RedirectPageProps = {
  language?: ShellLanguage;
  title?: string;
  subtitle?: string;
  destinationName?: string;
  fallbackHref?: string;
  fallbackLabel?: string;
  fullscreen?: boolean;
  className?: string;
};

export function RedirectPage({
  language = "pt",
  title,
  subtitle,
  destinationName,
  fallbackHref,
  fallbackLabel,
  fullscreen = true,
  className,
}: RedirectPageProps) {
  const copy = DEFAULT_SYSTEM_PAGES_COPY[language].redirect;
  const resolvedTitle =
    title ??
    (destinationName
      ? language === "pt"
        ? `Abrindo ${destinationName}...`
        : `Opening ${destinationName}...`
      : copy.title);

  return (
    <div
      role="status"
      aria-live="polite"
      className={[
        "da-redirect-page",
        fullscreen ? "da-redirect-page-full" : "",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="da-redirect-card">
        <span className="da-spinner da-spinner-lg" aria-hidden="true">
          <span className="da-spinner-ring" />
        </span>
        <h1 className="da-redirect-title">{resolvedTitle}</h1>
        <p className="da-redirect-subtitle">{subtitle ?? copy.subtitle}</p>
        {fallbackHref ? (
          <a href={fallbackHref} className="da-secondary-button da-redirect-fallback">
            <span>{fallbackLabel ?? copy.fallbackLink}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </div>
  );
}
