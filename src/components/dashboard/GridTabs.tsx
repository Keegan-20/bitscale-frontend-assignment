"use client";

import { cn } from "@/lib/utils";
import type { GridTab } from "@/types";

interface GridTabsProps {
  active: GridTab;
  onChange: (tab: GridTab) => void;
  counts: Record<GridTab, number>;
}

const TABS: { id: GridTab; label: string }[] = [
  { id: "my-grids", label: "My Grids" },
  { id: "starred", label: "Starred" },
];

/** Segmented tabs with an animated underline indicator. */
export function GridTabs({ active, onChange, counts }: GridTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Grid views"
      className="flex items-center gap-6 border-b border-ink-200"
    >
      {TABS.map((tab) => {
        const isActive = tab.id === active;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={cn(
              "focus-ring relative -mb-px flex items-center gap-2 pb-3 pt-1 text-[15px] font-medium transition-colors",
              isActive ? "text-brand-600" : "text-ink-500 hover:text-ink-700",
            )}
          >
            {tab.label}
            <span
              className={cn(
                "rounded-full px-1.5 py-0.5 text-xs font-semibold transition-colors",
                isActive
                  ? "bg-brand-100 text-brand-600"
                  : "bg-ink-100 text-ink-500",
              )}
            >
              {counts[tab.id]}
            </span>
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-x-0 -bottom-px h-0.5 origin-left rounded-full bg-brand-600 transition-transform duration-300 ease-out",
                isActive ? "scale-x-100" : "scale-x-0",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
