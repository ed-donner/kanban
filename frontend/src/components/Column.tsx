import { Droppable } from "@hello-pangea/dnd";
import type { Dispatch, KeyboardEvent } from "react";
import type { BoardAction, Card as CardType, Column as ColumnType, Member } from "@/lib/board";
import { AddCardForm } from "./AddCardForm";
import { Card } from "./Card";

type Props = {
  column: ColumnType;
  members: Member[];
  dispatch: Dispatch<BoardAction>;
  onEditCard: (card: CardType) => void;
  onDeleteCard: (card: CardType) => void;
};

export function Column({ column, members, dispatch, onEditCard, onDeleteCard }: Props) {
  function saveTitle(input: HTMLInputElement) {
    const title = input.value.trim() || column.title;
    input.value = title;
    dispatch({ type: "renameColumn", columnId: column.id, title });
  }

  function handleTitleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    if (event.key === "Escape") input.value = column.title;
    if (event.key === "Enter" || event.key === "Escape") input.blur();
  }

  return (
    <section
      aria-label={column.title}
      className="flex min-w-64 flex-1 flex-col rounded-xl border border-t-3 border-navy/8 border-t-primary bg-white/70 shadow-sm shadow-navy/5"
    >
      <div className="flex items-center gap-2 px-3 pt-3 pb-2">
        <h2 className="min-w-0 flex-1">
          <input
            aria-label="Column title"
            title="Click to rename"
            defaultValue={column.title}
            maxLength={40}
            onBlur={(event) => saveTitle(event.currentTarget)}
            onKeyDown={handleTitleKeyDown}
            className="w-full truncate rounded-md px-2 py-1 font-semibold transition-colors hover:bg-navy/5 focus:bg-white"
          />
        </h2>
        <span
          aria-label={`${column.cards.length} cards`}
          className="px-2 text-sm text-muted tabular-nums"
        >
          {column.cards.length}
        </span>
      </div>

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`mx-1.5 min-h-28 flex-1 rounded-lg px-1.5 pt-1.5 transition-colors ${
              snapshot.isDraggingOver ? "bg-primary/10" : ""
            }`}
          >
            {column.cards.map((card, index) => (
              <Card
                key={card.id}
                card={card}
                index={index}
                members={members}
                onEdit={() => onEditCard(card)}
                onDelete={() => onDeleteCard(card)}
                onChange={(changes) =>
                  dispatch({ type: "updateCard", cardId: card.id, changes })
                }
              />
            ))}
            {provided.placeholder}
            {column.cards.length === 0 && !snapshot.isDraggingOver && (
              <p className="rounded-lg border border-dashed border-navy/15 py-8 text-center text-sm text-muted">
                No cards yet
              </p>
            )}
          </div>
        )}
      </Droppable>

      <AddCardForm
        members={members}
        onAdd={(card) => dispatch({ type: "addCard", columnId: column.id, card })}
      />
    </section>
  );
}
