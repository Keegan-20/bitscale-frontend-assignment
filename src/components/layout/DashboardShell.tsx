"use client";

import { useEffect, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { cn } from "@/lib/utils";

interface DashboardShellProps {
  children: ReactNode;
}

/**
 * Application frame: persistent sidebar on desktop, slide-in drawer on
 * mobile/tablet, and a sticky top bar. Owns the responsive drawer state.
 */
export function DashboardShell({ children }: DashboardShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  // Close drawer when the viewport grows to desktop.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const handler = (e: MediaQueryListEvent) => e.matches && setDrawerOpen(false);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Persistent desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[280px] border-r border-ink-200 lg:block">
        <Sidebar />
      </aside>

      {/* Mobile drawer — always mounted; CSS transitions drive the slide/fade
          so it works without JS animation frames and never traps focus. */}
      <div
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
        className={cn(
          "fixed inset-0 z-40 bg-ink-900/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          drawerOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-[280px] max-w-[85vw] border-r border-ink-200 bg-white shadow-pop transition-transform duration-300 ease-out lg:hidden",
          drawerOpen ? "translate-x-0" : "-translate-x-full",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        aria-hidden={!drawerOpen}
      >
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          aria-label="Close navigation menu"
          tabIndex={drawerOpen ? 0 : -1}
          className="focus-ring absolute right-3 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-lg text-ink-500 hover:bg-ink-100"
        >
          <X className="h-5 w-5" />
        </button>
        <Sidebar onNavigate={() => setDrawerOpen(false)} />
      </aside>

      {/* Content column */}
      <div className="flex min-h-screen flex-col lg:pl-[280px]">
        <Topbar onOpenSidebar={() => setDrawerOpen(true)} />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-[1240px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
