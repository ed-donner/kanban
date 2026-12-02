import { expect, test, type Page } from "@playwright/test";

const columns = [
  { id: "backlog", title: "Backlog" },
  { id: "todo", title: "To Do" },
  { id: "in-progress", title: "In Progress" },
  { id: "review", title: "In Review" },
  { id: "done", title: "Done" },
];

async function dragCard(page: Page, handleName: string, targetTestId: string) {
  const handle = page.getByRole("button", { name: handleName });
  const target = page.getByTestId(targetTestId);
  const source = await handle.boundingBox();
  const destination = await target.boundingBox();
  if (!source || !destination) throw new Error("Card or column is not visible");

  await page.mouse.move(source.x + source.width / 2, source.y + source.height / 2);
  await page.mouse.down();
  await page.mouse.move(source.x + source.width / 2 + 12, source.y + source.height / 2 + 12, {
    steps: 6,
  });
  await page.waitForTimeout(150);
  await page.mouse.move(destination.x + destination.width / 2, destination.y + destination.height / 2, {
    steps: 24,
  });
  await page.waitForTimeout(150);
  await page.mouse.up();
  await page.waitForTimeout(200);
}

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("loads a single board with five columns and dummy cards", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1, name: "Product Board" })).toBeVisible();

  for (const column of columns) {
    const region = page.getByTestId(`column-${column.id}`);
    await expect(region).toBeVisible();
    await expect(region.getByRole("heading", { level: 2, name: column.title })).toBeVisible();
  }

  await expect(page.getByText("Draft the Q4 roadmap")).toBeVisible();
  await expect(page.getByTestId("card-total")).toHaveText("8 cards");
});

test("adds a card to a column", async ({ page }) => {
  const todo = page.getByTestId("column-todo");

  await todo.getByRole("button", { name: "Add a card" }).click();
  await todo.getByLabel("Card title").fill("Plan the offsite");
  await todo.getByLabel("Card details").fill("Book the venue and send invites.");
  await todo.getByRole("button", { name: "Add card", exact: true }).click();

  await expect(todo.getByText("Plan the offsite")).toBeVisible();
  await expect(todo.getByTestId("column-count-todo")).toHaveText("3");
  await expect(page.getByTestId("card-total")).toHaveText("9 cards");
});

test("deletes a card", async ({ page }) => {
  await page.getByRole("button", { name: "Delete Draft the Q4 roadmap" }).click();

  await expect(page.getByText("Draft the Q4 roadmap")).toHaveCount(0);
  await expect(page.getByTestId("card-total")).toHaveText("7 cards");
});

test("renames a column", async ({ page }) => {
  await page.getByRole("button", { name: "Backlog" }).click();
  const input = page.getByRole("textbox", { name: "Rename Backlog column" });
  await input.fill("Ideas");
  await input.press("Enter");

  await expect(page.getByRole("heading", { level: 2, name: "Ideas" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Backlog" })).toHaveCount(0);
});

test("drags a card into another column", async ({ page }) => {
  await dragCard(page, "Drag Draft the Q4 roadmap", "column-in-progress");

  const inProgress = page.getByTestId("column-in-progress");
  await expect(inProgress.getByText("Draft the Q4 roadmap")).toBeVisible();
  await expect(page.getByTestId("column-count-in-progress")).toHaveText("3");
  await expect(page.getByTestId("column-count-todo")).toHaveText("1");
  await expect(page.getByTestId("card-total")).toHaveText("8 cards");
});
