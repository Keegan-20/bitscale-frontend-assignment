"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const SLIDES = 4;

/** "Latest from Bitscale" promo card with a video thumbnail + carousel dots. */
export function LatestCard() {
  const [active, setActive] = useState(0);

  return (
    <Card
      interactive
      className="bg-brand-50/60 p-5"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-brand-600">
          Latest from Bitscale
        </h2>
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Slides">
          {Array.from({ length: SLIDES }).map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setActive(i)}
              className="group h-2 py-1"
            >
              <span
                className={cn(
                  "block h-1.5 rounded-full transition-all duration-300 ease-out",
                  i === active
                    ? "w-[22px] bg-brand-600"
                    : "w-2 bg-ink-200 group-hover:bg-ink-300",
                )}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-4">
        {/* Thumbnail */}
        <button
          type="button"
          aria-label="Play walkthrough video"
          className="group relative aspect-[4/3] w-[150px] shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-[#e9eef9] to-[#d6def0] ring-1 ring-inset ring-ink-200/60"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 shadow-card transition-transform duration-200 ease-out group-hover:scale-110 group-active:scale-95">
              <Play className="ml-0.5 h-5 w-5 fill-brand-600 text-brand-600" />
            </span>
          </div>
          <span className="absolute bottom-2 right-2 h-8 w-8 rounded-md bg-white/70 ring-1 ring-white/50" />
        </button>

        {/* Copy */}
        <div className="min-w-0 flex-1">
          <h3 className="text-[15px] font-semibold text-ink-900">
            How to Integrate 2 Way HubSpot
          </h3>
          <p className="mt-1 line-clamp-3 text-sm leading-relaxed text-ink-500">
            This walkthrough covers how you can find the top performing posts on
            LinkedIn based on a keyword and all information of the people who
            posted&hellip;
          </p>
          <p className="mt-3 text-xs font-medium text-ink-400">Posted today</p>
        </div>
      </div>
    </Card>
  );
}
