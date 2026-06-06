"use client";

import { Menu, Coins } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { currentUser } from "@/data/people";
import { planUsage } from "@/data/grids";

interface TopbarProps {
  onOpenSidebar: () => void;
}

export function Topbar({ onOpenSidebar }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-[68px] items-center gap-3 border-b border-ink-200 bg-surface/85 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      {/* Mobile: hamburger + compact logo */}
      <button
        type="button"
        onClick={onOpenSidebar}
        aria-label="Open navigation menu"
        className="focus-ring -ml-1 flex h-10 w-10 items-center justify-center rounded-lg text-ink-600 hover:bg-ink-100 lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>
      <div className="lg:hidden">
        <Logo showWordmark={false} />
      </div>

      <div className="ml-auto flex items-center gap-2.5 sm:gap-4">
        <ThemeToggle />

        {/* Credits + plan */}
        <div className="animate-fade-in-up flex items-center gap-1.5 rounded-xl p-2 bg-[#E8F3EC] dark:bg-[#15271d]">
          <span className="flex items-center gap-1.5 px-1">
            <Coins className="h-4 w-4 text-success-600" />
            <span className="hidden text-sm font-medium  text-success-700 sm:inline">
              {planUsage.used}/{planUsage.total}
            </span>
            <span className="text-sm font-medium text-success-700 sm:hidden">
              {Math.round(planUsage.used / 1000)}k
            </span>
          </span>
          <span className="font-lato rounded-full bg-success-500 px-2.5 py-1 text-xs font-semibold text-white whitespace-nowrap">
            {planUsage.planName}
          </span>
        </div>

        <button
          type="button"
          aria-label="Account menu"
          className="focus-ring rounded-full transition-transform hover:scale-105"
        >
          <Avatar person={currentUser} size="lg" ring />
        </button>
      </div>
    </header>
  );
}
