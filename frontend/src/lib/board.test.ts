import { describe, expect, it } from "vitest";
import { boardReducer, type BoardAction, type Column } from "./board";
import { seedColumns, seedMembers } from "./seed";

const card = (id: string) => ({ id, title: `Card ${id}`, details: "", priority: "Medium" as const, assigneeId: null, progress: 0 });

const board: Column[] = [
  { id: "one", title: "One", cards: [card("a"), card("b"), card("c")] },
  { id: "two", title: "Two", cards: [card("d"), card("e")] },
  { id: "empty", title: "Empty", cards: [] },
];

const ids = (columns: Column[]) => columns.map((column) => column.cards.map(({ id }) => id));

const move = (from: [string, number], to: [string, number]): BoardAction => ({
  type: "moveCard",
  from: { columnId: from[0], index: from[1] },
  to: { columnId: to[0], index: to[1] },
});

describe("boardReducer", () => {
  it("renames only the chosen column", () => {
    const next = boardReducer(board, { type: "renameColumn", columnId: "two", title: "New" });
    expect(next.map(({ title }) => title)).toEqual(["One", "New", "Empty"]);
    expect(ids(next)).toEqual(ids(board));
  });

  it("adds a card to the bottom of the chosen column", () => {
    const next = boardReducer(board, { type: "addCard", columnId: "two", card: card("x") });
    expect(ids(next)).toEqual([["a", "b", "c"], ["d", "e", "x"], []]);
  });

  it("deletes only the chosen card", () => {
    const next = boardReducer(board, { type: "deleteCard", cardId: "b" });
    expect(ids(next)).toEqual([["a", "c"], ["d", "e"], []]);
  });

  it("sets the priority of only the chosen card", () => {
    const next = boardReducer(board, {
      type: "updateCard",
      cardId: "b",
      changes: { priority: "High" },
    });
    expect(next[0].cards.map(({ priority }) => priority)).toEqual(["Medium", "High", "Medium"]);
    expect(next.slice(1)).toEqual(board.slice(1));
  });

  it.each([
    ["down within a column", move(["one", 0], ["one", 2]), [["b", "c", "a"], ["d", "e"], []]],
    ["up within a column", move(["one", 2], ["one", 0]), [["c", "a", "b"], ["d", "e"], []]],
    ["to the same place", move(["one", 1], ["one", 1]), [["a", "b", "c"], ["d", "e"], []]],
    ["to the middle of another column", move(["one", 0], ["two", 1]), [["b", "c"], ["d", "a", "e"], []]],
    ["to the end of another column", move(["one", 1], ["two", 2]), [["a", "c"], ["d", "e", "b"], []]],
    ["into an empty column", move(["two", 0], ["empty", 0]), [["a", "b", "c"], ["e"], ["d"]]],
  ])("moves a card %s", (_, action, expected) => {
    expect(ids(boardReducer(board, action))).toEqual(expected);
  });

  it("assigns only the chosen card, and unassigns a member everywhere", () => {
    const assign = (columns: Column[], cardId: string, assigneeId: string | null) =>
      boardReducer(columns, { type: "updateCard", cardId, changes: { assigneeId } });
    const assignees = (columns: Column[]) =>
      columns.flatMap(({ cards }) => cards.map(({ assigneeId }) => assigneeId));

    const assigned = assign(assign(assign(board, "a", "m1"), "c", "m2"), "d", "m1");
    expect(assignees(assigned)).toEqual(["m1", null, "m2", "m1", null]);
    expect(assignees(assign(assigned, "a", null))).toEqual([null, null, "m2", "m1", null]);
    expect(assignees(boardReducer(assigned, { type: "unassignMember", memberId: "m1" }))).toEqual([
      null,
      null,
      "m2",
      null,
      null,
    ]);
  });

  it("sets the progress of only the chosen card", () => {
    const next = boardReducer(board, {
      type: "updateCard",
      cardId: "b",
      changes: { progress: 70 },
    });
    expect(next[0].cards.map(({ progress }) => progress)).toEqual([0, 70, 0]);
    expect(next.slice(1)).toEqual(board.slice(1));
  });

  it("restores the board when a move is reversed", () => {
    const moved = boardReducer(board, move(["one", 1], ["two", 0]));
    expect(boardReducer(moved, move(["two", 0], ["one", 1]))).toEqual(board);
  });

  it.each<BoardAction>([
    { type: "renameColumn", columnId: "one", title: "New" },
    { type: "addCard", columnId: "one", card: card("x") },
    { type: "deleteCard", cardId: "a" },
    { type: "updateCard", cardId: "a", changes: { priority: "High" } },
    { type: "unassignMember", memberId: "m1" },
    move(["one", 0], ["two", 0]),
  ])("does not mutate the previous state: $type", (action) => {
    const before = structuredClone(board);
    boardReducer(board, action);
    expect(board).toEqual(before);
  });
});

describe("seed data", () => {
  it("assigns cards only to people on the team", () => {
    const memberIds = seedMembers.map(({ id }) => id);
    for (const { assigneeId } of seedColumns.flatMap(({ cards }) => cards)) {
      expect([null, ...memberIds]).toContain(assigneeId);
    }
  });

  it("has the 5 expected columns and unique card ids", () => {
    expect(seedColumns.map(({ title }) => title)).toEqual([
      "Backlog",
      "To Do",
      "In Progress",
      "Review",
      "Done",
    ]);
    const cardIds = ids(seedColumns).flat();
    expect(cardIds.length).toBeGreaterThan(0);
    expect(new Set(cardIds).size).toBe(cardIds.length);
  });
});
