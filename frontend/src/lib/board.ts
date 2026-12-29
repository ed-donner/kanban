export const priorities = ["Low", "Medium", "High"] as const;
export type Priority = (typeof priorities)[number];

export type Member = { id: string; name: string };
export type Card = {
  id: string;
  title: string;
  details: string;
  priority: Priority;
  assigneeId: string | null;
  progress: number;
};
export type CardChanges = Partial<Omit<Card, "id">>;
export type Column = { id: string; title: string; cards: Card[] };
export type CardPosition = { columnId: string; index: number };

export type BoardAction =
  | { type: "renameColumn"; columnId: string; title: string }
  | { type: "addCard"; columnId: string; card: Card }
  | { type: "deleteCard"; cardId: string }
  | { type: "updateCard"; cardId: string; changes: CardChanges }
  | { type: "unassignMember"; memberId: string }
  | { type: "moveCard"; from: CardPosition; to: CardPosition };

export function boardReducer(columns: Column[], action: BoardAction): Column[] {
  switch (action.type) {
    case "renameColumn":
      return columns.map((column) =>
        column.id === action.columnId ? { ...column, title: action.title } : column,
      );
    case "addCard":
      return columns.map((column) =>
        column.id === action.columnId
          ? { ...column, cards: [...column.cards, action.card] }
          : column,
      );
    case "deleteCard":
      return columns.map((column) => ({
        ...column,
        cards: column.cards.filter((card) => card.id !== action.cardId),
      }));
    case "updateCard":
      return columns.map((column) => ({
        ...column,
        cards: column.cards.map((card) =>
          card.id === action.cardId ? { ...card, ...action.changes } : card,
        ),
      }));
    case "unassignMember":
      return columns.map((column) => ({
        ...column,
        cards: column.cards.map((card) =>
          card.assigneeId === action.memberId ? { ...card, assigneeId: null } : card,
        ),
      }));
    case "moveCard": {
      const { from, to } = action;
      const next = columns.map((column) => ({ ...column, cards: [...column.cards] }));
      const source = next.find((column) => column.id === from.columnId)!;
      const target = next.find((column) => column.id === to.columnId)!;
      const [card] = source.cards.splice(from.index, 1);
      target.cards.splice(to.index, 0, card);
      return next;
    }
  }
}
