import type { LucideIcon } from "lucide-react";

/** A single navigation entry in the sidebar. */
export interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  href: string;
  /** Renders a small pill (e.g. the "rocket" badge on Playbooks). */
  badge?: NavBadge;
  /** Shows a trailing chevron when the item is the active route. */
  hasChevron?: boolean;
}

export interface NavBadge {
  icon?: LucideIcon;
  label?: string;
  tone: "amber" | "brand";
}

export interface NavGroup {
  id: string;
  label?: string;
  items: NavItem[];
}

/** A teammate reference used for avatars / "edited by". */
export interface Person {
  id: string;
  name: string;
  avatarColor: string;
  initials: string;
  avatar?: string;
}

/** The visual source type for a grid row (LinkedIn, Google, CSV, …). */
export type GridSource =
  | "workbook"
  | "linkedin"
  | "salesnav"
  | "company"
  | "csv"
  | "people"
  | "maps"
  | "google"
  | "factors"
  | "hubspot"
  | "new";

/** A row in the "My Grids" table. */
export interface Grid {
  id: string;
  name: string;
  source: GridSource;
  editedBy: Person;
  lastEdited: string;
  starred: boolean;
  /** Workbook rows can be expanded to reveal child grids. */
  expandable?: boolean;
  /** Small overlapping source icons shown for workbook rows. */
  sources?: GridSource[];
  children?: Grid[];
}

/** A step in the onboarding / product-demo checklist. */
export interface ChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

export type GridTab = "my-grids" | "starred";
