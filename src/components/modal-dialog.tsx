"use client";

import { X } from "lucide-react";
import { useEffect, useId, type ReactNode } from "react";
import { cn } from "../lib/cn";

export type ModalDialogProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  closeLabel?: string;
  badge?: ReactNode;
  scrollable?: boolean;
  className?: string;
  children: ReactNode;
};

export function ModalDialog({
  open,
  title,
  onClose,
  closeLabel = "Close",
  badge,
  scrollable = false,
  className,
  children,
}: ModalDialogProps) {
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="da-modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn("da-modal-panel", scrollable && "da-modal-panel-scroll", className)}
      >
        <div className="da-modal-head">
          <div className="da-modal-title-group">
            <h2 id={titleId} className="da-modal-heading">
              {title}
            </h2>
            {badge}
          </div>
          <button
            type="button"
            className="da-icon-dismiss"
            onClick={onClose}
            aria-label={closeLabel}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
        <div className="da-modal-content">{children}</div>
      </div>
    </div>
  );
}
