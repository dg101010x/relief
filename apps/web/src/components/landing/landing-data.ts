import {
  sarahBaseline,
  sarahConstitution,
  sarahIncomeShock,
  sarahInterventionOptions,
  sarahProviderStatus,
} from "@relief/test-fixtures";

/**
 * Every number and rule on the landing page comes from here, and everything
 * here is read from the same Sarah fixtures the live Command Center renders
 * (packages/test_fixtures/fixtures/*.json). Nothing is typed in by hand, so
 * if a fixture changes, the landing page changes with it.
 *
 * Copy lives in the section components; facts live here.
 */

type DailySummary = {
  event_date: string;
  median_ending_balance_cents: number;
  lower_ending_balance_cents: number;
  upper_ending_balance_cents: number;
  reserve_violation_probability: number;
};

function lowestPoint(days: DailySummary[]): DailySummary {
  return days.reduce((low, day) => (day.median_ending_balance_cents < low.median_ending_balance_cents ? day : low));
}

const baselineSnapshot = sarahBaseline.household_snapshot;
const baselineForecast = sarahBaseline.forecast;
const shockForecast = sarahIncomeShock.forecast;

const essentialReserveCents = baselineForecast.trajectories[0]?.essential_reserve_cents ?? 0;
const primaryAccount = baselineSnapshot.accounts[0];

const providerLabel =
  sarahProviderStatus.providers.find((p) => p.provider_id === primaryAccount?.provider)?.display_name ??
  "Synthetic Wells Fargo";

// The obligations that land on the first forecast day: the "collision".
const firstForecastDay = baselineForecast.daily_summary[0]?.event_date ?? "";
const collidingObligations = baselineSnapshot.obligations
  .filter((o) => o.next_due_at?.slice(0, 10) === firstForecastDay)
  .map((o) => ({ name: o.display_name, amountCents: o.scheduled_amount_cents }));

const nextIncome = [...baselineSnapshot.known_future_events]
  .filter((e) => e.direction === "inflow")
  .sort((a, b) => a.effective_at.localeCompare(b.effective_at))[0];

/** Mirrors the Command Center's Safety Summary for Sarah's baseline state. */
export const commandCenterSnapshot = {
  householdName: "Sarah",
  // Same calculation as the Command Center page: sum of account balances.
  availableBalanceCents: baselineSnapshot.accounts.reduce((sum, a) => sum + a.current_balance_cents, 0),
  essentialReserveCents,
  forecastConfidence: baselineForecast.confidence,
  accountLabel: primaryAccount?.display_name ?? "Checking",
  providerLabel,
  collisionDate: firstForecastDay,
  collidingObligations,
  lowestPoint: lowestPoint(baselineForecast.daily_summary),
  nextIncome: nextIncome
    ? { name: nextIncome.merchant_name ?? "Paycheck", amountCents: nextIncome.amount_cents, date: nextIncome.effective_at }
    : null,
};

/** The Scenario Lab's paycheck-reduction shock (sarah_income_shock.json). */
export const incomeShock = {
  paycheckDeltaCents: sarahIncomeShock.trigger_event.metadata.shock_delta_cents,
  originalPaycheckCents: sarahIncomeShock.trigger_event.metadata.original_amount_cents,
  lowestPoint: lowestPoint(shockForecast.daily_summary),
  firstReserveViolationDate: sarahIncomeShock.distress_summary.first_reserve_violation_date,
  forecastConfidence: shockForecast.confidence,
};

const recommended = sarahInterventionOptions.candidates[0];

/** The top-ranked intervention package Relief prepares for that shock. */
export const recommendedIntervention = {
  label: recommended?.label ?? "Recommended",
  description: recommended?.description ?? "",
  addedCostCents: recommended?.added_cost_cents ?? 0,
  newMinimumBalanceCents: recommended?.new_minimum_balance_cents ?? 0,
  approvalsRequired: recommended?.required_approvals.length ?? 0,
  constitutionCompatible: recommended?.constitution_compatible ?? false,
  confidence: recommended?.confidence ?? 0,
  reversibility: recommended?.reversibility ?? "",
};

const activeRule = sarahConstitution.rules[0];
const householdConstitution = baselineSnapshot.consumer_constitution;

/** Sarah's active constitution rule, plus the household-level limits it enforces. */
export const constitution = {
  ruleText: activeRule?.raw_text ?? "",
  approvalRequirement: activeRule?.approval_requirement ?? "always_ask",
  protectedCategories: householdConstitution.protected_categories,
  maximumAddedInterestCents: householdConstitution.maximum_added_interest_cents,
  requireConfirmationForSubscriptions: householdConstitution.require_confirmation_for_subscriptions,
  prohibitedActions: activeRule?.prohibited_actions ?? [],
  permittedActions: activeRule?.permitted_actions ?? [],
};

/** Plain-English labels for the action types Relief can propose. */
export const ACTION_LABELS: Record<string, string> = {
  split_payment: "Split a payment",
  move_due_date: "Move a due date",
  temporary_reserve_buffer: "Hold a temporary reserve buffer",
  pause_subscription: "Pause a subscription",
  hardship_request: "Draft a hardship request",
  term_extension_with_interest: "Extend a loan term with added interest",
  cancel_essential_category: "Cancel an essential bill",
};
