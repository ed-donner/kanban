import { UserPlus } from "lucide-react";
import type { Member } from "@/lib/board";
import { Avatar } from "./Avatar";

type Props = {
  members: Member[];
  assigneeId: string | null;
  onChange: (assigneeId: string | null) => void;
};

export function AssigneeSelect({ members, assigneeId, onChange }: Props) {
  const assignee = members.find((member) => member.id === assigneeId);
  return (
    <div className="relative rounded-full outline-offset-2 outline-primary transition-shadow hover:ring-3 hover:ring-primary/25 has-focus-visible:outline-2">
      {assignee ? (
        <Avatar name={assignee.name} />
      ) : (
        <span className="flex size-7 items-center justify-center rounded-full border border-dashed border-navy/30 text-muted">
          <UserPlus size={13} aria-hidden />
        </span>
      )}
      {/* Invisible native select on top of the avatar. */}
      <select
        aria-label="Assignee"
        title={assignee?.name ?? "Unassigned"}
        value={assigneeId ?? ""}
        onChange={(event) => onChange(event.target.value || null)}
        className="absolute inset-0 cursor-pointer appearance-none text-sm opacity-0"
      >
        <option value="">Unassigned</option>
        {members.map((member) => (
          <option key={member.id} value={member.id}>
            {member.name}
          </option>
        ))}
      </select>
    </div>
  );
}
