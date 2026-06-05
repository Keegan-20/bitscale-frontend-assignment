import { Check, ClipboardCheck } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { checklist } from "@/data/grids";
import { toPercent, cn } from "@/lib/utils";

/** Onboarding progress card with an animated bar and a 2×2 checklist. */
export function ProductDemoCard() {
  const completed = checklist.filter((c) => c.done).length;
  const percent = toPercent(completed, checklist.length);

  return (
    <Card interactive className="p-5">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-900">
          <ClipboardCheck className="h-5 w-5 text-white" />
        </span>
        <div>
          <h2 className="text-base font-semibold text-ink-900">
            Complete product demo
          </h2>
          <p className="mt-0.5 text-sm text-ink-500">
            92% of users nailed BitScale after this walkthrough
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <ProgressBar value={percent} className="flex-1" />
        <span className="text-sm font-semibold text-success-600">
          {percent}%
        </span>
      </div>

      <ul className="mt-5 grid grid-flow-col grid-cols-1 grid-rows-4 gap-x-8 gap-y-3.5 sm:grid-cols-2 sm:grid-rows-2">
        {checklist.map((item, i) => (
          <li
            key={item.id}
            className="animate-fade-in-up flex items-center gap-2.5"
            style={{ animationDelay: `${0.3 + i * 0.08}s` }}
          >
            <span
              className={cn(
                "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                item.done
                  ? "border-brand-600 bg-brand-600 text-white"
                  : "border-ink-300 bg-white",
              )}
            >
              {item.done && <Check className="h-3 w-3" strokeWidth={3} />}
            </span>
            <span
              className={cn(
                "text-sm",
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
