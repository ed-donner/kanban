import { ChevronDown } from "lucide-react";
import { priorities, type Priority } from "@/lib/board";

const styles: Record<Priority, { pill: string; dot: string }> = {
  Low: { pill: "bg-primary/10 hover:bg-primary/20", dot: "bg-primary" },
  Medium: { pill: "bg-accent/15 hover:bg-accent/30", dot: "bg-accent" },
  High: { pill: "bg-secondary/12 hover:bg-secondary/20", dot: "bg-secondary" },
};

type Props = { priority: Priority; onChange: (priority: Priority) => void };

export function PrioritySelect({ priority, onChange }: Props) {
  const { pill, dot } = styles[priority];
  return (
    <div className="relative flex w-fit items-center">
      <span className={`pointer-events-none absolute left-2 size-1.5 rounded-full ${dot}`} />
      <select
        aria-label="Priority"
        value={priority}
        onChange={(event) => onChange(event.target.value as Priority)}
        className={`field-sizing-content cursor-pointer appearance-none rounded-full py-1 pr-6 pl-5 text-xs font-medium transition-colors ${pill}`}
      >
        {priorities.map((option) => (
          <option key={option} value={option}>
            {option} priority
          </option>
        ))}
      </select>
      <ChevronDown size={12} aria-hidden className="pointer-events-none absolute right-2" />
    </div>
  );
}
