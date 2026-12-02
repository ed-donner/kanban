"use client";

import { useReducer, useState } from "react";
import {
  closestCorners,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { SquareKanban } from "lucide-react";
import { boardReducer } from "@/lib/board";
import { initialBoard, newCard } from "@/lib/data";
import { CardBody } from "./CardBody";
import { Column } from "./Column";

const COLUMN_ACCENTS = ["#ecad0a", "#209dd7", "#753991", "#032147", "#888888"];

export function Board() {
  const [board, dispatch] = useReducer(boardReducer, initialBoard);
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeCard = activeId ? board.cards[activeId] : null;
  const totalCards = Object.keys(board.cards).length;

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  function handleDragStart(event: DragStartEvent) {
    setActiveId(String(event.active.id));
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveId(null);
    const { active, over } = event;
    if (!over) return;

    const cardId = String(active.id);
    const overId = String(over.id);
    const from = board.columns.find((column) =>
      column.cardIds.includes(cardId),
    );
    const to = board.columns.find(
      (column) => column.id === overId || column.cardIds.includes(overId),
    );
    if (!from || !to) return;

    const toIndex =
      overId === to.id ? to.cardIds.length : to.cardIds.indexOf(overId);
    dispatch({ type: "moveCard", cardId, toColumnId: to.id, toIndex });
  }

  return (
    <div className="flex h-dvh flex-col">
      <div aria-hidden className="h-1 w-full shrink-0 bg-brand-yellow" />

      <header className="shrink-0 border-b border-brand-navy/8 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[1680px] items-center justify-between gap-4 px-6 py-3.5 lg:px-10">
          <div className="flex items-center gap-3.5">
            <div className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-xl bg-brand-navy text-white shadow-[0_4px_12px_rgba(3,33,71,0.18)]">
              <SquareKanban className="h-5 w-5" strokeWidth={1.75} />
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1 bg-brand-yellow"
              />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-gray">
                Workspace
              </p>
              <h1 className="text-[17px] font-semibold tracking-tight text-brand-navy">
                Product Board
              </h1>
            </div>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <span className="rounded-full border border-brand-navy/8 bg-white px-3 py-1 text-xs font-medium text-brand-gray">
              {board.columns.length} columns
            </span>
            <span
              data-testid="card-total"
              className="rounded-full border border-brand-navy/8 bg-white px-3 py-1 text-xs font-medium text-brand-gray"
            >
              {totalCards} cards
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-auto">
        <DndContext
          id="product-board"
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDragCancel={() => setActiveId(null)}
        >
          <div className="mx-auto flex w-max min-w-full items-start gap-5 px-6 py-7 lg:px-10">
            {board.columns.map((column, index) => (
              <Column
                key={column.id}
                column={column}
                accent={COLUMN_ACCENTS[index]}
                cards={column.cardIds.map((cardId) => board.cards[cardId])}
                onRename={(title) =>
                  dispatch({ type: "renameColumn", columnId: column.id, title })
                }
                onAddCard={(title, details) =>
                  dispatch({
                    type: "addCard",
                    columnId: column.id,
                    card: newCard(title, details),
                  })
                }
                onDeleteCard={(cardId) =>
                  dispatch({ type: "deleteCard", cardId })
                }
              />
            ))}
          </div>

          <DragOverlay>
            {activeCard ? (
              <div className="rotate-2 rounded-xl border border-brand-navy/10 bg-white p-3.5 pl-12 shadow-[0_18px_40px_rgba(3,33,71,0.2)]">
                <CardBody
                  title={activeCard.title}
                  details={activeCard.details}
                />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </main>
    </div>
  );
}
