import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://localhost:3100";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  use: { ...devices["Desktop Chrome"], baseURL, viewport: { width: 1440, height: 900 } },
  webServer: {
    command: "npm run build && npm start",
    env: { PORT: "3100" },
    url: baseURL,
    timeout: 120_000,
  },
});
