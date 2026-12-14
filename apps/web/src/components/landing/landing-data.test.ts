import { describe, expect, it } from "vitest";
import { commandCenterSnapshot, constitution, incomeShock, recommendedIntervention } from "./landing-data";

// The landing page promises it only shows what the product actually does.
// These checks fail if the facts it derives stop matching Sarah's fixtures.
describe("landing page facts", () => {
  it("mirrors the Command Center safety summary for Sarah's baseline", () => {
    expect(commandCenterSnapshot.availableBalanceCents).toBe(248_000);
    expect(commandCenterSnapshot.essentialReserveCents).toBe(50_000);
    expect(commandCenterSnapshot.forecastConfidence).toBe(0.88);
    expect(commandCenterSnapshot.providerLabel).toBe("Synthetic Wells Fargo");
  });

  it("finds the rent and auto loan collision without dipping below the reserve", () => {
    expect(commandCenterSnapshot.collidingObligations.map((o) => o.amountCents)).toEqual([145_000, 24_000]);
    expect(commandCenterSnapshot.lowestPoint.median_ending_balance_cents).toBeGreaterThan(
      commandCenterSnapshot.essentialReserveCents,
    );
  });

  it("shows the paycheck shock pushing Sarah below her reserve", () => {
    expect(incomeShock.paycheckDeltaCents).toBe(-38_000);
    expect(incomeShock.lowestPoint.median_ending_balance_cents).toBeLessThan(
      commandCenterSnapshot.essentialReserveCents,
    );
  });

  it("only recommends a fix that restores the reserve, adds no cost, and passes the constitution", () => {
    expect(recommendedIntervention.addedCostCents).toBe(0);
    expect(recommendedIntervention.newMinimumBalanceCents).toBeGreaterThanOrEqual(
      commandCenterSnapshot.essentialReserveCents,
    );
    expect(recommendedIntervention.constitutionCompatible).toBe(true);
    expect(recommendedIntervention.approvalsRequired).toBeGreaterThan(0);
  });

  it("reflects the guardrails in Sarah's constitution", () => {
    expect(constitution.approvalRequirement).toBe("always_ask");
    expect(constitution.maximumAddedInterestCents).toBe(0);
    expect(constitution.protectedCategories).toEqual(["housing", "groceries", "medicine", "transportation"]);
    expect(constitution.prohibitedActions).toContain("term_extension_with_interest");
    expect(constitution.requireConfirmationForSubscriptions).toBe(true);
  });
});
