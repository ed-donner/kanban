"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";

type ColumnTitleProps = {
  title: string;
  onRename: (title: string) => void;
};

export function ColumnTitle({ title, onRename }: ColumnTitleProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(title);

  function commit() {
    onRename(draft);
    setEditing(false);
  }

  if (editing) {
    return (
      <input
        autoFocus
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            commit();
          }
          if (event.key === "Escape") {
            setDraft(title);
            setEditing(false);
          }
        }}
        aria-label={`Rename ${title} column`}
        className="w-full min-w-0 rounded-md border border-brand-blue/50 bg-white px-1.5 py-0.5 text-sm font-semibold tracking-tight text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        setDraft(title);
        setEditing(true);
      }}
      className="group/title -mx-1 flex min-w-0 items-center gap-1.5 rounded-md px-1 py-0.5 text-sm font-semibold tracking-tight text-brand-navy transition-colors hover:bg-brand-navy/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/50"
    >
      <span className="truncate">{title}</span>
      <Pencil className="h-3 w-3 shrink-0 text-brand-navy/30 opacity-0 transition-opacity group-hover/title:opacity-100" />
    </button>
  );
}
