import Link from "next/link";
import { ArrowRight, Ban, Check, HandCoins, HeartPulse, ShieldCheck, UserCheck, type LucideIcon } from "lucide-react";
import { formatCents } from "@/lib/format";
import { ACTION_LABELS, commandCenterSnapshot, constitution } from "./landing-data";
import { SectionHeading } from "./section-heading";
import { LINKS } from "./links";

type Guardrail = { title: string; body: string; icon: LucideIcon };

function listWithAnd(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")}, and ${items.at(-1)}`;
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// Built from Sarah's constitution fixture, so the wording can't promise more than the rules enforce.
const GUARDRAILS: Guardrail[] = [
  {
    title: "Essential reserve floor",
    body: `${formatCents(commandCenterSnapshot.essentialReserveCents)} is treated as a floor. Relief flags any day the forecast dips below it, and its top recommendation is the fix that keeps it intact.`,
    icon: ShieldCheck,
  },
  {
    title: "Essentials are off limits",
    body: `${capitalize(listWithAnd(constitution.protectedCategories))} are protected categories. Canceling an essential bill is a prohibited action.`,
    icon: HeartPulse,
  },
  {
    title: "Zero added interest",
    body: `Relief will never propose a loan extension that adds interest. The limit is ${formatCents(constitution.maximumAddedInterestCents)}.`,
    icon: HandCoins,
  },
  {
    title: "You approve every action",
    body: constitution.requireConfirmationForSubscriptions
      ? "Approval is set to always ask. Even pausing a small subscription waits for your yes."
      : "Approval is set to always ask. Nothing executes without your yes.",
    icon: UserCheck,
  },
];

export function Guardrails() {
  return (
    <section
      id="guardrails"
      aria-labelledby="guardrails-title"
      className="scroll-mt-6 border-y border-border bg-surface"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHeading
            id="guardrails-title"
            eyebrow="Responsible AI"
            title="The AI forecasts. You decide."
            intro="Relief keeps prediction and permission apart. The model estimates what might happen. The platform checks what is legal, contractual, and safe to propose. The model never gets to execute a real financial action on its own."
          />

          <figure className="mt-8 rounded-lg border-l-4 border-primary bg-secondary p-5">
            <figcaption className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {commandCenterSnapshot.householdName}&apos;s active rule, in her own words
            </figcaption>
            <blockquote className="mt-2 text-base leading-relaxed text-foreground">
              &ldquo;{constitution.ruleText}&rdquo;
            </blockquote>
          </figure>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <ActionList title="Allowed to propose" actions={constitution.permittedActions} allowed />
            <ActionList title="Never allowed" actions={constitution.prohibitedActions} allowed={false} />
          </div>

          <Link
            href={LINKS.constitution}
            className="mt-6 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Write and test a rule in the Constitution
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {GUARDRAILS.map((g) => {
            const Icon = g.icon;
            return (
              <li key={g.title} className="rounded-lg border border-border bg-background p-5">
                <span className="flex size-9 items-center justify-center rounded-md bg-deep-ink text-porcelain">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">{g.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{g.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function ActionList({ title, actions, allowed }: { title: string; actions: string[]; allowed: boolean }) {
  const Icon = allowed ? Check : Ban;
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</p>
      <ul className="mt-2 flex flex-col gap-1.5">
        {actions.map((action) => (
          <li key={action} className="flex items-start gap-2 text-sm text-foreground">
            <Icon
              className={allowed ? "mt-0.5 size-4 shrink-0 text-positive" : "mt-0.5 size-4 shrink-0 text-risk"}
              aria-hidden="true"
            />
            {ACTION_LABELS[action] ?? action.replaceAll("_", " ")}
          </li>
        ))}
      </ul>
    </div>
  );
}
