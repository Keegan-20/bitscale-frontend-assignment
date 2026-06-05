import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Person } from "@/types";

interface AvatarProps {
  person: Pick<Person, "name" | "initials" | "avatarColor" | "avatar">;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
  ring?: boolean;
}

const sizeMap = {
  xs: "h-5 w-5 text-[9px]",
  sm: "h-7 w-7 text-[10px]",
  md: "h-8 w-8 text-xs",
  lg: "h-12 w-12 text-sm",
} as const;

/**
 * Initial-based avatar. Uses a deterministic per-person colour so the same
 * teammate always renders identically across the dashboard.
 */
export function Avatar({ person, size = "md", className, ring }: AvatarProps) {
  return (
    <span
      aria-label={person.name}
      title={person.name}
      style={person.avatar ? undefined : { backgroundColor: person.avatarColor }}
      className={cn(
        "relative inline-flex shrink-0 select-none items-center justify-center rounded-full border border-[#F3F4F6] font-semibold text-white overflow-hidden",
        sizeMap[size],
        ring && "ring-2 ring-white",
        className,
      )}
    >
      {person.avatar ? (
        <Image src={person.avatar} alt={person.name} fill className="object-cover object-top scale-[1.7]" />
      ) : (
        person.initials
      )}
    </span>
  );
}
