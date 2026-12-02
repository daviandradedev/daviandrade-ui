"use client";

import { LogIn, X } from "lucide-react";
import { useEffect, useId, type ReactNode } from "react";
import type { ShellLanguage } from "../lib/i18n";
import { DEFAULT_VISITOR_COPY } from "../lib/visitor-copy";

export type ExplorePromptModalProps = {
  open: boolean;
  language: ShellLanguage;
  onSignIn: () => void;
  onContinue: () => void;
  eyebrow?: string;
  title?: string;
  body?: string;
  signInLabel?: string;
  continueLabel?: string;
  dismissLabel?: string;
  footer?: ReactNode;
  className?: string;
};

export function ExplorePromptModal({
  open,
  language,
  onSignIn,
  onContinue,
  eyebrow,
  title,
  body,
  signInLabel,
  continueLabel,
  dismissLabel,
  footer,
  className,
}: ExplorePromptModalProps) {
  const titleId = useId();
  const bodyId = useId();
  const copy = DEFAULT_VISITOR_COPY[language];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onContinue();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onContinue]);

  if (!open) return null;

  return (
    <div
      className="da-modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onContinue();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={bodyId}
        className={className ? `da-modal-panel ${className}` : "da-modal-panel"}
      >
        <div className="da-modal-head">
          <p className="da-modal-eyebrow">{eyebrow ?? copy.eyebrow}</p>
          <button
            type="button"
            className="da-icon-dismiss"
            onClick={onContinue}
            aria-label={dismissLabel ?? copy.dismissLabel}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <h2 id={titleId} className="da-modal-title">
          {title ?? copy.modalTitle}
        </h2>
        <p id={bodyId} className="da-modal-body">
          {body ?? copy.modalBody}
        </p>

        <div className="da-modal-actions">
          <button type="button" className="da-accent-button" onClick={onSignIn}>
            <LogIn size={15} aria-hidden="true" />
            <span>{signInLabel ?? copy.signInAction}</span>
          </button>
          <button type="button" className="da-secondary-button" onClick={onContinue}>
            {continueLabel ?? copy.continueAction}
          </button>
        </div>

        {footer ? <div className="da-modal-footer">{footer}</div> : null}
      </div>
    </div>
  );
}
