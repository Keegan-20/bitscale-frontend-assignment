"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface RowActionsMenuProps {
  gridName: string;
  onEdit: () => void;
  onDelete: () => void;
}

export function RowActionsMenu({ gridName, onEdit, onDelete }: RowActionsMenuProps) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top?: number; bottom?: number; right: number }>({ top: 0, right: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const MENU_HEIGHT = 96;

  const openMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const right = window.innerWidth - rect.right;
      if (spaceBelow < MENU_HEIGHT + 8) {
        setPos({ bottom: window.innerHeight - rect.top + 6, right });
      } else {
        setPos({ top: rect.bottom + 6, right });
      }
    }
    setOpen((v) => !v);
  };

  useEffect(() => {
    if (!open) return;
    const onMouse = (e: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onMouse);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onMouse);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="flex justify-end">
      <button
        ref={buttonRef}
        type="button"
        onClick={openMenu}
        aria-label={`Actions for ${gridName}`}
        aria-expanded={open}
        className={cn(
          "focus-ring flex h-8 w-8 items-center justify-center rounded-lg transition-all",
          open
            ? "bg-ink-300 text-ink-900"
            : "bg-ink-100 text-ink-500 hover:bg-ink-200 hover:text-ink-900",
        )}
      >
        <MoreHorizontal className="h-[18px] w-[18px]" />
      </button>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                ref={menuRef}
                initial={{ opacity: 0, scale: 0.95, y: pos.bottom != null ? 4 : -4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: pos.bottom != null ? 4 : -4 }}
                transition={{ type: "spring", stiffness: 420, damping: 30 }}
                style={{ top: pos.top, bottom: pos.bottom, right: pos.right }}
                className="fixed z-[9999] min-w-[152px] overflow-hidden rounded-xl border border-ink-200 bg-surface py-1 shadow-pop"
              >
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setOpen(false); onEdit(); }}
                  className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-sm text-ink-900 transition-colors hover:bg-ink-50"
                >
                  <Pencil className="h-3.5 w-3.5 text-ink-400" />
                  Edit
                </button>
                <div className="mx-3 border-t border-ink-100" />
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setOpen(false); onDelete(); }}
                  className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-sm text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
