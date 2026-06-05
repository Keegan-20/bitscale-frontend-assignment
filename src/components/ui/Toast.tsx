"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Undo2, X } from "lucide-react";

interface ToastProps {
  open: boolean;
  message: string;
  duration?: number;
  onUndo: () => void;
  onDismiss: () => void;
}

export function Toast({ open, message, duration = 5000, onUndo, onDismiss }: ToastProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(onDismiss, duration);
    return () => clearTimeout(t);
  }, [open, duration, onDismiss]);

  if (!mounted) return null;

  return createPortal(
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[9999] flex justify-center px-4">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            className="pointer-events-auto relative flex items-center gap-3 overflow-hidden rounded-xl bg-ink-900 py-3 pl-4 pr-3 shadow-pop"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink-50/10">
              <Trash2 className="h-3.5 w-3.5 text-ink-50/80" />
            </span>

            <p className="text-sm font-medium text-ink-50">{message}</p>

            <button
              type="button"
              onClick={onUndo}
              className="ml-1 flex items-center gap-1.5 rounded-lg bg-ink-50/10 px-3 py-1.5 text-sm font-semibold text-ink-50 transition-colors hover:bg-ink-50/20"
            >
              <Undo2 className="h-3.5 w-3.5" />
              Undo
            </button>

            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss"
              className="rounded-md p-1 text-ink-50/50 transition-colors hover:bg-ink-50/10 hover:text-ink-50"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Countdown progress bar */}
            <motion.div
              key={message + String(open)}
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: duration / 1000, ease: "linear" }}
              className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-ink-50/30"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body,
  );
}
