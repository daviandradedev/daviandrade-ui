import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../lib/cn";

export type HeaderButtonVariant = "default" | "primary";

type HeaderButtonBaseProps = {
  variant?: HeaderButtonVariant;
  className?: string;
  children: ReactNode;
};

export type HeaderButtonProps =
  | (HeaderButtonBaseProps &
      Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
        href?: undefined;
      })
  | (HeaderButtonBaseProps &
      Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
        href: string;
      });

export function HeaderButton({
  variant = "default",
  className,
  children,
  ...props
}: HeaderButtonProps) {
  const classes = cn(
    "da-header-login",
    variant === "primary" && "da-header-login-primary",
    className,
  );

  if ("href" in props && typeof props.href === "string") {
    return (
      <a className={classes} {...props}>
        {children}
      </a>
    );
  }

  const { type = "button", ...buttonProps } =
    props as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
