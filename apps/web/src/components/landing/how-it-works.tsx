import Link from "next/link";
import { Activity, ArrowRight, FlaskConical, Scale, type LucideIcon } from "lucide-react";
import { SectionHeading } from "./section-heading";
import { LINKS } from "./links";

type Step = {
  title: string;
  body: string;
  icon: LucideIcon;
  link: { href: string; label: string };
};

// Each step maps to a real screen in the app; the link goes straight there.
const STEPS: Step[] = [
  {
    title: "Forecast collisions",
    body: "A 30-day cash-flow forecast shown as a range, not one overconfident number. Relief flags the days your balance is projected to fall below your essential reserve, and names the bills that cause it.",
    icon: Activity,
    link: { href: LINKS.timeline, label: "See the Timeline" },
  },
  {
    title: "Simulate and intervene",
    body: "Stress-test shocks in the Scenario Lab, like a smaller paycheck, a delayed deposit, or a surprise repair. Relief ranks fixes such as splitting a loan payment, moving a due date, or pausing a subscription, with the added cost of each shown up front.",
    icon: FlaskConical,
    link: { href: LINKS.scenarioLab, label: "Open the Scenario Lab" },
  },
  {
    title: "Governed by your constitution",
    body: "Every proposal is checked against rules you write in plain English, and shows whether it passes. Approvals and outcomes are recorded in an append-only audit trail you can review.",
    icon: Scale,
    link: { href: LINKS.audit, label: "View the Audit trail" },
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-title" className="scroll-mt-6">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeading
          id="how-it-works-title"
          eyebrow="The problem, and how Relief works"
          title="Most finance apps show what already happened. Relief looks ahead."
          intro="Often the problem isn't income. It's timing. Rent, a car payment, and a subscription land in the same few days, right before a paycheck that comes in short. Relief catches that collision and helps you get ahead of it."
        />

        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="flex flex-col rounded-lg border border-border bg-surface p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-md bg-accent text-primary">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">Step {index + 1}</span>
                </div>
                <h3 id={`step-${index + 1}`} className="mt-4 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                <Link
                  href={step.link.href}
                  aria-describedby={`step-${index + 1}`}
                  className="mt-5 inline-flex items-center gap-1.5 self-start rounded-sm text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {step.link.label}
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
