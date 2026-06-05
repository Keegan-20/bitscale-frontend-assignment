"use client";

import { useState, useEffect, useRef } from "react";
import { Pencil } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";

interface EditGridModalProps {
  open: boolean;
  gridName: string;
  onClose: () => void;
  onSave: (name: string) => void;
}

export function EditGridModal({ open, gridName, onClose, onSave }: EditGridModalProps) {
  const [name, setName] = useState(gridName);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setName(gridName);
      const t = setTimeout(() => { inputRef.current?.select(); }, 60);
      return () => clearTimeout(t);
    }
  }, [open, gridName]);

  const handleSave = () => {
    const trimmed = name.trim();
    if (!trimmed || trimmed === gridName) return;
    onSave(trimmed);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Rename grid">
      <div className="space-y-5">
        <div>
          <label className="mb-1.5 block text-sm font-medium" style={{ color: "#1A202C" }}>
            Grid name
          </label>
          <input
            ref={inputRef}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") handleSave(); }}
            className="w-full rounded-lg border border-ink-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-ink-400 focus:ring-2 focus:ring-ink-100"
            style={{ color: "#1A202C" }}
            placeholder="Enter grid name"
          />
        </div>

        <div className="flex justify-end gap-2.5">
          <Button variant="secondary" size="sm" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            type="button"
            onClick={handleSave}
            disabled={!name.trim() || name.trim() === gridName}
          >
            <Pencil className="h-3.5 w-3.5" />
            Save changes
          </Button>
        </div>
      </div>
    </Modal>
  );
}
