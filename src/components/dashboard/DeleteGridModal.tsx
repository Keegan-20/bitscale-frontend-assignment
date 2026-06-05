"use client";

import { Trash2, AlertTriangle } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";

interface DeleteGridModalProps {
  open: boolean;
  gridName: string;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteGridModal({ open, gridName, onClose, onConfirm }: DeleteGridModalProps) {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Delete grid">
      <div className="space-y-5">
        <div className="flex items-start gap-3 rounded-xl bg-red-50 p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
          <div>
            <p className="text-sm font-semibold text-red-800">
              This action cannot be undone
            </p>
            <p className="mt-1 text-sm text-red-600">
              You are about to permanently delete{" "}
              <span className="font-semibold">&ldquo;{gridName}&rdquo;</span>. All data
              within this grid will be lost.
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-2.5">
          <Button variant="secondary" size="sm" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button
            size="sm"
            type="button"
            onClick={handleConfirm}
            className="bg-red-600 text-white shadow-none hover:bg-red-700"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete grid
          </Button>
        </div>
      </div>
    </Modal>
  );
}
