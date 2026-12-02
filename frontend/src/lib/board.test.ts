import { describe, expect, it } from "vitest";
import { boardReducer } from "./board";
import { initialBoard } from "./data";
import type { BoardData, Card } from "./types";

const card: Card = { id: "new-card", title: "New card", details: "Some details" };

function columnIds(board: BoardData, columnId: string) {
  return board.columns.find((column) => column.id === columnId)?.cardIds;
}

describe("boardReducer", () => {
  it("adds a card to the end of a column", () => {
    const next = boardReducer(initialBoard, { type: "addCard", columnId: "todo", card });

    expect(next.cards[card.id]).toEqual(card);
    expect(columnIds(next, "todo")).toEqual([...columnIds(initialBoard, "todo")!, card.id]);
    expect(initialBoard.cards[card.id]).toBeUndefined();
  });

  it("deletes a card from the board", () => {
    const next = boardReducer(initialBoard, { type: "deleteCard", cardId: "roadmap-q4" });

    expect(next.cards["roadmap-q4"]).toBeUndefined();
    expect(columnIds(next, "todo")).toEqual(["analytics-dashboard"]);
    expect(initialBoard.cards["roadmap-q4"]).toBeDefined();
  });

  it("renames a column and trims the title", () => {
    const next = boardReducer(initialBoard, {
      type: "renameColumn",
      columnId: "backlog",
      title: "  Ideas  ",
    });

    expect(next.columns[0].title).toBe("Ideas");
  });

  it("ignores an empty column title", () => {
    const next = boardReducer(initialBoard, {
      type: "renameColumn",
      columnId: "backlog",
      title: "   ",
    });

    expect(next).toBe(initialBoard);
  });

  it("moves a card to another column at an index", () => {
    const next = boardReducer(initialBoard, {
      type: "moveCard",
      cardId: "roadmap-q4",
      toColumnId: "done",
      toIndex: 0,
    });

    expect(columnIds(next, "done")).toEqual(["roadmap-q4", "launch-site"]);
    expect(columnIds(next, "todo")).toEqual(["analytics-dashboard"]);
  });

  it("appends a card when the index is past the end of the column", () => {
    const next = boardReducer(initialBoard, {
      type: "moveCard",
      cardId: "roadmap-q4",
      toColumnId: "done",
      toIndex: 99,
    });

    expect(columnIds(next, "done")).toEqual(["launch-site", "roadmap-q4"]);
  });

  it("reorders a card within its column", () => {
    const next = boardReducer(initialBoard, {
      type: "moveCard",
      cardId: "research-onboarding",
      toColumnId: "backlog",
      toIndex: 1,
    });

    expect(columnIds(next, "backlog")).toEqual(["design-tokens", "research-onboarding"]);
  });

  it("ignores cards and columns that do not exist", () => {
    const missingCard = boardReducer(initialBoard, {
      type: "moveCard",
      cardId: "nope",
      toColumnId: "done",
      toIndex: 0,
    });
    const missingColumn = boardReducer(initialBoard, {
      type: "moveCard",
      cardId: "roadmap-q4",
      toColumnId: "nope",
      toIndex: 0,
    });

    expect(missingCard).toBe(initialBoard);
    expect(missingColumn).toBe(initialBoard);
  });
});
