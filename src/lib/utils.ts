import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge conditional class names while resolving Tailwind conflicts.
 * `cn("px-2", condition && "px-4")` → `"px-4"`.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Format a 0–N value against a max into a clamped percentage (0–100). */
export function toPercent(value: number, max: number): number {
  if (max <= 0) return 0;
  return Math.min(100, Math.max(0, Math.round((value / max) * 100)));
}

/** Compact numeric formatter, e.g. 450000 → "450,000". */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}
