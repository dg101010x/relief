"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { StatusBadge, buttonVariants, cn, createStatusDescriptor } from "@relief/design-system";
import { formatCents, formatDate } from "@/lib/format";
import { commandCenterSnapshot, incomeShock, recommendedIntervention } from "./landing-data";
import { LINKS } from "./links";

/**
 * Three moments from Sarah's synthetic household, each mapped to the screen
 * that shows it in the live app: Command Center, Scenario Lab, Interventions.
 * A plain tablist, no animation.
 */
const TABS = [
  { id: "today", label: "Today", screen: "Command Center", href: LINKS.commandCenter },
  { id: "shock", label: "A shock hits", screen: "Scenario Lab", href: LINKS.scenarioLab },
  { id: "fix", label: "The fix", screen: "Interventions", href: LINKS.interventions },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function ProductPreview() {
  const [active, setActive] = useState<TabId>("today");
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeTab = TABS.find((t) => t.id === active) ?? TABS[0];

  function onKeyDown(event: React.KeyboardEvent, index: number) {
    const delta = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    const next = (index + delta + TABS.length) % TABS.length;
    setActive(TABS[next]!.id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-surface shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-deep-ink px-4 py-3">
        <div role="tablist" aria-label="Preview of Sarah's household" className="flex flex-wrap gap-1">
          {TABS.map((tab, index) => {
            const selected = tab.id === active;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(tab.id)}
                onKeyDown={(e) => onKeyDown(e, index)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-fast",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
                  selected
                    ? "bg-sidebar-accent text-sidebar-foreground"
                    : "text-sidebar-foreground/65 hover:text-sidebar-foreground",
                )}
              >
                <span className="font-mono text-xs opacity-70">{index + 1}</span> {tab.label}
              </button>
            );
          })}
        </div>
        <span className="text-xs text-sidebar-foreground/60">Shown in: {activeTab.screen}</span>
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active}`}
        className="p-5 sm:p-6"
      >
        {active === "today" && <TodayPanel />}
        {active === "shock" && <ShockPanel />}
        {active === "fix" && <FixPanel />}

        <div className="mt-6 border-t border-border pt-4">
          <Link
            href={activeTab.href}
            className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
          >
            Open in {activeTab.screen}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function TodayPanel() {
  const s = commandCenterSnapshot;
  const low = s.lowestPoint;
  const cushion = low.median_ending_balance_cents - s.essentialReserveCents;
  return (
    <div className="flex flex-col gap-5">
      <PanelHeader
        badge={createStatusDescriptor({ tone: "positive", label: "Above reserve", icon: "check" })}
        title={`${s.collidingObligations.length} bills land on ${formatDate(s.collisionDate)}`}
        subtitle={`${s.householdName} has ${formatCents(s.availableBalanceCents)} today. Relief spots the bills that hit on the same day.`}
      />

      <ul className="divide-y divide-border rounded-md border border-border">
        {s.collidingObligations.map((o) => (
          <li key={o.name} className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm">
            <span className="text-foreground">{o.name}</span>
            <span className="font-mono tabular-nums text-foreground">{formatCents(o.amountCents)}</span>
          </li>
        ))}
      </ul>

      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Fact
          label={`Lowest balance, ${formatDate(low.event_date)}`}
          value={formatCents(low.median_ending_balance_cents)}
          hint={`Range ${formatCents(low.lower_ending_balance_cents)} to ${formatCents(low.upper_ending_balance_cents)}`}
        />
        <Fact label="Cushion above reserve" value={formatCents(cushion)} hint={`Reserve ${formatCents(s.essentialReserveCents)}`} />
        {s.nextIncome && (
          <Fact label="Next income" value={formatCents(s.nextIncome.amountCents)} hint={formatDate(s.nextIncome.date)} />
        )}
      </dl>
    </div>
  );
}

function ShockPanel() {
  const shock = incomeShock;
  const low = shock.lowestPoint;
  const reserve = commandCenterSnapshot.essentialReserveCents;
  return (
    <div className="flex flex-col gap-5">
      <PanelHeader
        badge={createStatusDescriptor({ tone: "risk", label: "Reserve at risk", icon: "alert-octagon" })}
        title={`The paycheck comes in ${formatCents(-shock.paycheckDeltaCents)} short`}
        subtitle={`In the Scenario Lab, ${commandCenterSnapshot.householdName}'s ${formatCents(shock.originalPaycheckCents)} paycheck drops to ${formatCents(shock.originalPaycheckCents + shock.paycheckDeltaCents)}. The same two bills now push her under the floor.`}
      />

      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Fact
          label={`Lowest balance, ${formatDate(low.event_date)}`}
          value={formatCents(low.median_ending_balance_cents)}
          hint={`${formatCents(reserve - low.median_ending_balance_cents)} below the reserve`}
        />
        <Fact
          label="Chance of breaking the reserve"
          value={`${Math.round(low.reserve_violation_probability * 100)}%`}
          hint="At the lowest point"
        />
        <Fact label="First breach" value={formatDate(shock.firstReserveViolationDate)} hint="Flagged before it happens" />
      </dl>
    </div>
  );
}

function FixPanel() {
  const fix = recommendedIntervention;
  return (
    <div className="flex flex-col gap-5">
      <PanelHeader
        badge={createStatusDescriptor({ tone: "caution", label: "Awaiting your approval", icon: "clock" })}
        title={`${fix.label}: ready, not executed`}
        subtitle={fix.description}
      />

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Fact label="Added cost" value={formatCents(fix.addedCostCents)} />
        <Fact label="New lowest balance" value={formatCents(fix.newMinimumBalanceCents)} />
        <Fact label="Approvals needed" value={String(fix.approvalsRequired)} />
        <Fact label="Constitution check" value={fix.constitutionCompatible ? "Passes" : "Fails"} />
      </dl>
      <p className="text-xs text-muted-foreground">
        Confidence {Math.round(fix.confidence * 100)}%. Nothing changes with a lender or a subscription until
        each required approval is given.
      </p>
    </div>
  );
}

function PanelHeader({
  badge,
  title,
  subtitle,
}: {
  badge: ReturnType<typeof createStatusDescriptor>;
  title: string;
  subtitle: string;
}) {
  return (
    <div>
      <StatusBadge descriptor={badge} />
      <p className="mt-3 text-xl font-semibold text-foreground">{title}</p>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{subtitle}</p>
    </div>
  );
}

function Fact({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-md bg-secondary px-3 py-2.5">
      <dt className="text-xs uppercase tracking-wide text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-foreground">{value}</dd>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
