import { Draggable } from "@hello-pangea/dnd";
import { Pencil, Trash2 } from "lucide-react";
import type { Card as CardType, CardChanges, Member } from "@/lib/board";
import { AssigneeSelect } from "./AssigneeSelect";
import { PrioritySelect } from "./PrioritySelect";
import { ProgressSlider } from "./ProgressSlider";

type Props = {
  card: CardType;
  index: number;
  members: Member[];
  onEdit: () => void;
  onDelete: () => void;
  onChange: (changes: CardChanges) => void;
};

export function Card({ card, index, members, onEdit, onDelete, onChange }: Props) {
  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          role="group"
          aria-label={card.title}
          className="group mb-2.5 rounded-lg"
        >
          <article
            className={`rounded-lg border bg-white p-3.5 transition ${
              snapshot.isDragging && !snapshot.isDropAnimating
                ? "rotate-2 border-accent shadow-xl shadow-navy/15"
                : "border-navy/8 shadow-sm shadow-navy/5 group-hover:border-primary/40 group-hover:shadow-md"
            }`}
          >
            <div className="flex items-start gap-2">
              <h3 className="min-w-0 flex-1 text-sm leading-5 font-semibold wrap-break-word">
                {card.title}
              </h3>
              {/* The drag library only ignores presses that land on a button, not its icon. */}
              <div className="-m-1.5 flex text-muted [&_svg]:pointer-events-none">
                <button
                  type="button"
                  aria-label={`Edit ${card.title}`}
                  onClick={onEdit}
                  className="rounded-md p-1.5 transition-colors hover:bg-primary/10 hover:text-primary"
                >
                  <Pencil size={15} aria-hidden />
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${card.title}`}
                  onClick={onDelete}
                  className="rounded-md p-1.5 transition-colors hover:bg-secondary/10 hover:text-secondary"
                >
                  <Trash2 size={15} aria-hidden />
                </button>
              </div>
            </div>
            {card.details && (
              <p className="mt-1.5 text-sm leading-5 wrap-break-word whitespace-pre-line text-navy/70">
                {card.details}
              </p>
            )}
            <ProgressSlider
              progress={card.progress}
              onChange={(progress) => onChange({ progress })}
            />
            <div className="mt-3 flex items-center justify-between">
              <PrioritySelect
                priority={card.priority}
                onChange={(priority) => onChange({ priority })}
              />
              <AssigneeSelect
                members={members}
                assigneeId={card.assigneeId}
                onChange={(assigneeId) => onChange({ assigneeId })}
              />
            </div>
          </article>
        </div>
      )}
    </Draggable>
  );
}
