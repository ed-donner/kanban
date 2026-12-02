# Kanban

A single-board Kanban project manager with a focused, polished interface. Built as the Week 1 MVP for the Complete AI Coder Course.

The board has five renameable columns, cards with a title and details, add and delete, and drag and drop between columns. It opens with dummy data and keeps all state in the browser; there is no persistence, authentication, or extra functionality.

## Stack

Next.js 16 (App Router, client-rendered), React 19, Tailwind CSS 4, dnd-kit, and Lucide icons.

Tests use Vitest and Testing Library for units and components, and Playwright for integration.

## Run

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000.

## Test

```bash
cd frontend
npm test
npx playwright install chromium
npm run e2e
```

See the [development guide](docs/guides/development.md) for all commands and layout details.

## Architecture

```mermaid
graph LR
  Page[app/page.tsx] --> Board[Board client component]
  Data[lib/data.ts dummy board] --> Board
  Board --> Reducer[lib/board.ts reducer]
  Reducer --> Board
  Board --> Columns[Column, CardItem, AddCardForm]
  Columns --> Board
```

The board is a single client component backed by a `useReducer` state machine. Columns hold ordered card IDs; cards live in a lookup map. See the [project structure](docs/guides/development.md#project-structure) for the file map.

## Requirements

The canonical business requirements, technical constraints, palette, and coding standards live in [AGENTS.md](AGENTS.md).

## Documentation

- [Documentation index](docs/README.md)
- [Development guide](docs/guides/development.md)
- [Completed MVP plan](docs/history/MVP_PLAN.md)
