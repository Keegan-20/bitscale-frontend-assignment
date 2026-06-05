"use client";

import { ArrowUp, SearchX } from "lucide-react";
import { GridRow, ROW_GRID } from "./GridRow";
import { cn } from "@/lib/utils";
import type { Grid } from "@/types";

interface GridTableProps {
  grids: Grid[];
  query: string;
  searchActive: boolean;
  sortDir: "asc" | "desc";
  onSortToggle: () => void;
  onEditClick: (grid: Grid) => void;
  onDeleteClick: (grid: Grid) => void;
  onStarClick: (id: string) => void;
}

function EmptyState({ query }: { query: string }) {
  return (
    <div className="animate-fade-in-up flex flex-col items-center justify-center px-6 py-16 text-center">
      <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-ink-100">
        <SearchX className="h-6 w-6 text-ink-400" />
      </span>
      <p className="text-[15px] font-medium text-ink-800">No grids found</p>
      <p className="mt-1 max-w-xs text-sm text-[#1F2A37]">
        {query
          ? `We couldn't find anything matching "${query}". Try a different search.`
          : "You don't have any grids here yet. Create one to get started."}
      </p>
    </div>
  );
}

/** The "My Grids" table: a sortable header plus animated, staggered rows. */
export function GridTable({ grids, query, searchActive, sortDir, onSortToggle, onEditClick, onDeleteClick, onStarClick }: GridTableProps) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] bg-white">
      {/* Header */}
      <div
        className={cn(
          ROW_GRID,
          "border-b border-ink-200 bg-ink-50/60 px-4 py-3",
        )}
      >
        <button
          type="button"
          onClick={onSortToggle}
          aria-label={`Sort by name ${sortDir === "asc" ? "descending" : "ascending"}`}
          className="focus-ring group flex items-center gap-1.5 pl-[26px] text-xs font-medium tracking-wide text-[#1F2A37]"
        >
          Name
          <ArrowUp
            className={cn(
              "h-3.5 w-3.5 text-ink-400 transition-transform duration-200 group-hover:text-ink-600",
              sortDir === "desc" && "rotate-180",
            )}
          />
        </button>
        <div className="hidden text-xs font-medium  tracking-wide text-[#1F2A37] md:block">
          Edited by
        </div>
        <div className="hidden text-xs font-medium  tracking-wide text-[#1F2A37] md:block">
          Last edited
        </div>
        <div className="cursor-pointer text-right text-xs font-medium capitalize tracking-wide text-[#1F2A37]">
          Actions
        </div>
      </div>

      {/* Body */}
      {grids.length === 0 ? (
        <EmptyState query={query} />
      ) : (
        <div>
          {grids.map((grid, i) => (
            <div
              key={grid.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${i * 0.035}s` }}
            >
              <GridRow grid={grid} forceExpanded={searchActive} onEditClick={onEditClick} onDeleteClick={onDeleteClick} onStarClick={onStarClick} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
