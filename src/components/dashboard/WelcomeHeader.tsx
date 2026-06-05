"use client";

import { useState } from "react";
import { Building2, UserSearch, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FindPeopleModal } from "@/components/dashboard/FindPeopleModal";
import { NEW_GRID_EVENT } from "@/components/dashboard/GridsSection";
import { currentUser } from "@/data/people";

/** Greeting row with the three primary dashboard actions. */
export function WelcomeHeader() {
  const firstName = currentUser.name.split(" ")[0];
  const [findPeopleOpen, setFindPeopleOpen] = useState(false);

  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
      <div>
        <h1 className="text-lg font-bold tracking-tight text-ink-900">
          Welcome back, {firstName}!
        </h1>
        <p className="mt-1 text-[15px] text-[#6B7280]">
          Here&apos;s your daily scoop on Bitscale!
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button variant="secondary">
          <Building2 className="h-[18px] w-[18px] text-success-600" />
          Find Companies
        </Button>
        <Button variant="secondary" onClick={() => setFindPeopleOpen(true)}>
          <UserSearch className="h-[18px] w-[18px] text-brand-800" />
          Find People
        </Button>
        <Button
          variant="primary"
          onClick={() => window.dispatchEvent(new Event(NEW_GRID_EVENT))}
        >
          <Plus className="h-[18px] w-[18px]" />
          New Grid
        </Button>
      </div>

      <FindPeopleModal
        open={findPeopleOpen}
        onClose={() => setFindPeopleOpen(false)}
      />
    </div>
  );
}
