"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { Card, Column as ColumnType } from "@/lib/types";
import { AddCardForm } from "./AddCardForm";
import { CardItem } from "./CardItem";
import { ColumnTitle } from "./ColumnTitle";

type ColumnProps = {
  column: ColumnType;
  cards: Card[];
  accent: string;
  onRename: (title: string) => void;
  onAddCard: (title: string, details: string) => void;
  onDeleteCard: (cardId: string) => void;
};

export function Column({
  column,
  cards,
  accent,
  onRename,
  onAddCard,
  onDeleteCard,
}: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <section
      ref={setNodeRef}
      data-testid={`column-${column.id}`}
      aria-labelledby={`column-${column.id}-title`}
      className={`flex h-[calc(100dvh-9rem)] w-[clamp(240px,calc((100vw-10rem)/5),320px)] shrink-0 flex-col overflow-hidden rounded-2xl border bg-[#eef1f7]/85 backdrop-blur-sm transition-colors ${
        isOver
          ? "border-brand-blue/50 ring-2 ring-brand-blue/15"
          : "border-brand-navy/8 shadow-[0_1px_2px_rgba(3,33,71,0.04)]"
      }`}
    >
      <span
        aria-hidden
        className="h-1 w-full shrink-0"
        style={{ backgroundColor: accent }}
      />

      <header className="flex items-center gap-2 px-4 pb-2 pt-3.5">
        <span
          aria-hidden
          className="h-2 w-2 shrink-0 rounded-full"
          style={{ backgroundColor: accent }}
        />
        <h2 id={`column-${column.id}-title`} className="min-w-0 flex-1">
          <ColumnTitle title={column.title} onRename={onRename} />
        </h2>
        <span
          data-testid={`column-count-${column.id}`}
          className="rounded-full bg-brand-navy/[0.04] px-2 py-0.5 text-[11px] font-semibold tabular-nums text-brand-gray"
        >
          {cards.length}
        </span>
      </header>

      <div className="flex flex-1 flex-col overflow-y-auto px-3 pb-3 pt-1">
        <SortableContext
          items={column.cardIds}
          strategy={verticalListSortingStrategy}
        >
          <div className="flex flex-col gap-2.5">
            {cards.map((card) => (
              <CardItem key={card.id} card={card} onDelete={onDeleteCard} />
            ))}
          </div>
        </SortableContext>

        {cards.length === 0 ? (
          <div className="rounded-xl border border-dashed border-brand-navy/15 px-3 py-6 text-center text-xs text-brand-gray">
            Drop a card here
          </div>
        ) : null}

        <div className="pt-2.5">
          <AddCardForm onAdd={onAddCard} />
        </div>
      </div>
    </section>
  );
}
