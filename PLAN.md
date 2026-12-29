# Kanban MVP Plan

Requirements are in `CLAUDE.md`. A phase is complete only when every box in it is checked.

## Decisions

| Area | Choice | Reason |
| --- | --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript | Latest stable; keep the TypeScript version `create-next-app` selects |
| Styling | Tailwind CSS 4 | Brand colors defined once as theme tokens |
| Drag and drop | `@hello-pangea/dnd` 18 | Built for column boards; includes animation and keyboard dragging |
| State | `useReducer` in the board component | One board and no persistence, so no state library is needed |
| Unit tests | Vitest and React Testing Library | Fast, well suited to a pure reducer |
| Integration tests | Playwright | Real browser dragging |

Behavior:

- Click a column title to rename it. Enter or blur saves, Escape cancels, a blank name keeps the old one.
- "Add card" opens a form inside the column. Title is required, details are optional, priority is Low, Medium (default) or High. New cards go to the bottom.
- Moving a card to another column asks for confirmation. Cancel or Escape puts it back where it was. Reordering within a column does not ask.
- The Team button opens the team list, where members can be added and removed. Removing asks for confirmation and unassigns their cards.
- Each card has one assignee or none, set on the card or when adding it.
- Each card has a progress slider from 0% to 100% in steps of 10. New cards start at 0%. Moving a card does not change its progress.
- The pencil icon opens a popup to edit a card's title and description. A blank title is not accepted.
- Delete asks for confirmation. Cancel or Escape keeps the card.
- Each card shows its priority as a colored label, which is also a dropdown to change it.
- Refreshing the page restores the dummy data.
- On narrow screens the board scrolls horizontally.

## Structure

```
frontend/
  src/app/          layout.tsx, page.tsx, globals.css
  src/components/   Board.tsx, Column.tsx, Card.tsx, PrioritySelect.tsx, ProgressSlider.tsx, AddCardForm.tsx, AssigneeSelect.tsx, Avatar.tsx, TeamDialog.tsx, EditCardDialog.tsx, ConfirmDialog.tsx, Modal.tsx
  src/lib/          board.ts (types and reducer), seed.ts (dummy data)
  e2e/              board.spec.ts
```

Unit tests sit beside the files they cover.

Board state is an ordered array of 5 columns, each holding an ordered array of cards. The reducer has six actions: `renameColumn`, `addCard`, `deleteCard`, `updateCard`, `unassignMember`, `moveCard`. The team is a separate list of members, and cards refer to them by id.

## Phase 1: Scaffolding

- [x] Next.js app created in `frontend`, with starter content removed
- [x] `.gitignore` covers dependencies, build output, test reports and env files
- [x] Vitest and Playwright configured, with `test` and `test:e2e` scripts
- [x] Lint and production build pass

## Phase 2: Board logic

- [x] Types, reducer and seed data written, with no UI dependency
- [x] Seed has 5 columns (Backlog, To Do, In Progress, Review, Done) and realistic cards with fixed ids
- [x] Unit tests cover rename, add and delete
- [x] Unit tests cover moves: within a column in both directions, across columns, and into an empty column
- [x] Unit tests confirm the previous state is not mutated
- [x] All unit tests pass

## Phase 3: Interface

- [x] Board opens with all 5 seeded columns
- [x] Rename, add, delete and drag work as described under Behavior
- [x] Colors follow the scheme: navy headings, purple submit buttons, blue links and focus, yellow accents, gray supporting text
- [x] Hover, focus, dragging, drop target and empty column states are all styled
- [x] Icon buttons have accessible labels, and every action works by keyboard
- [x] Component tests cover rename (save, cancel, blank), add (valid, blank title) and delete
- [x] All unit and component tests pass

## Phase 4: Integration testing

- [x] Playwright covers initial load, rename, add and delete
- [x] Playwright covers dragging within a column, across columns and into an empty column
- [x] Playwright covers moving a card by keyboard
- [x] No console errors, including hydration warnings, during the run
- [x] Screenshots reviewed at 1440px, 1024px and 390px wide, and visual defects fixed
- [x] Full suite passes against the production build

## Phase 5: Handover

- [x] Lint, build, unit tests and integration tests all pass in one final run
- [x] README has short run and test instructions
- [x] Server running at http://localhost:3000 and checked in a browser

## Phase 6: Priority and delete confirmation

- [x] Every card has a priority, chosen when it is added, shown on the card and changeable there
- [x] Deleting needs confirmation; Cancel and Escape keep the card
- [x] Both work by keyboard and are covered by component and Playwright tests
- [x] Lint, build and all tests pass, and screenshots are reviewed

## Phase 7: Move confirmation

- [x] Moving a card to another column, by mouse or keyboard, needs confirmation
- [x] Cancel and Escape return the card to its original position
- [x] Reordering within a column does not ask
- [x] Lint, build and all tests pass, and the Docker container is updated and tested

## Phase 8: Team and assignees

- [x] Team members can be added, and removed after confirmation
- [x] Any card can be assigned, reassigned and unassigned, by mouse or keyboard
- [x] Removing a member unassigns their cards
- [x] Lint, build and all tests pass, screenshots are reviewed, and the Docker container is updated and tested

## Phase 9: Progress

- [x] Every card shows its progress, and it can be changed on the card by mouse or keyboard
- [x] Using the slider never drags the card, and progress is kept when a card moves
- [x] Lint, build and all tests pass, screenshots are reviewed, and the Docker container is updated and tested

## Phase 10: Editing cards

- [x] A card's title and description can be edited, by mouse or keyboard
- [x] Cancel and Escape discard changes, and a blank title is rejected
- [x] Editing keeps the card's priority, assignee, progress and position
- [x] Lint, build and all tests pass, screenshots are reviewed, and the Docker container is updated and tested

## Out of scope

Persistence, user accounts, multiple boards, adding or removing columns, search, filter, archive.
