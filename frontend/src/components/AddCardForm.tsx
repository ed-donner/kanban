"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

type AddCardFormProps = {
  onAdd: (title: string, details: string) => void;
};

export function AddCardForm({ onAdd }: AddCardFormProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  function close() {
    setOpen(false);
    setTitle("");
    setDetails("");
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;
    onAdd(trimmedTitle, details.trim());
    close();
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] font-medium text-brand-gray transition-colors hover:bg-white hover:text-brand-navy hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/50"
      >
        <Plus className="h-4 w-4" />
        Add a card
      </button>
    );
  }

  return (
    <form
      onSubmit={submit}
      onKeyDown={(event) => {
        if (event.key === "Escape") close();
      }}
      className="rounded-xl border border-brand-navy/10 bg-white p-3 shadow-[0_8px_20px_rgba(3,33,71,0.08)]"
    >
      <input
        autoFocus
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        aria-label="Card title"
        placeholder="Card title"
        className="w-full rounded-md border-0 bg-transparent p-0 text-[13.5px] font-semibold text-brand-navy placeholder:font-normal placeholder:text-brand-gray focus:outline-none"
      />
      <textarea
        value={details}
        onChange={(event) => setDetails(event.target.value)}
        aria-label="Card details"
        placeholder="Add details (optional)"
        rows={3}
        className="mt-2 w-full resize-none rounded-md border-0 bg-transparent p-0 text-[12.5px] leading-relaxed text-brand-navy placeholder:text-brand-gray focus:outline-none"
      />
      <div className="mt-2 flex items-center gap-2">
        <button
          type="submit"
          disabled={!title.trim()}
          className="rounded-lg bg-brand-purple px-3 py-1.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-brand-purple/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Add card
        </button>
        <button
          type="button"
          onClick={close}
          className="rounded-lg px-2.5 py-1.5 text-[12.5px] font-medium text-brand-gray transition-colors hover:bg-brand-navy/5 hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
