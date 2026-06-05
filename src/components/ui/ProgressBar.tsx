import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  /** 0–100 */
  value: number;
  className?: string;
  trackClassName?: string;
  barClassName?: string;
  complete?: boolean;
}

/**
 * Progress indicator whose fill grows from 0 → `value` on mount via a CSS
 * keyframe. The target width also acts as the static fallback when motion is
 * reduced, so the bar is never left empty.
 */
export function ProgressBar({
  value,
  className,
  trackClassName,
  barClassName,
  complete,
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  const isDone = complete ?? clamped === 100;

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn(
        "h-2 w-full overflow-hidden rounded-full transition-colors duration-500",
        isDone ? "bg-success-100" : "bg-ink-100",
        trackClassName,
        className,
      )}
    >
      <div
        style={{ width: `${clamped}%` } as CSSProperties}
        className={cn(
          "animate-grow-width h-full origin-left rounded-full transition-all duration-500",
          isDone
            ? "relative overflow-hidden bg-gradient-to-r from-success-500 to-brand-600 animate-progress-complete"
            : "bg-success-500",
          barClassName,
        )}
      />
    </div>
  );
}
