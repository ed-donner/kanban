# Development guide

How to set up, run, test, and navigate the Kanban frontend.

## Prerequisites

- Node.js 24 or newer (tested with v24.23.0)
- npm 11 (tested with v11.21.3)
- Chromium installed for Playwright: `npx playwright install chromium`

## Setup and run

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000. The board is client-rendered and starts with the dummy board in `src/lib/data.ts`.

The app has no backend or persistence. Refreshing the page resets the board to the dummy data.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server on port 3000 |
| `npm run build` | Create the production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run unit and component tests once |
| `npm run test:watch` | Run unit and component tests in watch mode |
| `npm run e2e` | Run Playwright integration tests |

## Tests

Unit and component tests use Vitest, jsdom, and Testing Library.

- `src/lib/board.test.ts` covers the reducer: add, delete, rename, move within a column, move between columns, and invalid input.
- `src/components/Board.test.tsx` covers rendering, add, delete, and rename through the real components.

Playwright tests live in `e2e/board.spec.ts` and cover the loaded board, add, delete, rename, and drag and drop. `playwright.config.ts` starts `npm run build && npm start` on port 3000 unless a server is already running, so run the suite from a clean server state to exercise the production build.

## Project structure

```text
frontend/
├── src/app/            Next.js App Router entry, layout, global theme
├── src/components/     Board, Column, CardItem, AddCardForm, ColumnTitle
├── src/lib/            Types, dummy data, board reducer
├── e2e/                Playwright integration tests
├── vitest.setup.ts     Testing Library setup and jsdom shims
├── vitest.config.mts   Unit test configuration
└── playwright.config.ts
```

`Board` owns the `useReducer` state and the dnd-kit context. `Column` owns droppable and sortable contexts. `CardItem` and `ColumnTitle` keep their interaction state local.

## Changing behavior

1. Update the reducer in `src/lib/board.ts` and its tests first.
2. Update the components and component tests.
3. Update `e2e/board.spec.ts` for user-visible flows.
4. Run `npm test`, `npm run lint`, `npm run build`, and `npm run e2e`.
