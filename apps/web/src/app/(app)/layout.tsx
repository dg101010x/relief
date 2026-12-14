import { Providers } from "../app-providers";

/**
 * Layout for the product itself (Command Center, Timeline, Scenario Lab,
 * Interventions, Constitution, Audit, Providers, Data). Everything in here
 * reads Sarah's synthetic data through TanStack Query + MSW, so it waits for
 * the mock worker before rendering.
 *
 * The public landing page at `/` lives outside this group on purpose: it has
 * to render instantly, without JavaScript or the mock worker.
 */
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <Providers>{children}</Providers>;
}
