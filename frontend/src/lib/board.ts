import type { BoardData, Card } from "./types";

export type BoardAction =
  | { type: "addCard"; columnId: string; card: Card }
  | { type: "deleteCard"; cardId: string }
  | { type: "renameColumn"; columnId: string; title: string }
  | { type: "moveCard"; cardId: string; toColumnId: string; toIndex: number };

export function boardReducer(board: BoardData, action: BoardAction): BoardData {
  switch (action.type) {
    case "addCard": {
      return {
        cards: { ...board.cards, [action.card.id]: action.card },
        columns: board.columns.map((column) =>
          column.id === action.columnId
            ? { ...column, cardIds: [...column.cardIds, action.card.id] }
            : column,
        ),
      };
    }

    case "deleteCard": {
      const cards = { ...board.cards };
      delete cards[action.cardId];

      return {
        cards,
        columns: board.columns.map((column) => ({
          ...column,
          cardIds: column.cardIds.filter((id) => id !== action.cardId),
        })),
      };
    }

    case "renameColumn": {
      const title = action.title.trim();
      if (!title) return board;

      return {
        ...board,
        columns: board.columns.map((column) =>
          column.id === action.columnId ? { ...column, title } : column,
        ),
      };
    }

    case "moveCard": {
      const from = board.columns.find((column) => column.cardIds.includes(action.cardId));
      const to = board.columns.find((column) => column.id === action.toColumnId);
      if (!from || !to) return board;

      const columns = board.columns.map((column) => {
        const withoutCard = column.cardIds.filter((id) => id !== action.cardId);

        if (column.id === from.id && column.id === to.id) {
          withoutCard.splice(Math.min(action.toIndex, withoutCard.length), 0, action.cardId);
          return { ...column, cardIds: withoutCard };
        }

        if (column.id === from.id) return { ...column, cardIds: withoutCard };

        if (column.id === to.id) {
          const cardIds = [...withoutCard];
          cardIds.splice(Math.min(action.toIndex, cardIds.length), 0, action.cardId);
          return { ...column, cardIds };
        }

        return column;
      });

      return { ...board, columns };
    }
  }
}
