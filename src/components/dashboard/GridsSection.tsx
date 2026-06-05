"use client";

import { useMemo, useState, useEffect } from "react";
import { GridTabs } from "./GridTabs";
import { SearchBar } from "./SearchBar";
import { GridTable } from "./GridTable";
import { EditGridModal } from "./EditGridModal";
import { DeleteGridModal } from "./DeleteGridModal";
import { Toast } from "@/components/ui/Toast";
import { grids as initialGrids } from "@/data/grids";
import { people } from "@/data/people";
import type { Grid, GridTab } from "@/types";

/** Fired by the "New Grid" button in the welcome header. */
export const NEW_GRID_EVENT = "bitscale:new-grid";

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }).replace(/ /g, " ");
}

/** A freshly created grid: compass (Sales Nav) icon, edited by Chris Parker. */
function createGrid(): Grid {
  return {
    id: `grid-${Date.now()}`,
    name: "Untitled grid",
    source: "new",
    editedBy: people.chris,
    lastEdited: formatDate(new Date()),
    starred: false,
  };
}

function updateName(grids: Grid[], id: string, name: string): Grid[] {
  const lastEdited = formatDate(new Date());
  return grids.map((g) => {
    if (g.id === id) return { ...g, name, lastEdited, editedBy: people.chris };
    if (g.children) return { ...g, children: updateName(g.children, id, name) };
    return g;
  });
}

function removeGrid(grids: Grid[], id: string): Grid[] {
  return grids
    .filter((g) => g.id !== id)
    .map((g) => (g.children ? { ...g, children: removeGrid(g.children, id) } : g));
}

const STORAGE_KEY = "bitscale_grids";

function loadGrids(): Grid[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored) as Grid[];
  } catch {}
  return initialGrids;
}

export function GridsSection() {
  const [grids, setGrids] = useState<Grid[]>(initialGrids);

  useEffect(() => {
    setGrids(loadGrids());
  }, []);
  const [tab, setTab] = useState<GridTab>("my-grids");
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [editTarget, setEditTarget] = useState<Grid | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Grid | null>(null);
  const [undo, setUndo] = useState<{ snapshot: Grid[]; name: string } | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(grids));
  }, [grids]);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query.trim().toLowerCase()), 300);
    return () => clearTimeout(t);
  }, [query]);

  // Listen for the "New Grid" button in the welcome header (decoupled sibling).
  useEffect(() => {
    const handleCreate = () => {
      const grid = createGrid();
      setGrids((prev) => [grid, ...prev]);
      setTab("my-grids");
      setQuery("");
      setEditTarget(grid);
    };
    window.addEventListener(NEW_GRID_EVENT, handleCreate);
    return () => window.removeEventListener(NEW_GRID_EVENT, handleCreate);
  }, []);

  const counts = useMemo<Record<GridTab, number>>(
    () => ({
      "my-grids": grids.length,
      starred: grids.filter((g) => g.starred).length,
    }),
    [grids],
  );

  const visibleGrids = useMemo(() => {
    const byTab = tab === "starred" ? grids.filter((g) => g.starred) : grids;
    const q = debouncedQuery;

    const matchesQuery = (g: Grid) =>
      g.name.toLowerCase().includes(q) || g.editedBy.name.toLowerCase().includes(q);

    const filtered = !q
      ? byTab
      : byTab.reduce<Grid[]>((acc, g) => {
          const selfMatch = matchesQuery(g);
          if (g.children?.length) {
            const matchedChildren = g.children.filter(matchesQuery);
            if (selfMatch || matchedChildren.length > 0) {
              // If parent itself matches, keep all children; otherwise only matched children
              acc.push({ ...g, children: selfMatch ? g.children : matchedChildren });
            }
          } else if (selfMatch) {
            acc.push(g);
          }
          return acc;
        }, []);

    const dir = sortDir === "asc" ? 1 : -1;
    return [...filtered].sort(
      (a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }) * dir,
    );
  }, [tab, debouncedQuery, grids, sortDir]);

  const handleToggleStar = (id: string) => {
    setGrids((prev) =>
      prev.map((g) => (g.id === id ? { ...g, starred: !g.starred } : g)),
    );
  };

  const handleSaveEdit = (name: string) => {
    if (!editTarget) return;
    setGrids((prev) => updateName(prev, editTarget.id, name));
  };

  /** Called after user confirms in the modal — removes grid and arms the undo toast. */
  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    setUndo({ snapshot: grids, name: deleteTarget.name });
    setGrids((prev) => removeGrid(prev, deleteTarget.id));
    setDeleteTarget(null);
  };

  const handleUndo = () => {
    if (undo) setGrids(undo.snapshot);
    setUndo(null);
  };

  return (
    <section className="space-y-5" aria-label="My grids">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <GridTabs active={tab} onChange={setTab} counts={counts} />
        <div className="w-full lg:max-w-md">
          <SearchBar value={query} onChange={setQuery} />
        </div>
      </div>

      <GridTable
        grids={visibleGrids}
        query={query}
        searchActive={!!debouncedQuery}
        sortDir={sortDir}
        onSortToggle={() => setSortDir((d) => (d === "asc" ? "desc" : "asc"))}
        onEditClick={setEditTarget}
        onDeleteClick={setDeleteTarget}
        onStarClick={handleToggleStar}
      />

      <EditGridModal
        open={editTarget !== null}
        gridName={editTarget?.name ?? ""}
        onClose={() => setEditTarget(null)}
        onSave={handleSaveEdit}
      />

      <DeleteGridModal
        open={deleteTarget !== null}
        gridName={deleteTarget?.name ?? ""}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />

      <Toast
        open={undo !== null}
        message={undo ? `"${undo.name}" deleted` : ""}
        onUndo={handleUndo}
        onDismiss={() => setUndo(null)}
      />
    </section>
  );
}
