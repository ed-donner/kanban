import type { Column, Member } from "./board";

export const seedMembers: Member[] = [
  { id: "maya", name: "Maya Chen" },
  { id: "omar", name: "Omar Haddad" },
  { id: "sofia", name: "Sofia Rossi" },
  { id: "liam", name: "Liam Novak" },
];

export const seedColumns: Column[] = [
  {
    id: "backlog",
    title: "Backlog",
    cards: [
      {
        id: "card-1",
        title: "Customer referral program",
        details: "Explore reward options and estimate the impact on signups.",
        priority: "Medium",
        assigneeId: "maya",
        progress: 0,
      },
      {
        id: "card-2",
        title: "Localize the marketing site",
        details: "Start with French, German and Spanish.",
        priority: "Low",
        assigneeId: null,
        progress: 0,
      },
      {
        id: "card-3",
        title: "Partner integrations shortlist",
        details: "Rank the ten most requested integrations by customer value.",
        priority: "Medium",
        assigneeId: "omar",
        progress: 0,
      },
    ],
  },
  {
    id: "todo",
    title: "To Do",
    cards: [
      {
        id: "card-4",
        title: "Draft launch announcement",
        details: "One blog post and one customer email, ready for review by Thursday.",
        priority: "High",
        assigneeId: "sofia",
        progress: 20,
      },
      {
        id: "card-5",
        title: "Finalize pricing tiers",
        details: "Confirm limits for each plan with finance and support.",
        priority: "High",
        assigneeId: "maya",
        progress: 0,
      },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    cards: [
      {
        id: "card-6",
        title: "Redesign onboarding flow",
        details: "Cut setup from six steps to three and add a sample project.",
        priority: "High",
        assigneeId: "liam",
        progress: 60,
      },
      {
        id: "card-7",
        title: "Improve dashboard load time",
        details: "Target under one second on a typical connection.",
        priority: "Medium",
        assigneeId: "omar",
        progress: 40,
      },
    ],
  },
  {
    id: "review",
    title: "Review",
    cards: [
      {
        id: "card-8",
        title: "Accessibility audit fixes",
        details: "Keyboard navigation and contrast issues from the latest audit.",
        priority: "Medium",
        assigneeId: "sofia",
        progress: 90,
      },
    ],
  },
  {
    id: "done",
    title: "Done",
    cards: [
      {
        id: "card-9",
        title: "Customer interviews",
        details: "Twelve interviews completed and the key themes summarized.",
        priority: "Low",
        assigneeId: "maya",
        progress: 100,
      },
      {
        id: "card-10",
        title: "Launch goals agreed",
        details: "Activation, retention and support volume targets signed off.",
        priority: "High",
        assigneeId: "liam",
        progress: 100,
      },
    ],
  },
];
