import { expect, test as base, type Locator, type Page } from "@playwright/test";

const test = base.extend<{ board: Page }>({
  board: async ({ page }, runTest) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (["error", "warning"].includes(message.type())) errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await runTest(page);
    expect(errors).toEqual([]);
  },
});

const column = (page: Page, name: string) => page.getByRole("region", { name, exact: true });
const cardTitles = (page: Page, name: string) =>
  column(page, name).getByRole("heading", { level: 3 });
const card = (page: Page, name: string) => page.getByRole("group", { name, exact: true });

async function deleteCard(page: Page, title: string) {
  await page.getByRole("button", { name: `Delete ${title}` }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Delete" }).click();
}

async function confirmMove(page: Page) {
  await page.getByRole("dialog", { name: "Move card?" }).getByRole("button", { name: "Move" }).click();
  await expect(page.locator("dialog")).toHaveCount(0);
}

async function drag(page: Page, source: Locator, target: Locator, targetY = 0.5) {
  const from = (await source.boundingBox())!;
  const to = (await target.boundingBox())!;
  const startX = from.x + 40;
  const startY = from.y + from.height / 2;
  await page.mouse.move(startX, startY);
  await page.mouse.down();
  await page.mouse.move(startX + 10, startY + 10, { steps: 3 });
  await page.mouse.move(to.x + 50, to.y + to.height * targetY, { steps: 20 });
  await page.mouse.up();
}

test("loads the seeded board", async ({ board }) => {
  await expect(board).toHaveTitle("Kanban Board");
  await expect(board.getByRole("region")).toHaveCount(5);
  await expect(board.getByRole("heading", { level: 3 })).toHaveCount(10);
});

test("renames a column", async ({ board }) => {
  await column(board, "Backlog").getByLabel("Column title").fill("Ideas");
  await board.keyboard.press("Enter");
  await expect(column(board, "Ideas").getByLabel("Column title")).toHaveValue("Ideas");
});

test("cancels a rename with Escape", async ({ board }) => {
  const input = column(board, "Backlog").getByLabel("Column title");
  await input.fill("Ideas");
  await input.press("Escape");
  await expect(column(board, "Backlog").getByLabel("Column title")).toHaveValue("Backlog");
});

test("adds a card, then drags and deletes it", async ({ board }) => {
  const todo = column(board, "To Do");
  await todo.getByRole("button", { name: "Add card" }).click();
  await todo.getByLabel("Card title").fill("Book venue");
  await todo.getByLabel("Card details").fill("Seats for fifty");
  await todo.getByText("High", { exact: true }).click();
  await todo.getByRole("button", { name: "Add card" }).click();
  await expect(cardTitles(board, "To Do").last()).toHaveText("Book venue");

  await drag(board, card(board, "Book venue"), card(board, "Accessibility audit fixes"));
  await confirmMove(board);
  await expect(cardTitles(board, "Review")).toContainText(["Book venue"]);
  await expect(cardTitles(board, "To Do")).toHaveCount(2);
  await expect(card(board, "Book venue").getByLabel("Priority")).toHaveValue("High");

  await deleteCard(board, "Book venue");
  await expect(board.getByText("Book venue")).toHaveCount(0);
});

test("reorders a card within a column", async ({ board }) => {
  await drag(
    board,
    card(board, "Customer referral program"),
    card(board, "Partner integrations shortlist"),
    0.9,
  );
  await expect(cardTitles(board, "Backlog")).toHaveText([
    "Localize the marketing site",
    "Partner integrations shortlist",
    "Customer referral program",
  ]);
  await expect(board.locator("dialog")).toHaveCount(0);
});

test("moves a card to another column", async ({ board }) => {
  await drag(board, card(board, "Draft launch announcement"), card(board, "Customer interviews"));
  await confirmMove(board);
  await expect(cardTitles(board, "To Do")).toHaveText(["Finalize pricing tiers"]);
  await expect(cardTitles(board, "Done")).toHaveCount(3);
  await expect(cardTitles(board, "Done")).toContainText(["Draft launch announcement"]);
});

test("moves a card into an empty column", async ({ board }) => {
  await deleteCard(board, "Accessibility audit fixes");
  const empty = column(board, "Review").getByText("No cards yet");
  await expect(empty).toBeVisible();
  await drag(board, card(board, "Redesign onboarding flow"), empty);
  await confirmMove(board);
  await expect(cardTitles(board, "Review")).toHaveText(["Redesign onboarding flow"]);
  await expect(cardTitles(board, "In Progress")).toHaveText(["Improve dashboard load time"]);
});

test("leaves the board unchanged when dropped outside a column", async ({ board }) => {
  await drag(board, card(board, "Customer referral program"), board.getByRole("heading", { level: 1 }));
  await expect(cardTitles(board, "Backlog").first()).toHaveText("Customer referral program");
  await expect(cardTitles(board, "Backlog")).toHaveCount(3);
});

test("moves a card by keyboard", async ({ board }) => {
  const source = card(board, "Accessibility audit fixes");
  await source.focus();
  await board.keyboard.press("Space");
  await expect(board.getByText(/You have lifted an item/)).toBeAttached();
  await board.keyboard.press("ArrowRight");
  await expect(board.getByText(/You have moved the item/)).toBeAttached();
  await board.keyboard.press("Space");
  await confirmMove(board);
  await expect(cardTitles(board, "Review")).toHaveCount(0);
  await expect(cardTitles(board, "Done")).toHaveCount(3);
});

test("restores the seeded board on refresh", async ({ board }) => {
  await deleteCard(board, "Customer interviews");
  await expect(cardTitles(board, "Done")).toHaveCount(1);
  await board.reload();
  await expect(cardTitles(board, "Done")).toHaveCount(2);
});

test("adds and deletes cards by keyboard", async ({ board }) => {
  await column(board, "Review").getByRole("button", { name: "Add card" }).focus();
  await board.keyboard.press("Enter");
  await board.keyboard.type("Typed card");
  await board.keyboard.press("Enter");
  await expect(cardTitles(board, "Review")).toHaveText(["Accessibility audit fixes", "Typed card"]);

  await board.getByRole("button", { name: "Delete Typed card" }).focus();
  await board.keyboard.press("Space");
  await board.keyboard.press("Tab");
  await board.keyboard.press("Enter");
  await board.getByRole("button", { name: "Delete Accessibility audit fixes" }).focus();
  await board.keyboard.press("Enter");
  await board.keyboard.press("Tab");
  await board.keyboard.press("Enter");
  await expect(cardTitles(board, "Review")).toHaveCount(0);
});

test("keeps the card when deletion is cancelled", async ({ board }) => {
  const trash = board.getByRole("button", { name: "Delete Customer interviews" });
  const dialog = board.locator("dialog");
  const cancel = dialog.getByRole("button", { name: "Cancel" });

  await trash.click();
  await expect(cancel).toBeFocused();
  await cancel.click();
  await expect(dialog).toHaveCount(0);
  await expect(trash).toBeFocused();

  await board.keyboard.press("Enter");
  await expect(cancel).toBeFocused();
  await board.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(trash).toBeFocused();
  await expect(cardTitles(board, "Done")).toHaveCount(2);
});

for (const action of ["Edit", "Delete"]) {
  test(`does not drag a card from its ${action.toLowerCase()} icon`, async ({ board }) => {
    const icon = (await board
      .getByRole("button", { name: `${action} Customer interviews` })
      .locator("svg")
      .boundingBox())!;
    const target = (await card(board, "Accessibility audit fixes").boundingBox())!;
    await board.mouse.move(icon.x + icon.width / 2, icon.y + icon.height / 2);
    await board.mouse.down();
    await board.mouse.move(target.x + 50, target.y + 50, { steps: 20 });
    await expect(board.getByText(/You have lifted an item/)).toHaveCount(0);
    await board.mouse.up();
    await expect(cardTitles(board, "Done")).toHaveCount(2);
  });
}

test("chooses a priority by keyboard", async ({ board }) => {
  const review = column(board, "Review");
  await review.getByRole("button", { name: "Add card" }).click();
  await review.getByLabel("Card title").fill("Urgent fix");
  await review.getByRole("radio", { name: "Medium" }).focus();
  await board.keyboard.press("ArrowRight");
  await board.keyboard.press("Enter");
  await expect(card(board, "Urgent fix").getByLabel("Priority")).toHaveValue("High");
});

test("changes a card's priority and keeps it after a move", async ({ board }) => {
  const priority = card(board, "Accessibility audit fixes").getByLabel("Priority");
  await expect(priority).toHaveValue("Medium");
  await priority.selectOption("High");
  await expect(priority).toHaveValue("High");

  await drag(board, card(board, "Accessibility audit fixes"), card(board, "Customer interviews"));
  await confirmMove(board);
  await expect(cardTitles(board, "Done")).toContainText(["Accessibility audit fixes"]);
  await expect(priority).toHaveValue("High");
});

test("changes a card's priority by keyboard without lifting the card", async ({ board }) => {
  const priority = card(board, "Accessibility audit fixes").getByLabel("Priority");
  await priority.focus();
  await board.keyboard.type("Low");
  await expect(priority).toHaveValue("Low");
  await expect(board.getByText(/You have lifted an item/)).toHaveCount(0);
});

for (const cancelWith of ["Cancel", "Escape"]) {
  test(`returns a card to its original place when a move is cancelled with ${cancelWith}`, async ({
    board,
  }) => {
    const before = await cardTitles(board, "Backlog").allTextContents();
    await drag(
      board,
      card(board, "Localize the marketing site"),
      card(board, "Customer interviews"),
    );

    const dialog = board.getByRole("dialog", { name: "Move card?" });
    await expect(dialog).toContainText(
      "Localize the marketing site will move from Backlog to Done.",
    );
    if (cancelWith === "Cancel") await dialog.getByRole("button", { name: "Cancel" }).click();
    else await board.keyboard.press("Escape");

    await expect(board.locator("dialog")).toHaveCount(0);
    await expect(cardTitles(board, "Backlog")).toHaveText(before);
    await expect(cardTitles(board, "Done")).toHaveCount(2);
  });
}

test("manages the team and assigns a new member, who stays assigned after a move", async ({
  board,
}) => {
  const openTeam = board.getByRole("button", { name: "Team", exact: true });
  const team = board.getByRole("dialog", { name: "Team" });
  const assignee = card(board, "Accessibility audit fixes").getByLabel("Assignee");

  await openTeam.click();
  await expect(team.getByLabel("Member name")).toBeFocused();
  await board.keyboard.type("Ada Park");
  await board.keyboard.press("Enter");
  await expect(team.getByRole("listitem")).toHaveCount(5);
  await team.getByRole("button", { name: "Close" }).click();
  await expect(openTeam).toBeFocused();

  await assignee.selectOption("Ada Park");
  await drag(board, card(board, "Accessibility audit fixes"), card(board, "Customer interviews"));
  await confirmMove(board);
  await expect(assignee.locator("option:checked")).toHaveText("Ada Park");

  await openTeam.click();
  await team.getByRole("button", { name: "Remove Ada Park" }).click();
  await board.getByRole("button", { name: "Remove", exact: true }).click();
  await expect(team.getByRole("listitem")).toHaveCount(4);
  await board.keyboard.press("Escape");
  await expect(board.locator("dialog")).toHaveCount(0);
  await expect(assignee).toHaveValue("");
});

test("Escape cancels removing a member but keeps the team list open", async ({ board }) => {
  await board.getByRole("button", { name: "Team", exact: true }).click();
  await board.getByRole("button", { name: "Remove Maya Chen" }).click();
  const confirm = board.getByRole("dialog", { name: "Remove team member?" });
  await expect(confirm).toBeVisible();
  await board.keyboard.press("Escape");
  await expect(confirm).toHaveCount(0);
  await expect(board.getByRole("dialog", { name: "Team" }).getByRole("listitem")).toHaveCount(4);
});

test("changes the assignee by keyboard without lifting the card", async ({ board }) => {
  const assignee = card(board, "Accessibility audit fixes").getByLabel("Assignee");
  await assignee.focus();
  await board.keyboard.type("Omar");
  await expect(assignee).toHaveValue("omar");
  await expect(board.getByText(/You have lifted an item/)).toHaveCount(0);
});

test("changes progress by mouse and keyboard without lifting the card", async ({ board }) => {
  const source = card(board, "Accessibility audit fixes");
  const slider = source.getByLabel("Progress");
  await expect(source.getByText("90%")).toBeVisible();

  const box = (await slider.boundingBox())!;
  await board.mouse.move(box.x + box.width * 0.9, box.y + box.height / 2);
  await board.mouse.down();
  await board.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 10 });
  await board.mouse.up();
  await expect(source.getByText("50%")).toBeVisible();

  await slider.press("ArrowRight");
  await expect(source.getByText("60%")).toBeVisible();
  await expect(board.getByText(/You have lifted an item/)).toHaveCount(0);
  await expect(cardTitles(board, "Review")).toHaveCount(1);
});

test("keeps progress when a card moves", async ({ board }) => {
  const source = card(board, "Redesign onboarding flow");
  await source.getByLabel("Progress").press("ArrowRight");
  await drag(board, source, card(board, "Accessibility audit fixes"));
  await confirmMove(board);
  await expect(cardTitles(board, "Review")).toHaveCount(2);
  await expect(source.getByText("70%")).toBeVisible();
});

test("edits a card by keyboard and cancels with Escape", async ({ board }) => {
  const dialog = board.getByRole("dialog", { name: "Edit card" });
  await board.getByRole("button", { name: "Edit Accessibility audit fixes" }).focus();
  await board.keyboard.press("Enter");
  await expect(dialog.getByLabel("Title")).toBeFocused();
  await dialog.getByLabel("Title").fill("Audit fixes");
  await dialog.getByLabel("Description").fill("First line\nSecond line");
  await dialog.getByLabel("Title").press("Enter");
  await expect(board.locator("dialog")).toHaveCount(0);
  await expect(cardTitles(board, "Review")).toHaveText(["Audit fixes"]);
  await expect(card(board, "Audit fixes").getByText("First line")).toContainText("Second line");

  const edit = board.getByRole("button", { name: "Edit Audit fixes" });
  await expect(edit).toBeFocused();
  await edit.click();
  await dialog.getByLabel("Title").fill("Discarded");
  await board.keyboard.press("Escape");
  await expect(board.locator("dialog")).toHaveCount(0);
  await expect(cardTitles(board, "Review")).toHaveText(["Audit fixes"]);
});
