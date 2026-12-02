"use client";

import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import type { ReactNode } from "react";

export type StatusBannerTone = "info" | "warning" | "success" | "error";

export type StatusBannerProps = {
  tone?: StatusBannerTone;
  title?: string;
  description: string;
  action?: ReactNode;
  onDismiss?: () => void;
  dismissLabel?: string;
  className?: string;
};

const TONE_ICONS = {
  info: Info,
  warning: AlertTriangle,
  success: CheckCircle2,
  error: AlertCircle,
} as const;

export function StatusBanner({
  tone = "info",
  title,
  description,
  action,
  onDismiss,
  dismissLabel = "Dismiss",
  className,
}: StatusBannerProps) {
  const Icon = TONE_ICONS[tone];
  const role = tone === "error" || tone === "warning" ? "alert" : "status";

  return (
    <div
      role={role}
      className={
        className
          ? `da-status-banner da-status-banner-${tone} ${className}`
          : `da-status-banner da-status-banner-${tone}`
      }
    >
      <Icon size={17} className="da-status-banner-icon" aria-hidden="true" />
      <div className="da-status-banner-copy">
        {title ? <p className="da-status-banner-title">{title}</p> : null}
        <p className="da-status-banner-desc">{description}</p>
      </div>
      {action ? <div className="da-status-banner-action">{action}</div> : null}
      {onDismiss ? (
        <button
          type="button"
          className="da-icon-dismiss"
          onClick={onDismiss}
          aria-label={dismissLabel}
        >
          <X size={15} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
