import type { SubmitEvent } from "react";
import type { Card, CardChanges } from "@/lib/board";
import { Modal, ModalCloseButton } from "./Modal";

type Props = { card: Card; onSave: (changes: CardChanges) => void; onClose: () => void };

const fieldStyles =
  "mt-1.5 block w-full rounded-md border border-navy/15 bg-white px-3 py-2 text-sm font-normal";

export function EditCardDialog({ card, onSave, onClose }: Props) {
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const title = String(data.get("title")).trim();
    if (!title) return;
    onSave({ title, details: String(data.get("details")).trim() });
    form.closest("dialog")!.close();
  }

  return (
    <Modal title="Edit card" onClose={onClose}>
      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <label className="block text-sm font-medium">
          Title
          <input name="title" defaultValue={card.title} required className={fieldStyles} />
        </label>
        <label className="block text-sm font-medium">
          Description
          <textarea
            name="details"
            defaultValue={card.details}
            rows={5}
            className={`${fieldStyles} resize-none`}
          />
        </label>
        <div className="flex justify-end gap-2">
          <ModalCloseButton>Cancel</ModalCloseButton>
          <button
            type="submit"
            className="rounded-md bg-secondary px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary/90"
          >
            Save
          </button>
        </div>
      </form>
    </Modal>
  );
}
