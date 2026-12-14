import Link from "next/link";
import { ArrowRight, Scale } from "lucide-react";
import { Card, CardContent, StatusBadge, buttonVariants, cn, createStatusDescriptor } from "@relief/design-system";
import { formatCents } from "@/lib/format";
import { commandCenterSnapshot } from "./landing-data";
import { LINKS } from "./links";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-relief-mint">
            Financial safety infrastructure
          </p>
          <h1
            id="hero-title"
            className="mt-3 text-4xl font-semibold leading-[1.1] tracking-tight text-sidebar-foreground sm:text-5xl"
          >
            Liquidity protection with a human in the loop.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-sidebar-foreground/75">
            Relief forecasts the next 30 days of cash flow and flags the moment rent, a loan payment, and a short
            paycheck are about to collide. It prepares fixes ahead of time, but nothing moves until you approve it,
            and nothing can cross the rules you wrote.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={LINKS.commandCenter}
              className={cn(buttonVariants({ variant: "primary", size: "lg" }), "focus-visible:ring-offset-deep-ink")}
            >
              Open Command Center
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link
              href={LINKS.constitution}
              className={cn(
                buttonVariants({ variant: "ghost", size: "lg" }),
                "border border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground focus-visible:ring-offset-deep-ink",
              )}
            >
              <Scale aria-hidden="true" />
              Read the Constitution
            </Link>
          </div>
          <p className="mt-4 text-sm text-sidebar-foreground/55">
            No sign-up. Opens {commandCenterSnapshot.householdName}&apos;s synthetic household.
          </p>
        </div>

        <SnapshotCard />
      </div>
    </section>
  );
}

/** A read-only mirror of the Command Center's safety summary metrics. */
function SnapshotCard() {
  const s = commandCenterSnapshot;
  return (
    <Card className="shadow-lg">
      <CardContent className="flex flex-col gap-5 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-foreground">Command Center</p>
            <p className="text-xs text-muted-foreground">
              {s.householdName} · {s.accountLabel}
            </p>
          </div>
          <StatusBadge descriptor={createStatusDescriptor({ tone: "caution", label: s.providerLabel, icon: "flask" })} />
        </div>

        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Metric label="Available balance" value={formatCents(s.availableBalanceCents)} />
          <Metric label="Essential reserve" value={formatCents(s.essentialReserveCents)} />
          <Metric label="Forecast confidence" value={`${Math.round(s.forecastConfidence * 100)}%`} />
        </dl>

        <ReserveBar balanceCents={s.lowestPoint.median_ending_balance_cents} reserveCents={s.essentialReserveCents} />
      </CardContent>
    </Card>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-secondary px-3 py-2.5">
      <dt className="text-xs uppercase tracking-wide text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-foreground">{value}</dd>
    </div>
  );
}

/**
 * How close the lowest projected balance comes to the reserve floor, drawn
 * against the starting balance. Plain bars, labelled in text, no color-only
 * signal (Section 19, rules 7-8).
 */
function ReserveBar({ balanceCents, reserveCents }: { balanceCents: number; reserveCents: number }) {
  const start = commandCenterSnapshot.availableBalanceCents;
  const pct = (cents: number) => `${Math.min(100, Math.max(0, (cents / start) * 100))}%`;
  const cushion = balanceCents - reserveCents;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2 text-xs text-muted-foreground">
        <span>Lowest projected balance this month</span>
        <span className="font-mono tabular-nums text-foreground">{formatCents(balanceCents)}</span>
      </div>
      <div className="relative mt-2 h-2.5 overflow-hidden rounded-full bg-secondary" aria-hidden="true">
        <div className="absolute inset-y-0 left-0 rounded-full bg-relief-mint" style={{ width: pct(balanceCents) }} />
        <div className="absolute inset-y-0 w-0.5 bg-deep-ink" style={{ left: pct(reserveCents) }} />
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        {cushion >= 0
          ? `${formatCents(cushion)} above the essential reserve (marked line).`
          : `${formatCents(-cushion)} below the essential reserve (marked line).`}
      </p>
    </div>
  );
}
