import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants, cn } from "@relief/design-system";
import { LINKS, SECTIONS } from "./links";

export function SiteHeader() {
  return (
    <header className="border-b border-sidebar-border">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link href="/" className="text-lg font-semibold tracking-tight text-sidebar-foreground">
          Relief
        </Link>

        <nav aria-label="Page sections" className="hidden items-center gap-6 md:flex">
          {SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="rounded-sm text-sm text-sidebar-foreground/70 transition-colors duration-fast hover:text-sidebar-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
            >
              {section.label}
            </a>
          ))}
        </nav>

        <Link
          href={LINKS.commandCenter}
          className={cn(buttonVariants({ variant: "primary", size: "sm" }), "focus-visible:ring-offset-deep-ink")}
        >
          Open Command Center
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
