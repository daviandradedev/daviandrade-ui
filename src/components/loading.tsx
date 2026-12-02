"use client";

import type { CSSProperties } from "react";
import type { ShellLanguage } from "../lib/i18n";
import { DEFAULT_VISITOR_COPY } from "../lib/visitor-copy";

export type LoadingSpinnerSize = "sm" | "md" | "lg";

export type LoadingSpinnerProps = {
  size?: LoadingSpinnerSize;
  label?: string;
  className?: string;
};

export function LoadingSpinner({
  size = "md",
  label = "Loading",
  className,
}: LoadingSpinnerProps) {
  return (
    <span
      role="status"
      aria-live="polite"
      className={
        className
          ? `da-spinner da-spinner-${size} ${className}`
          : `da-spinner da-spinner-${size}`
      }
    >
      <span className="da-spinner-ring" aria-hidden="true" />
      <span className="da-sr-only">{label}</span>
    </span>
  );
}

export type LoadingSkeletonProps = {
  width?: string | number;
  height?: string | number;
  radius?: string | number;
  className?: string;
};

export function LoadingSkeleton({
  width = "100%",
  height = "1rem",
  radius,
  className,
}: LoadingSkeletonProps) {
  const style: CSSProperties = {
    width,
    height,
    ...(radius !== undefined ? { borderRadius: radius } : {}),
  };

  return (
    <span
      aria-hidden="true"
      className={className ? `da-skeleton ${className}` : "da-skeleton"}
      style={style}
    />
  );
}

export type PageLoaderProps = {
  language?: ShellLanguage;
  label?: string;
  fullscreen?: boolean;
  className?: string;
};

export function PageLoader({
  language = "pt",
  label,
  fullscreen = true,
  className,
}: PageLoaderProps) {
  const text = label ?? DEFAULT_VISITOR_COPY[language].loadingLabel;

  return (
    <div
      role="status"
      aria-live="polite"
      className={[
        "da-page-loader",
        fullscreen ? "da-page-loader-full" : "",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="da-spinner da-spinner-lg" aria-hidden="true">
        <span className="da-spinner-ring" />
      </span>
      <p className="da-page-loader-label">{text}</p>
    </div>
  );
}

export type RouteSkeletonProps = {
  language?: ShellLanguage;
  label?: string;
  cards?: number;
  className?: string;
};

export function RouteSkeleton({
  language = "pt",
  label,
  cards = 3,
  className,
}: RouteSkeletonProps) {
  const text = label ?? DEFAULT_VISITOR_COPY[language].loadingLabel;

  return (
    <div
      role="status"
      aria-live="polite"
      className={className ? `da-route-skeleton ${className}` : "da-route-skeleton"}
    >
      <span className="da-sr-only">{text}</span>
      <div className="da-route-skeleton-head">
        <LoadingSkeleton width="8rem" height="0.75rem" />
        <LoadingSkeleton width="min(22rem, 78%)" height="2rem" />
        <LoadingSkeleton width="min(34rem, 100%)" height="1rem" />
      </div>
      <div className="da-route-skeleton-grid">
        {Array.from({ length: cards }, (_, index) => (
          <div key={index} className="da-route-skeleton-card">
            <LoadingSkeleton width="42%" height="0.75rem" />
            <LoadingSkeleton width="76%" height="1.25rem" />
            <LoadingSkeleton width="100%" height="0.88rem" />
            <LoadingSkeleton width="66%" height="0.88rem" />
          </div>
        ))}
      </div>
    </div>
  );
}
