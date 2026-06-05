"use client";

import { Search, LayoutList } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

/** Search input plus a list/grid view toggle, matching the toolbar in Figma. */
export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="group relative flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink-400 transition-colors group-focus-within:text-ink-600" />
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search grids and workbooks..."
          aria-label="Search grids and workbooks"
          className={cn(
            "h-11 w-full rounded-xl border border-ink-200 bg-surface pl-11 pr-4 text-sm text-ink-800 shadow-card transition-all duration-200",
            "placeholder:text-ink-400",
            "focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/10",
          )}
        />
      </div>

      <button
        type="button"
        aria-label="Toggle list view"
        className="focus-ring flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-ink-200 bg-surface text-ink-500 shadow-card transition-colors hover:bg-ink-50 hover:text-ink-700"
      >
        <LayoutList className="h-5 w-5" />
      </button>
    </div>
  );
}
