/** Every destination the landing page links to, in one place. */
export const LINKS = {
  commandCenter: "/dashboard",
  timeline: "/timeline",
  scenarioLab: "/scenario-lab",
  interventions: "/interventions",
  constitution: "/constitution",
  audit: "/audit",
  github: "https://github.com/dg101010x/relief",
} as const;

/** In-page anchors used by the header nav. */
export const SECTIONS = [
  { id: "how-it-works", label: "How it works" },
  { id: "guardrails", label: "Guardrails" },
  { id: "preview", label: "Preview" },
] as const;
