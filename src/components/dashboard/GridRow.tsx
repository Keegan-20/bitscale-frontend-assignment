"use client";

import { useState } from "react"; // still needed for expanded state
import { Star, ChevronDown } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { SourceIcon } from "@/components/ui/SourceIcon";
import { RowActionsMenu } from "./RowActionsMenu";
import { cn } from "@/lib/utils";
import type { Grid } from "@/types";

/** Shared column template — keeps the header and every row in alignment. */
export const ROW_GRID =
  "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 md:grid-cols-[minmax(0,1fr)_190px_130px_48px]";

interface GridRowProps {
  grid: Grid;
  nested?: boolean;
  forceExpanded?: boolean;
  onEditClick: (grid: Grid) => void;
  onDeleteClick: (grid: Grid) => void;
  onStarClick: (id: string) => void;
}

function StarButton({ starred, onToggle }: { starred: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={(e) => { e.stopPropagation(); onToggle(); }}
      aria-pressed={starred}
      aria-label={starred ? "Remove from starred" : "Add to starred"}
      className="focus-ring rounded p-0.5 transition-transform hover:scale-110"
    >
      <Star
        strokeWidth={starred ? 1.17 : 1.5}
        className={cn(
          "h-4 w-4 fill-none transition-colors",
          starred ? "text-[#FDB022]" : "text-ink-300 hover:text-ink-400",
        )}
      />
    </button>
  );
}

function SourceCluster({ grid }: { grid: Grid }) {
  if (grid.sources?.length) {
    return (
      <span className="flex items-center">
        {grid.sources.map((s, i) => (
          <span
            key={s + i}
            className="rounded-md ring-2 ring-white"
            style={{ marginLeft: i === 0 ? 0 : -8, zIndex: grid.sources!.length - i }}
          >
            <SourceIcon source={s} />
          </span>
        ))}
      </span>
    );
  }
  return <SourceIcon source={grid.source} />;
}

export function GridRow({ grid, nested = false, forceExpanded = false, onEditClick, onDeleteClick, onStarClick }: GridRowProps) {
  const [expanded, setExpanded] = useState(false);
  const canExpand = Boolean(grid.expandable && grid.children?.length);
  const isExpanded = forceExpanded || expanded;

  return (
    <div className={cn(!nested && "border-b border-ink-200")}>
      <div
        onClick={canExpand ? () => setExpanded((v) => !v) : undefined}
        className={cn(
          ROW_GRID,
          "group px-4 py-1.5 transition-colors hover:bg-ink-50",
          canExpand && "cursor-pointer",
          nested && "bg-ink-50/40 pl-10",
        )}
      >
        {/* Name cell */}
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex w-4 shrink-0 justify-center">
            {canExpand ? (
              <ChevronDown
                className={cn(
                  "h-4 w-4 text-ink-400 transition-transform duration-200",
                  !isExpanded && "-rotate-90",
                )}
              />
            ) : null}
          </span>

          {!nested && <StarButton starred={grid.starred} onToggle={() => onStarClick(grid.id)} />}

          <SourceCluster grid={grid} />

          <span className="truncate text-xs font-normal capitalize leading-[17.14px] tracking-[0px]" style={{ color: "#1A202C" }}>
            {grid.name}
          </span>
        </div>

        {/* Edited by */}
        <div className="hidden items-center gap-2 md:flex">
          <Avatar person={grid.editedBy} size="sm" />
          <span className="truncate text-xs font-normal leading-[17.14px] tracking-[0px]" style={{ color: "#1A202C" }}>
            {grid.editedBy.name}
          </span>
        </div>

        {/* Last edited */}
        <div className="hidden text-xs font-normal leading-[17.14px] tracking-[0px] md:block" style={{ color: "#1A202C" }}>
          {grid.lastEdited}
        </div>

        {/* Actions */}
        <div onClick={(e) => e.stopPropagation()}>
          <RowActionsMenu
            gridName={grid.name}
            onEdit={() => onEditClick(grid)}
            onDelete={() => onDeleteClick(grid)}
          />
        </div>
      </div>

      {canExpand && (
        <div
          className={cn(
            "grid transition-[grid-template-rows] duration-300 ease-out",
            isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="overflow-hidden">
            {grid.children!.map((child) => (
              <GridRow
                key={child.id}
                grid={child}
                nested
                onEditClick={onEditClick}
                onDeleteClick={onDeleteClick}
                onStarClick={onStarClick}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
