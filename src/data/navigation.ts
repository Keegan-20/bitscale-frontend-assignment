import {
  LayoutDashboard,
  BookOpen,
  Blocks,
  FileText,
  Settings,
  Rocket,
} from "lucide-react";
import type { NavGroup } from "@/types";

export const navGroups: NavGroup[] = [
  {
    id: "home",
    label: "Home",
    items: [
      {
        id: "dashboard",
        label: "My Dashboard",
        icon: LayoutDashboard,
        href: "/",
        hasChevron: true,
      },
      {
        id: "playbooks",
        label: "Playbooks",
        icon: BookOpen,
        href: "/playbooks",
        badge: { icon: Rocket, tone: "amber" },
      },
      {
        id: "integrations",
        label: "Integrations",
        icon: Blocks,
        href: "/integrations",
      },
    ],
  },
  {
    id: "other",
    label: "Other",
    items: [
      {
        id: "documentation",
        label: "Documentation",
        icon: FileText,
        href: "/documentation",
      },
      {
        id: "settings",
        label: "Settings",
        icon: Settings,
        href: "/settings",
      },
    ],
  },
];

/** The route considered "active" for this static demo. */
export const ACTIVE_NAV_ID = "dashboard";
