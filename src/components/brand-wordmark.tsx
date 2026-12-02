import dDevDark from "../assets/d-dev-dark.png";
import dDevLight from "../assets/d-dev-light.png";
import dandradeDevDark from "../assets/dandrade-dev-dark.png";
import dandradeDevLight from "../assets/dandrade-dev-light.png";
import daviandradeDevDark from "../assets/daviandrade-dev-dark.png";
import daviandradeDevLight from "../assets/daviandrade-dev-light.png";
import { cn } from "../lib/cn";

export type BrandVariant = "dandrade" | "daviandrade" | "compact";

export type BrandWordmarkProps = {
  className?: string;
  title?: string;
  variant?: BrandVariant;
  lightSrc?: string;
  darkSrc?: string;
};

const BRAND_ASSETS: Record<
  BrandVariant,
  { light: string; dark: string; width: number; height: number }
> = {
  dandrade: {
    light: dandradeDevLight,
    dark: dandradeDevDark,
    width: 1115,
    height: 112,
  },
  daviandrade: {
    light: daviandradeDevLight,
    dark: daviandradeDevDark,
    width: 1371,
    height: 112,
  },
  compact: {
    light: dDevLight,
    dark: dDevDark,
    width: 431,
    height: 112,
  },
};

export function BrandWordmark({
  className,
  title = "daviandrade.dev",
  variant = "dandrade",
  lightSrc,
  darkSrc,
}: BrandWordmarkProps) {
  const asset = BRAND_ASSETS[variant];

  return (
    <span className={cn("da-brand-wordmark", className)}>
      <img
        src={lightSrc ?? asset.light}
        alt={title}
        width={asset.width}
        height={asset.height}
        className="da-brand-wordmark-img da-brand-wordmark-light"
      />
      <img
        src={darkSrc ?? asset.dark}
        alt=""
        aria-hidden="true"
        width={asset.width}
        height={asset.height}
        className="da-brand-wordmark-img da-brand-wordmark-dark"
      />
    </span>
  );
}
