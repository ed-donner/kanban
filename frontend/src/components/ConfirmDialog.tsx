import type { ReactNode } from "react";
import { Modal, ModalCloseButton } from "./Modal";

type Props = {
  title: string;
  confirmLabel: string;
  children: ReactNode;
  onCancel: () => void;
  onConfirm: () => void;
};

export function ConfirmDialog({ title, confirmLabel, children, onCancel, onConfirm }: Props) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="mt-2 text-sm leading-6 wrap-break-word text-navy/70 [&_strong]:font-semibold [&_strong]:text-navy">
        {children}
      </p>
      <div className="mt-6 flex justify-end gap-2">
        <ModalCloseButton>Cancel</ModalCloseButton>
        <button
          type="button"
          onClick={onConfirm}
          className="rounded-md bg-secondary px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary/90"
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
