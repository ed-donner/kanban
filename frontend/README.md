# Kanban Board

A single-board Kanban app. Changes are not saved; refreshing restores the sample data.

```
npm install
npm run dev
```

Open http://localhost:3000.

## Docker

```
docker compose up -d --build
```

Open http://localhost:8080. Stop it with `docker compose down`.

## Tests

```
npm test
npx playwright install chromium
npm run test:e2e
```
