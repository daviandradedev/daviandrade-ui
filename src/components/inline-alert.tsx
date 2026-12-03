"use client";

import { AlertCircle, AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { cn } from "../lib/cn";

export type InlineAlertTone = "error" | "warning" | "success" | "info";

export type InlineAlertProps = {
  tone?: InlineAlertTone;
  message: string;
  className?: string;
};

const ALERT_ICONS = {
  error: AlertCircle,
  warning: AlertTriangle,
  success: CheckCircle2,
  info: Info,
} as const;

export function InlineAlert({ tone = "error", message, className }: InlineAlertProps) {
  const Icon = ALERT_ICONS[tone];
  const role = tone === "error" || tone === "warning" ? "alert" : "status";

  return (
    <p role={role} className={cn("da-inline-alert", `da-inline-alert-${tone}`, className)}>
      <Icon size={15} className="da-inline-alert-icon" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}
