import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Board } from "./Board";

describe("Board", () => {
  it("renders five columns with the dummy cards", () => {
    render(<Board />);

    for (const title of ["Backlog", "To Do", "In Progress", "In Review", "Done"]) {
      expect(screen.getByRole("heading", { level: 2, name: title })).toBeInTheDocument();
    }

    expect(screen.getByText("Draft the Q4 roadmap")).toBeInTheDocument();
    expect(screen.getByTestId("card-total")).toHaveTextContent("8 cards");
  });

  it("adds a card to a column", async () => {
    const user = userEvent.setup();
    render(<Board />);

    const column = screen.getByTestId("column-todo");
    await user.click(within(column).getByRole("button", { name: "Add a card" }));
    await user.type(within(column).getByLabelText("Card title"), "Plan the offsite");
    await user.type(within(column).getByLabelText("Card details"), "Book the venue");
    await user.click(within(column).getByRole("button", { name: "Add card" }));

    expect(within(column).getByText("Plan the offsite")).toBeInTheDocument();
    expect(within(column).getByTestId("column-count-todo")).toHaveTextContent("3");
    expect(screen.getByTestId("card-total")).toHaveTextContent("9 cards");
  });

  it("deletes a card", async () => {
    const user = userEvent.setup();
    render(<Board />);

    await user.click(screen.getByRole("button", { name: "Delete Draft the Q4 roadmap" }));

    expect(screen.queryByText("Draft the Q4 roadmap")).not.toBeInTheDocument();
    expect(screen.getByTestId("card-total")).toHaveTextContent("7 cards");
  });

  it("renames a column", async () => {
    const user = userEvent.setup();
    render(<Board />);

    await user.click(screen.getByRole("button", { name: "Backlog" }));
    const input = screen.getByLabelText("Rename Backlog column");
    await user.clear(input);
    await user.type(input, "Ideas{Enter}");

    expect(screen.getByRole("heading", { level: 2, name: "Ideas" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 2, name: "Backlog" })).not.toBeInTheDocument();
  });
});
