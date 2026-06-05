"use client";

import { forwardRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "icon";
type Size = "sm" | "md" | "icon";

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: Variant;
  size?: Size;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-ink-900 text-ink-50 shadow-card hover:bg-ink-800 disabled:opacity-50",
  secondary:
    "bg-surface text-ink-700 border border-ink-200 shadow-card hover:bg-ink-50 hover:border-ink-300",
  ghost: "bg-transparent text-ink-600 hover:bg-ink-100 hover:text-ink-800",
  icon: "bg-surface text-ink-500 border border-ink-200 hover:bg-ink-50 hover:text-ink-700",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm gap-1.5 rounded-lg",
  md: "h-10 px-4 text-sm gap-2 rounded-lg",
  icon: "h-10 w-10 rounded-lg",
};

/**
 * Animated button primitive with built-in press/hover feedback.
 * Wraps a Framer Motion button so every CTA shares the same micro-interaction.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "secondary", size = "md", className, children, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.97, y: 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={cn(
          "focus-ring inline-flex items-center justify-center whitespace-nowrap font-medium transition-colors duration-200",
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      >
        {children}
      </motion.button>
    );
  },
);

Button.displayName = "Button";
