import { cn } from "@relief/design-system";

/** Shared eyebrow + title + intro used by every landing section. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  className,
}: {
  /** Id for the heading, so the section can point aria-labelledby at it. */
  id?: string;
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">{eyebrow}</p>
      <h2 id={id} className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">{title}</h2>
      {intro && <p className="mt-3 text-base leading-relaxed text-muted-foreground">{intro}</p>}
    </div>
  );
}
