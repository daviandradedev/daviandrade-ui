import type { ReactNode } from "react";
import { cn } from "../lib/cn";

export type PreferenceSwitchProps = {
  activeOnRight: boolean;
  "aria-label": string;
  onClick: () => void;
  title: string;
  className?: string;
  children: ReactNode;
};

export function PreferenceSwitch({
  activeOnRight,
  children,
  onClick,
  title,
  className,
  ...props
}: PreferenceSwitchProps) {
  return (
    <button
      type="button"
      className={cn("da-preference-toggle", className)}
      onClick={onClick}
      role="switch"
      aria-checked={activeOnRight}
      title={title}
      {...props}
    >
      <span
        className="da-preference-thumb"
        data-state={activeOnRight ? "right" : "left"}
        aria-hidden="true"
      />
      <span className="da-preference-labels" aria-hidden="true">
        {children}
      </span>
    </button>
  );
}
