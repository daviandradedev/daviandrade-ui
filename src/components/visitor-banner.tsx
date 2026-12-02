"use client";

import { Info, X } from "lucide-react";
import type { ShellLanguage } from "../lib/i18n";
import { DEFAULT_VISITOR_COPY } from "../lib/visitor-copy";

export type VisitorBannerProps = {
  language: ShellLanguage;
  message?: string;
  onDismiss?: () => void;
  dismissLabel?: string;
  className?: string;
};

export function VisitorBanner({
  language,
  message,
  onDismiss,
  dismissLabel,
  className,
}: VisitorBannerProps) {
  const copy = DEFAULT_VISITOR_COPY[language];
  const text = message ?? copy.bannerText;

  return (
    <div
      role="status"
      aria-live="polite"
      className={className ? `da-visitor-banner ${className}` : "da-visitor-banner"}
    >
      <div className="da-visitor-banner-inner">
        <div className="da-visitor-banner-copy">
          <Info size={14} className="da-visitor-banner-icon" aria-hidden="true" />
          <p className="da-visitor-banner-text">{text}</p>
        </div>

        {onDismiss ? (
          <button
            type="button"
            className="da-visitor-banner-dismiss"
            onClick={onDismiss}
            aria-label={dismissLabel ?? copy.dismissLabel}
          >
            <X size={14} aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
