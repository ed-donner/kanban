import type { BoardData, Card } from "./types";

export const initialBoard: BoardData = {
  columns: [
    { id: "backlog", title: "Backlog", cardIds: ["research-onboarding", "design-tokens"] },
    { id: "todo", title: "To Do", cardIds: ["roadmap-q4", "analytics-dashboard"] },
    { id: "in-progress", title: "In Progress", cardIds: ["settings-redesign", "empty-states"] },
    { id: "review", title: "In Review", cardIds: ["pricing-copy"] },
    { id: "done", title: "Done", cardIds: ["launch-site"] },
  ],
  cards: {
    "research-onboarding": {
      id: "research-onboarding",
      title: "Research onboarding drop-off",
      details: "Review the last 30 session recordings and note where new teams stall.",
    },
    "design-tokens": {
      id: "design-tokens",
      title: "Consolidate design tokens",
      details: "Replace the three competing color scales with one source of truth.",
    },
    "roadmap-q4": {
      id: "roadmap-q4",
      title: "Draft the Q4 roadmap",
      details: "Align priorities with design and engineering before the planning offsite.",
    },
    "analytics-dashboard": {
      id: "analytics-dashboard",
      title: "Set up the analytics dashboard",
      details: "Track activation, weekly usage, and the new invite flow.",
    },
    "settings-redesign": {
      id: "settings-redesign",
      title: "Redesign workspace settings",
      details: "Group permissions, billing, and integrations into clear sections.",
    },
    "empty-states": {
      id: "empty-states",
      title: "Polish empty states",
      details: "Give every list and board a useful first action instead of a blank screen.",
    },
    "pricing-copy": {
      id: "pricing-copy",
      title: "Rewrite pricing page copy",
      details: "Lead with outcomes, not feature counts. Ready for a final content pass.",
    },
    "launch-site": {
      id: "launch-site",
      title: "Launch the new marketing site",
      details: "Shipped with the updated brand, faster pages, and a working contact form.",
    },
  },
};

export function newCard(title: string, details: string): Card {
  return { id: crypto.randomUUID(), title, details };
}
