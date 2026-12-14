import Link from "next/link";
import { commandCenterSnapshot } from "./landing-data";
import { LINKS } from "./links";

export function SiteFooter() {
  return (
    <footer className="bg-deep-ink text-sidebar-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1fr_1.4fr_auto]">
        <div>
          <p className="text-lg font-semibold">Relief</p>
          <p className="mt-2 text-sm text-sidebar-foreground/65">
            Financial safety infrastructure, not another budgeting app.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm text-sidebar-foreground/65">
          <p>
            Every account, balance, and bill in the demo is synthetic. {commandCenterSnapshot.householdName} is a
            fictional household, and {commandCenterSnapshot.providerLabel} is a simulated bank connection with no
            real access to any account.
          </p>
          <p>
            Relief is an independent student project shared with the Wharton Global Youth AI Leadership program. It
            is not affiliated with or endorsed by the Wharton School or Wells Fargo, and it is not financial advice.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
          <Link href={LINKS.commandCenter} className="hover:underline">
            Command Center
          </Link>
          <Link href={LINKS.constitution} className="hover:underline">
            Constitution
          </Link>
          <a href={LINKS.github} className="hover:underline" target="_blank" rel="noreferrer">
            GitHub repository
          </a>
        </nav>
      </div>
    </footer>
  );
}
