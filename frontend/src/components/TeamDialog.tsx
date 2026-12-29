import { Trash2 } from "lucide-react";
import type { SubmitEvent } from "react";
import type { Member } from "@/lib/board";
import { Avatar } from "./Avatar";
import { Modal, ModalCloseButton } from "./Modal";

type Props = {
  members: Member[];
  onAdd: (member: Member) => void;
  onRemove: (member: Member) => void;
  onClose: () => void;
};

export function TeamDialog({ members, onAdd, onRemove, onClose }: Props) {
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = String(new FormData(form).get("name")).trim();
    if (!name) return;
    onAdd({ id: crypto.randomUUID(), name });
    form.reset();
  }

  return (
    <Modal title="Team" onClose={onClose}>
      <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
        <input
          name="name"
          aria-label="Member name"
          placeholder="Add a team member"
          required
          maxLength={40}
          autoComplete="off"
          className="min-w-0 flex-1 rounded-md border border-navy/15 bg-white px-3 py-2 text-sm placeholder:text-muted"
        />
        <button
          type="submit"
          className="rounded-md bg-secondary px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary/90"
        >
          Add
        </button>
      </form>
      {members.length === 0 ? (
        <p className="mt-4 rounded-lg border border-dashed border-navy/15 py-8 text-center text-sm text-muted">
          No team members yet
        </p>
      ) : (
        <ul
          aria-label="Team members"
          className="-mx-2 mt-4 max-h-72 divide-y divide-navy/8 overflow-y-auto px-2"
        >
          {members.map((member) => (
            <li key={member.id} className="flex items-center gap-3 py-2.5">
              <Avatar name={member.name} />
              <span className="min-w-0 flex-1 text-sm font-medium wrap-break-word">
                {member.name}
              </span>
              <button
                type="button"
                aria-label={`Remove ${member.name}`}
                onClick={() => onRemove(member)}
                className="rounded-md p-1.5 text-muted transition-colors hover:bg-secondary/10 hover:text-secondary"
              >
                <Trash2 size={15} aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-5 flex justify-end">
        <ModalCloseButton>Close</ModalCloseButton>
      </div>
    </Modal>
  );
}
