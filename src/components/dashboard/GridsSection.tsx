"use client";

import { useMemo, useState, useEffect } from "react";
import { GridTabs } from "./GridTabs";
import { SearchBar } from "./SearchBar";
import { GridTable } from "./GridTable";
import { EditGridModal } from "./EditGridModal";
import { DeleteGridModal } from "./DeleteGridModal";
import { Toast } from "@/components/ui/Toast";
import { grids as initialGrids } from "@/data/grids";
import type { Grid, GridTab } from "@/types";

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }).replace(/ /g, " ");
}

function updateName(grids: Grid[], id: string, name: string): Grid[] {
  const lastEdited = formatDate(new Date());
  return grids.map((g) => {
    if (g.id === id) return { ...g, name, lastEdited };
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
  const [grids, setGrids] = useState<Grid[]>(() =>
    typeof window !== "undefined" ? loadGrids() : initialGrids,
  );
  const [tab, setTab] = useState<GridTab>("my-grids");
  const [query, setQuery] = useState("");
  const [editTarget, setEditTarget] = useState<Grid | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Grid | null>(null);
  const [undo, setUndo] = useState<{ snapshot: Grid[]; name: string } | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(grids));
  }, [grids]);

  const counts = useMemo<Record<GridTab, number>>(
    () => ({
      "my-grids": grids.length,
      starred: grids.filter((g) => g.starred).length,
    }),
    [grids],
  );

  const visibleGrids = useMemo(() => {
    const byTab = tab === "starred" ? grids.filter((g) => g.starred) : grids;
    const q = query.trim().toLowerCase();
    if (!q) return byTab;
    return byTab.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.editedBy.name.toLowerCase().includes(q),
    );
  }, [tab, query, grids]);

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
