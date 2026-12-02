export type BrandFaviconProps = {
  letter: string;
  size?: number;
  background?: string;
  foreground?: string;
  title?: string;
  className?: string;
};

export const BRAND_FAVICON_BG = "var(--da-accent, #243c1d)";

export function BrandFavicon({
  letter,
  size = 32,
  background = BRAND_FAVICON_BG,
  foreground = "#ffffff",
  title,
  className,
}: BrandFaviconProps) {
  const initial = (letter.trim()[0] ?? "D").toUpperCase();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 128 128"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={className}
    >
      <circle cx="64" cy="64" r="62" fill={background} />
      <text
        x="64"
        y="69"
        textAnchor="middle"
        dominantBaseline="central"
        fill={foreground}
        fontFamily="-apple-system, BlinkMacSystemFont, Inter, Helvetica Neue, Arial, sans-serif"
        fontSize="78"
        fontWeight="900"
      >
        {initial}
      </text>
    </svg>
  );
}
