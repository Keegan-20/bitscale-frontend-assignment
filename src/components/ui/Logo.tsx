import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

/** The Bitscale brand mark + wordmark. */
export function Logo({ className, showWordmark = true }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 26 26"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="26" height="26" rx="7" fill="#16161E" />
        <path
          d="M8 7.5h6.2a3.3 3.3 0 0 1 .9 6.47A3.5 3.5 0 0 1 14.4 18.5H8V7.5Zm2.4 2.1v2.4h3.4a1.2 1.2 0 1 0 0-2.4h-3.4Zm0 4.4v2.4h3.7a1.2 1.2 0 1 0 0-2.4h-3.7Z"
          fill="#fff"
        />
      </svg>
      {showWordmark && (
        <span className="text-[22px] font-bold leading-none tracking-tight text-ink-900">
          Bitscale
        </span>
      )}
    </span>
  );
}
