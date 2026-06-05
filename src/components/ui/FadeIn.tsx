import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FadeInProps {
  children: ReactNode;
  /** Delay in seconds before the fade begins (used to stagger sections). */
  delay?: number;
  className?: string;
  as?: ElementType;
  style?: CSSProperties;
}

/**
 * CSS-driven fade + rise on mount. Runs without JS/rAF (so it is reliable on
 * first paint) and is disabled automatically under `prefers-reduced-motion`.
 */
export function FadeIn({
  children,
  delay = 0,
  className,
  as: Tag = "div",
  style,
}: FadeInProps) {
  return (
    <Tag
      className={cn("animate-fade-in-up", className)}
      style={{ animationDelay: delay ? `${delay}s` : undefined, ...style }}
    >
      {children}
    </Tag>
  );
}
