"use client";

import { Search, LayoutList, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

/** Search input plus a list/grid view toggle, matching the toolbar in Figma. */
export function SearchBar({ value, onChange }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.select();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <div className="flex items-center gap-3">
      <div className="group relative flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-ink-400 transition-colors group-focus-within:text-ink-600" />
        <input
          ref={inputRef}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Search grids and workbooks..."
          aria-label="Search grids and workbooks"
          className={cn(
            "h-11 w-full rounded-xl border border-ink-200 bg-surface pl-11 pr-16 text-sm text-ink-800 shadow-card transition-all duration-200",
            "placeholder:text-ink-400",
            "focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/10",
          )}
        />
        {value ? (
          <button
            type="button"
            onMouseDown={(e) => { e.preventDefault(); onChange(""); inputRef.current?.focus(); }}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-md p-0.5 text-ink-400 hover:text-ink-600 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        ) : !focused && (
          <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 rounded-md border border-ink-200 bg-ink-50 px-1.5 py-0.5 text-[13px] font-semibold text-ink-400 select-none">
            <span>{isMac ? "⌘" : "Ctrl"}</span><span>K</span>
          </kbd>
        )}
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
