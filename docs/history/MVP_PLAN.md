> **Status:** Completed and non-normative. This is the historical build plan for the
> MVP; see [the documentation index](../README.md) for current material.

# Kanban MVP Plan

## Phase 1 - Scaffolding

- [x] Next.js (App Router, TypeScript, Tailwind, client-rendered) created in `frontend`
- [x] Root `.gitignore` covers Node/Next artifacts, env files, test output
- [x] Required libraries installed: `@dnd-kit` (drag and drop), `vitest` + Testing Library (unit), `playwright` (integration)
- [x] Server builds and renders the board

## Phase 2 - Board feature

- [x] Single board with fixed five columns, populated with dummy data
- [x] Column titles are editable in place (rename)
- [x] Cards show title and details only
- [x] Add a card to any column (title + details)
- [x] Delete a card
- [x] Drag and drop moves cards between columns and reorders within a column
- [x] UI follows the required palette and feels polished and professional
- [x] No persistence, no user management, no extra features

## Phase 3 - Unit tests

- [x] Reducer tests: add card, delete card, rename column, move card (within/between columns)
- [x] Component tests: renders columns and dummy cards, add card flow, delete card, rename column
- [x] `npm test` passes (12 tests)

## Phase 4 - Integration tests (Playwright)

- [x] Board loads with five columns and dummy cards
- [x] Add card, delete card, rename column, drag card across columns
- [x] `npm run e2e` passes against a production build (5 tests)

## Phase 5 - Delivery

- [x] Production build succeeds with no type or lint errors
- [x] Dev server running and ready for the user
- [x] README updated with run/test commands
