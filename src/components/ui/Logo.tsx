import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function Logo({ className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <img
        src="/Bitscale_Logo.svg"
        alt="Bitscale"
        className="h-[22px] w-auto"
      />
    </span>
  );
}
