"use client";

import type { ReactNode } from "react";

export type EmptyStateCardProps = {
  icon?: ReactNode;
  eyebrow?: string;
  title: string;
  description: string;
  headingLevel?: "h1" | "h2";
  primaryAction?: ReactNode;
  secondaryAction?: ReactNode;
  className?: string;
};

export function EmptyStateCard({
  icon,
  eyebrow,
  title,
  description,
  headingLevel = "h2",
  primaryAction,
  secondaryAction,
  className,
}: EmptyStateCardProps) {
  const Heading = headingLevel;

  return (
    <section className={className ? `da-empty-card ${className}` : "da-empty-card"}>
      {icon ? (
        <div className="da-empty-card-icon" aria-hidden="true">
          {icon}
        </div>
      ) : null}
      {eyebrow ? <p className="da-modal-eyebrow">{eyebrow}</p> : null}
      <Heading className="da-empty-card-title">{title}</Heading>
      <p className="da-empty-card-body">{description}</p>
      {primaryAction || secondaryAction ? (
        <div className="da-empty-card-actions">
          {primaryAction}
          {secondaryAction}
        </div>
      ) : null}
    </section>
  );
}
