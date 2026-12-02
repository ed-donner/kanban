"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2 } from "lucide-react";
import type { Card } from "@/lib/types";
import { CardBody } from "./CardBody";

type CardItemProps = {
  card: Card;
  onDelete: (cardId: string) => void;
};

export function CardItem({ card, onDelete }: CardItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
  });

  return (
    <article
      ref={setNodeRef}
      data-testid={`card-${card.id}`}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`group relative flex gap-2.5 rounded-xl border border-brand-navy/8 bg-white p-3.5 shadow-[0_1px_2px_rgba(3,33,71,0.06)] transition-shadow hover:shadow-[0_8px_20px_rgba(3,33,71,0.09)] ${
        isDragging ? "opacity-40" : ""
      }`}
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        aria-label={`Drag ${card.title}`}
        className="-ml-1.5 mt-0.5 grid h-7 w-6 shrink-0 cursor-grab touch-none place-items-center rounded-md text-brand-navy/30 transition-colors hover:bg-brand-navy/5 hover:text-brand-navy/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/50 active:cursor-grabbing"
      >
        <GripVertical className="h-4 w-4" />
      </button>

      <CardBody
        title={card.title}
        details={card.details}
        action={
          <button
            type="button"
            onClick={() => onDelete(card.id)}
            aria-label={`Delete ${card.title}`}
            className="-mr-1 -mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-md text-brand-navy/25 transition-colors hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/50"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        }
      />
    </article>
  );
}
