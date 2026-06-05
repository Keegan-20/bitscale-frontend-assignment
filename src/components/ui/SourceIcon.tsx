import {
  Building2,
  Users,
  FileSpreadsheet,
  MapPin,
  Compass,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { GridSource } from "@/types";

interface SourceIconProps {
  source: GridSource;
  className?: string;
}

/* Brand glyphs that have no faithful Lucide equivalent are inlined as SVG. */

function LinkedInGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <rect width="24" height="24" rx="5" fill="#0A66C2" />
      <path
        fill="#fff"
        d="M7.2 9.4H4.9V18h2.3V9.4ZM6.05 6a1.33 1.33 0 1 0 0 2.66 1.33 1.33 0 0 0 0-2.66ZM19.1 18v-4.72c0-2.53-1.35-3.7-3.16-3.7-1.46 0-2.11.8-2.48 1.37V9.4H11.2c.03.66 0 8.6 0 8.6h2.26v-4.8c0-.2.01-.4.07-.55.16-.4.53-.82 1.15-.82.81 0 1.13.62 1.13 1.52V18h2.29Z"
      />
    </svg>
  );
}

function GoogleGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M21.6 12.23c0-.68-.06-1.34-.17-1.97H12v3.73h5.39a4.6 4.6 0 0 1-2 3.02v2.5h3.23c1.89-1.74 2.98-4.3 2.98-7.28Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.7 0 4.96-.9 6.62-2.43l-3.23-2.5c-.9.6-2.04.96-3.39.96-2.6 0-4.8-1.76-5.59-4.12H3.07v2.58A10 10 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.41 13.9a6 6 0 0 1 0-3.8V7.52H3.07a10 10 0 0 0 0 8.96l3.34-2.58Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.98c1.47 0 2.79.5 3.83 1.5l2.86-2.86A9.6 9.6 0 0 0 12 2a10 10 0 0 0-8.93 5.52L6.4 10.1C7.2 7.74 9.4 5.98 12 5.98Z"
      />
    </svg>
  );
}

function HubSpotGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <path
        fill="#FF7A59"
        d="M16.9 8.7V6.4a1.8 1.8 0 1 0-1.4 0V8.7a5 5 0 0 0-2.4 1.05L7.6 5.84a2 2 0 1 0-1 1.36l5.4 3.84a5 5 0 1 0 4.9-2.34Zm-1.6 8.8a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2Z"
      />
    </svg>
  );
}

/** Maps a grid source to a coloured, branded badge for the table. */
export function SourceIcon({ source, className }: SourceIconProps) {
  const wrap = cn(
    "flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#F3F4F6] bg-white",
    className,
  );

  switch (source) {
    case "linkedin":
      return (
        <span className={cn(wrap, "p-1")}>
          <LinkedInGlyph />
        </span>
      );
    case "google":
      return (
        <span className={cn(wrap, "p-0.5")}>
          <GoogleGlyph />
        </span>
      );
    case "maps":
      return (
        <span className={wrap}>
          <MapPin className="h-4 w-4 fill-[#34A853] text-white" strokeWidth={1.5} />
        </span>
      );
    case "hubspot":
      return (
        <span className={wrap}>
          <HubSpotGlyph />
        </span>
      );
    case "salesnav":
      return (
        <span className={wrap}>
          <Compass className="h-4 w-4 text-[#0a66c2]" />
        </span>
      );
    case "new":
      return (
        <span className={wrap}>
          <Compass className="h-4 w-4 text-brand-600" />
        </span>
      );
    case "company":
      return (
        <span className={wrap}>
          <Building2 className="h-3.5 w-3.5 text-success-600" />
        </span>
      );
    case "people":
      return (
        <span className={wrap}>
          <Users className="h-3.5 w-3.5 text-[#7c3aed]" />
        </span>
      );
    case "csv":
      return (
        <span className={wrap}>
          <FileSpreadsheet className="h-3.5 w-3.5 text-[#f97316]" />
        </span>
      );
    case "factors":
      return (
        <span className={cn(wrap, "text-[11px] font-bold text-[#e5484d]")}>
          F
        </span>
      );
    case "workbook":
    default:
      return (
        <span className={cn(wrap, "text-[11px] font-bold text-ink-500")}>
          W
        </span>
      );
  }
}
