import { cn } from "../lib/cn";

export type ProjectBrandProps = {
  name: string;
  uppercase?: boolean;
  className?: string;
};

export function ProjectBrand({
  name,
  uppercase = true,
  className,
}: ProjectBrandProps) {
  const trimmed = name.trim();
  const initial = trimmed.slice(0, 1);
  const rest = trimmed.slice(1);

  return (
    <span className={cn("da-project-brand", uppercase && "is-uppercase", className)}>
      <span className="da-project-brand-initial">{initial}</span>
      {rest}
    </span>
  );
}
