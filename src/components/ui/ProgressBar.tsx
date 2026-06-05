import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  /** 0–100 */
  value: number;
  className?: string;
  trackClassName?: string;
  barClassName?: string;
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
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn(
        "h-2 w-full overflow-hidden rounded-full bg-ink-100",
        trackClassName,
        className,
      )}
    >
      <div
        style={{ "--target-width": `${clamped}%` } as CSSProperties}
        className={cn(
          "animate-grow-width h-full w-[var(--target-width)] rounded-full bg-success-500",
          barClassName,
        )}
      />
    </div>
  );
}
