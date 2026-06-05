"use client";

import { ChevronsUpDown, ChevronRight, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { navGroups, ACTIVE_NAV_ID } from "@/data/navigation";
import { Avatar } from "@/components/ui/Avatar";
import { Logo } from "@/components/ui/Logo";
import { currentUser } from "@/data/people";
import type { NavItem } from "@/types";

interface SidebarProps {
  /** Closes the mobile drawer after a navigation tap. */
  onNavigate?: () => void;
}

function NavRow({
  item,
  active,
  index,
  onNavigate,
}: {
  item: NavItem;
  active: boolean;
  index: number;
  onNavigate?: () => void;
}) {
  const Icon = item.icon;
  const BadgeIcon = item.badge?.icon;

  return (
    <li
      className="animate-fade-in-up"
      style={{ animationDelay: `${0.05 + index * 0.04}s` }}
    >
      <a
        href={item.href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={cn(
          "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium transition-all duration-200",
          active
            ? "bg-brand-100 text-brand-600"
            : "text-ink-600 hover:bg-ink-50 hover:text-ink-900",
        )}
      >
        <Icon
          className={cn(
            "h-5 w-5 shrink-0 transition-colors",
            active ? "text-brand-600" : "text-ink-400 group-hover:text-ink-600",
          )}
          strokeWidth={2}
        />
        <span className="flex-1 truncate">{item.label}</span>

        {BadgeIcon && (
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-amber">
            <BadgeIcon className="h-3.5 w-3.5 text-accent-amber-text" />
          </span>
        )}

        {item.hasChevron && active && (
          <ChevronRight className="h-4 w-4 shrink-0 text-brand-600" />
        )}
      </a>
    </li>
  );
}

export function Sidebar({ onNavigate }: SidebarProps) {
  let rowIndex = 0;

  return (
    <div className="flex h-full flex-col bg-white">
      {/* Brand */}
      <div className="flex h-[68px] shrink-0 items-center border-b border-ink-200 px-5">
        <Logo />
      </div>

      {/* Workspace switcher */}
      <div className="px-3 pt-4">
        <button
          type="button"
          className="focus-ring flex w-full items-center gap-3 rounded-xl border border-ink-200 px-2.5 py-2 text-left transition-colors hover:bg-ink-50"
        >
          <Avatar person={currentUser} size="md" />
          <span className="flex-1 truncate text-[15px] font-semibold text-ink-900">
            GTM Spaces
          </span>
          <ChevronsUpDown className="h-4 w-4 shrink-0 text-ink-400" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Primary">
        <div className="space-y-6">
          {navGroups.map((group) => (
            <div key={group.id}>
              {group.label && (
                <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-ink-400">
                  {group.label}
                </p>
              )}
              <ul className="space-y-1">
                {group.items.map((item) => (
                  <NavRow
                    key={item.id}
                    item={item}
                    index={rowIndex++}
                    active={item.id === ACTIVE_NAV_ID}
                    onNavigate={onNavigate}
                  />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      {/* Support card */}
      <div className="shrink-0 p-3">
        <button
          type="button"
          className="focus-ring flex w-full items-center gap-2 rounded-xl bg-ink-50 px-4 py-3 text-left transition-colors hover:bg-ink-100"
        >
          <span className="flex-1">
            <Logo />
            <span className="mt-0.5 block text-xs text-ink-500">
              Get Support at Bitscale
            </span>
          </span>
          <ChevronUp className="h-4 w-4 shrink-0 text-ink-400" />
        </button>
      </div>
    </div>
  );
}
