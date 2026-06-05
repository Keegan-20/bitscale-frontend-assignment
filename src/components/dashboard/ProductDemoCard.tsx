"use client";

import { useState } from "react";
import { Check, ClipboardCheck, PartyPopper } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { checklist as initialChecklist } from "@/data/grids";
import { toPercent, cn } from "@/lib/utils";

/** Onboarding progress card with an animated bar and a 2×2 checklist. */
export function ProductDemoCard() {
  const [items, setItems] = useState(initialChecklist);

  const toggle = (id: string) =>
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );

  const completed = items.filter((c) => c.done).length;
  const percent = toPercent(completed, items.length);
  const isComplete = percent === 100;

  return (
    <Card interactive className="p-5">
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-500",
            isComplete ? "bg-success-600" : "bg-ink-900",
          )}
        >
          {isComplete
            ? <PartyPopper className="h-5 w-5 text-white" />
            : <ClipboardCheck className="h-5 w-5 text-ink-50" />}
        </span>
        <div>
          <h2 className="text-base font-semibold text-ink-900">
            Complete product demo
          </h2>
          <p className={cn("mt-0.5 text-sm transition-colors duration-500", isComplete ? "text-success-600 font-medium" : "text-ink-500")}>
            {isComplete
              ? "You've mastered BitScale — well done!"
              : "92% of users nailed BitScale after this walkthrough"}
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <ProgressBar value={percent} className="flex-1" />
        {isComplete ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-success-600 px-2.5 py-0.5 text-xs font-semibold text-white">
            <Check className="h-3 w-3" strokeWidth={3} />
            100%
          </span>
        ) : (
          <span className="text-sm font-semibold text-success-600">
            {percent}%
          </span>
        )}
      </div>

      <ul className="mt-5 grid grid-flow-col grid-cols-1 grid-rows-4 gap-x-8 gap-y-3.5 sm:grid-cols-2 sm:grid-rows-2">
        {items.map((item, i) => (
          <li
            key={item.id}
            className="animate-fade-in-up flex items-center gap-2.5"
            style={{ animationDelay: `${0.3 + i * 0.08}s` }}
          >
            <button
              type="button"
              aria-pressed={item.done}
              aria-label={item.label}
              onClick={() => toggle(item.id)}
              className={cn(
                "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                item.done
                  ? "border-brand-600 bg-brand-600 text-white"
                  : "border-ink-300 bg-surface hover:border-brand-400",
              )}
            >
              {item.done && <Check className="h-3 w-3" strokeWidth={3} />}
            </button>
            <span
              onClick={() => toggle(item.id)}
              className={cn(
                "cursor-pointer select-none text-sm",
                item.done ? "text-ink-700" : "text-ink-500",
              )}
            >
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
