import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Enables the soft lift-on-hover micro-interaction. */
  interactive?: boolean;
}

/** Surface primitive with the shared card radius, border and shadow. */
export function Card({
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] border border-ink-200 bg-surface shadow-card transition-all duration-300 ease-out",
        interactive && "hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
