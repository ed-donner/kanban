import { Plus } from "lucide-react";
import { useState, type SubmitEvent } from "react";
import { priorities, type Card, type Member, type Priority } from "@/lib/board";

const fieldStyles =
  "w-full rounded-md border border-navy/15 bg-white px-3 py-2 text-sm placeholder:text-muted";

type Props = { members: Member[]; onAdd: (card: Card) => void };

export function AddCardForm({ members, onAdd }: Props) {
  const [open, setOpen] = useState(false);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = String(data.get("title")).trim();
    if (!title) return;
    onAdd({
      id: crypto.randomUUID(),
      title,
      details: String(data.get("details")).trim(),
      priority: data.get("priority") as Priority,
      assigneeId: String(data.get("assignee")) || null,
      progress: 0,
    });
    setOpen(false);
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="m-3 mt-1 flex items-center gap-1.5 rounded-md px-2 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
      >
        <Plus size={16} aria-hidden />
        Add card
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
      className="m-3 mt-1 space-y-2"
    >
      <input
        name="title"
        aria-label="Card title"
        placeholder="Card title"
        required
        autoFocus
        className={fieldStyles}
      />
      <textarea
        name="details"
        aria-label="Card details"
        placeholder="Details (optional)"
        rows={3}
        className={`${fieldStyles} block resize-none`}
      />
      <fieldset className="flex rounded-md bg-navy/5 p-1 text-center text-sm">
        <legend className="sr-only">Priority</legend>
        {priorities.map((priority) => (
          <label
            key={priority}
            className="flex-1 cursor-pointer rounded py-1 text-navy/70 outline-primary transition-colors has-checked:bg-white has-checked:font-medium has-checked:text-navy has-checked:shadow-sm has-focus-visible:outline-2"
          >
            <input
              type="radio"
              name="priority"
              value={priority}
              defaultChecked={priority === "Medium"}
              className="sr-only"
            />
            {priority}
          </label>
        ))}
      </fieldset>
      <select name="assignee" aria-label="Assign to" className={fieldStyles}>
        <option value="">Unassigned</option>
        {members.map((member) => (
          <option key={member.id} value={member.id}>
            {member.name}
          </option>
        ))}
      </select>
      <div className="flex gap-2">
        <button
          type="submit"
          className="rounded-md bg-secondary px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary/90"
        >
          Add card
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="rounded-md px-3 py-2 text-sm font-medium text-navy/70 transition-colors hover:bg-navy/5"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
