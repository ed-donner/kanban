import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { Board } from "./Board";

const column = (name: string) => within(screen.getByRole("region", { name }));

const card = (name: string) => within(screen.getByRole("group", { name }));

beforeEach(() => {
  render(<Board />);
});

it("shows the 5 seeded columns and their cards", () => {
  expect(screen.getAllByRole("region")).toHaveLength(5);
  expect(column("Review").getByText("Accessibility audit fixes")).toBeInTheDocument();
});

describe("renaming a column", () => {
  it.each([
    ["Enter saves", "Ideas{Enter}", "Ideas"],
    ["surrounding spaces are trimmed", "  Ideas  {Enter}", "Ideas"],
    ["Escape cancels", "Ideas{Escape}", "Backlog"],
    ["a blank name keeps the old one", "   {Enter}", "Backlog"],
  ])("%s", async (_, typed, expected) => {
    const input = column("Backlog").getByLabelText("Column title");
    await userEvent.clear(input);
    await userEvent.type(input, typed);
    expect(column(expected).getByLabelText("Column title")).toHaveValue(expected);
  });

  it("blur saves", async () => {
    const input = column("Backlog").getByLabelText("Column title");
    await userEvent.clear(input);
    await userEvent.type(input, "Ideas");
    await userEvent.tab();
    expect(column("Ideas").getByLabelText("Column title")).toHaveValue("Ideas");
  });
});

describe("adding a card", () => {
  const openForm = () =>
    userEvent.click(column("Review").getByRole("button", { name: "Add card" }));

  it("adds title and details to the bottom of the column and closes the form", async () => {
    await openForm();
    await userEvent.type(screen.getByLabelText("Card title"), "New task");
    await userEvent.type(screen.getByLabelText("Card details"), "Some details");
    await userEvent.click(column("Review").getByRole("button", { name: "Add card" }));

    const titles = column("Review").getAllByRole("heading", { level: 3 });
    expect(titles.map((title) => title.textContent)).toEqual([
      "Accessibility audit fixes",
      "New task",
    ]);
    expect(column("Review").getByText("Some details")).toBeInTheDocument();
    expect(column("Review").getByLabelText("2 cards")).toBeInTheDocument();
    expect(screen.queryByLabelText("Card title")).not.toBeInTheDocument();
  });

  it("accepts a card without details", async () => {
    await openForm();
    await userEvent.type(screen.getByLabelText("Card title"), "Title only{Enter}");
    expect(column("Review").getByText("Title only")).toBeInTheDocument();
  });

  it("defaults to medium priority", async () => {
    await openForm();
    await userEvent.type(screen.getByLabelText("Card title"), "Task{Enter}");
    expect(card("Task").getByLabelText("Priority")).toHaveValue("Medium");
  });

  it.each(["Low", "Medium", "High"])("adds a card with %s priority", async (priority) => {
    await openForm();
    await userEvent.click(screen.getByRole("radio", { name: priority }));
    await userEvent.type(screen.getByLabelText("Card title"), "Task{Enter}");
    expect(card("Task").getByLabelText("Priority")).toHaveValue(priority);
  });

  it.each(["{Enter}", "   {Enter}"])("rejects a blank title: '%s'", async (typed) => {
    await openForm();
    await userEvent.type(screen.getByLabelText("Card title"), typed);
    expect(column("Review").getAllByRole("heading", { level: 3 })).toHaveLength(1);
    expect(screen.getByLabelText("Card title")).toBeInTheDocument();
  });

  it("Escape closes the form without adding", async () => {
    await openForm();
    await userEvent.type(screen.getByLabelText("Card title"), "Discarded{Escape}");
    expect(screen.queryByLabelText("Card title")).not.toBeInTheDocument();
    expect(screen.queryByText("Discarded")).not.toBeInTheDocument();
  });
});

it("shows a priority on every seeded card", () => {
  expect(screen.getAllByRole("combobox", { name: "Priority" })).toHaveLength(10);
});

it.each(["Low", "High"])("changes a card's priority to %s", async (priority) => {
  const select = card("Accessibility audit fixes").getByLabelText("Priority");
  await userEvent.selectOptions(select, priority);
  expect(select).toHaveValue(priority);
  expect(card("Customer referral program").getByLabelText("Priority")).toHaveValue("Medium");
});

describe("deleting a card", () => {
  const title = "Accessibility audit fixes";

  beforeEach(async () => {
    await userEvent.click(screen.getByRole("button", { name: `Delete ${title}` }));
  });

  it("asks for confirmation and names the card", () => {
    const dialog = within(screen.getByRole("dialog", { name: "Delete card?" }));
    expect(dialog.getByText(title)).toBeInTheDocument();
    expect(column("Review").getByText(title)).toBeInTheDocument();
  });

  it("deletes after confirming and shows the empty state", async () => {
    await userEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.queryByText(title)).not.toBeInTheDocument();
    expect(column("Review").getByText("No cards yet")).toBeInTheDocument();
  });

  it("keeps the card after cancelling", async () => {
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(column("Review").getByText(title)).toBeInTheDocument();
  });
});

describe("team", () => {
  const cardTitle = "Accessibility audit fixes";
  const assignee = () => card(cardTitle).getByLabelText("Assignee");
  const openTeam = () => userEvent.click(screen.getByRole("button", { name: "Team" }));
  const memberNames = () =>
    within(screen.getByRole("dialog", { name: "Team" }))
      .queryAllByRole("button", { name: /^Remove / })
      .map((button) => button.getAttribute("aria-label")!.replace("Remove ", ""));

  it("assigns, reassigns and unassigns a card", async () => {
    expect(assignee()).toHaveDisplayValue("Sofia Rossi");
    await userEvent.selectOptions(assignee(), "Omar Haddad");
    expect(assignee()).toHaveDisplayValue("Omar Haddad");
    expect(card(cardTitle).getByText("OH")).toBeInTheDocument();
    await userEvent.selectOptions(assignee(), "Unassigned");
    expect(assignee()).toHaveDisplayValue("Unassigned");
  });

  it("adds a member who can then be assigned", async () => {
    await openTeam();
    await userEvent.type(screen.getByLabelText("Member name"), "  Ada Park  {Enter}");
    expect(memberNames()).toEqual([
      "Maya Chen",
      "Omar Haddad",
      "Sofia Rossi",
      "Liam Novak",
      "Ada Park",
    ]);
    expect(screen.getByLabelText("Member name")).toHaveValue("");
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    await userEvent.selectOptions(assignee(), "Ada Park");
    expect(assignee()).toHaveDisplayValue("Ada Park");
  });

  it("rejects a blank member name", async () => {
    await openTeam();
    await userEvent.type(screen.getByLabelText("Member name"), "   {Enter}");
    expect(memberNames()).toHaveLength(4);
  });

  it("removes a member after confirming and unassigns their cards", async () => {
    await openTeam();
    await userEvent.click(screen.getByRole("button", { name: "Remove Sofia Rossi" }));
    await userEvent.click(screen.getByRole("button", { name: "Remove" }));
    expect(memberNames()).toEqual(["Maya Chen", "Omar Haddad", "Liam Novak"]);
    expect(assignee()).toHaveDisplayValue("Unassigned");
    expect(within(assignee()).queryByText("Sofia Rossi")).not.toBeInTheDocument();
  });

  it("keeps a member when removal is cancelled", async () => {
    await openTeam();
    await userEvent.click(screen.getByRole("button", { name: "Remove Sofia Rossi" }));
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(memberNames()).toHaveLength(4);
    expect(assignee()).toHaveDisplayValue("Sofia Rossi");
  });

  it("shows an empty state when everyone is removed", async () => {
    await openTeam();
    for (const name of memberNames()) {
      await userEvent.click(screen.getByRole("button", { name: `Remove ${name}` }));
      await userEvent.click(screen.getByRole("button", { name: "Remove" }));
    }
    expect(screen.getByText("No team members yet")).toBeInTheDocument();
  });

  it("assigns a new card from the form", async () => {
    await userEvent.click(column("Review").getByRole("button", { name: "Add card" }));
    await userEvent.type(screen.getByLabelText("Card title"), "Task");
    await userEvent.selectOptions(screen.getByLabelText("Assign to"), "Liam Novak");
    await userEvent.click(column("Review").getByRole("button", { name: "Add card" }));
    expect(card("Task").getByLabelText("Assignee")).toHaveDisplayValue("Liam Novak");
  });
});

describe("progress", () => {
  it("shows and changes a card's progress", () => {
    const review = card("Accessibility audit fixes");
    expect(review.getByText("90%")).toBeInTheDocument();
    fireEvent.change(review.getByRole("slider", { name: "Progress" }), { target: { value: 30 } });
    expect(review.getByText("30%")).toBeInTheDocument();
    expect(card("Customer interviews").getByText("100%")).toBeInTheDocument();
  });

  it("starts new cards at 0%", async () => {
    await userEvent.click(column("Review").getByRole("button", { name: "Add card" }));
    await userEvent.type(screen.getByLabelText("Card title"), "Task{Enter}");
    expect(card("Task").getByText("0%")).toBeInTheDocument();
  });
});

describe("editing a card", () => {
  const title = "Accessibility audit fixes";
  const details = "Keyboard navigation and contrast issues from the latest audit.";
  const retype = async (label: string, text: string) => {
    await userEvent.clear(screen.getByLabelText(label));
    await userEvent.type(screen.getByLabelText(label), text);
  };

  beforeEach(async () => {
    await userEvent.click(screen.getByRole("button", { name: `Edit ${title}` }));
  });

  it("opens with the current title and description", () => {
    expect(screen.getByLabelText("Title")).toHaveValue(title);
    expect(screen.getByLabelText("Description")).toHaveValue(details);
  });

  it("saves both and keeps the card's other fields", async () => {
    await retype("Title", "  Audit fixes  ");
    await retype("Description", "New text");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.queryByText(title)).not.toBeInTheDocument();
    const edited = card("Audit fixes");
    expect(edited.getByText("New text")).toBeInTheDocument();
    expect(edited.getByText("90%")).toBeInTheDocument();
    expect(edited.getByLabelText("Priority")).toHaveValue("Medium");
    expect(edited.getByLabelText("Assignee")).toHaveDisplayValue("Sofia Rossi");
  });

  it("allows an empty description", async () => {
    await userEvent.clear(screen.getByLabelText("Description"));
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(card(title).queryByText(details)).not.toBeInTheDocument();
  });

  it("rejects a blank title", async () => {
    await retype("Title", "   {Enter}");
    expect(screen.getByRole("dialog", { name: "Edit card" })).toBeInTheDocument();
    expect(card(title).getByText(details)).toBeInTheDocument();
  });

  it("discards changes when cancelled", async () => {
    await retype("Title", "Discarded");
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.queryByText("Discarded")).not.toBeInTheDocument();
    expect(card(title).getByText(details)).toBeInTheDocument();
  });
});
