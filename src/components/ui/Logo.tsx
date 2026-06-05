import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function Logo({ className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      {/* The mark is a monochrome SVG authored in black for light backgrounds;
          on dark we invert it to a clean white logo (silhouette stays correct
          because the artwork is only black / white / transparent). */}
      <img
        src="/Bitscale_Logo.svg"
        alt="Bitscale"
        className="h-[22px] w-auto dark:invert"
      />
    </span>
  );
}
