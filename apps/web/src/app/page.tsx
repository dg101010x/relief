import type { Metadata } from "next";
import { SiteHeader } from "@/components/landing/site-header";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Guardrails } from "@/components/landing/guardrails";
import { PreviewSection } from "@/components/landing/preview-section";
import { SiteFooter } from "@/components/landing/site-footer";

export const metadata: Metadata = {
  title: "Relief: liquidity protection with a human in the loop",
  description:
    "Relief forecasts cash-flow collisions before they happen and prepares fixes that never execute without your approval or cross the rules you set.",
};

/**
 * Public landing page. Sits outside the (app) route group so it renders
 * without the mock worker; the live product starts at /dashboard.
 * Sections are self-contained in components/landing; facts come from
 * components/landing/landing-data.ts.
 */
export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="bg-deep-ink">
        <SiteHeader />
      </div>
      <main className="flex-1">
        <div className="bg-deep-ink">
          <Hero />
        </div>
        <HowItWorks />
        <Guardrails />
        <PreviewSection />
      </main>
      <SiteFooter />
    </div>
  );
}
