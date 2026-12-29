import { useEffect, useId, useRef, type ReactNode } from "react";

type Props = { title: string; onClose: () => void; children: ReactNode };

export function Modal({ title, onClose, children }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby={titleId}
      className="m-auto w-[calc(100%-2.5rem)] max-w-sm rounded-xl bg-white p-6 text-navy shadow-2xl shadow-navy/25 backdrop:bg-navy/40"
    >
      <h2 id={titleId} className="text-lg font-semibold">
        {title}
      </h2>
      {children}
    </dialog>
  );
}

export function ModalCloseButton({ children }: { children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={(event) => event.currentTarget.closest("dialog")!.close()}
      className="rounded-md px-3 py-2 text-sm font-medium text-navy/70 transition-colors hover:bg-navy/5"
    >
      {children}
    </button>
  );
}
