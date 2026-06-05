import type { ChecklistItem, Grid } from "@/types";
import { people } from "./people";

const DATE = "06 Aug, 2025";

export const grids: Grid[] = [
  {
    id: "workbook-1",
    name: "Workbook - Testing design Ideas for grid and workbook",
    source: "workbook",
    editedBy: people.sam,
    lastEdited: DATE,
    starred: false,
    expandable: true,
    sources: ["people", "salesnav", "company"],
    children: [
      {
        id: "wb-child-1",
        name: "Prospects — Q3 outreach",
        source: "people",
        editedBy: people.sam,
        lastEdited: DATE,
        starred: false,
      },
      {
        id: "wb-child-2",
        name: "Target accounts — Enterprise",
        source: "company",
        editedBy: people.chris,
        lastEdited: DATE,
        starred: false,
      },
    ],
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    source: "linkedin",
    editedBy: people.chris,
    lastEdited: DATE,
    starred: false,
  },
  {
    id: "sales-nav",
    name: "Sales nav",
    source: "salesnav",
    editedBy: people.jone,
    lastEdited: DATE,
    starred: false,
  },
  {
    id: "find-company",
    name: "find company",
    source: "company",
    editedBy: people.alex,
    lastEdited: DATE,
    starred: true,
  },
  {
    id: "import-csv",
    name: "import csv",
    source: "csv",
    editedBy: people.drew,
    lastEdited: DATE,
    starred: true,
  },
  {
    id: "find-people",
    name: "Find people",
    source: "people",
    editedBy: people.jone,
    lastEdited: DATE,
    starred: true,
  },
  {
    id: "google-maps",
    name: "Google maps",
    source: "maps",
    editedBy: people.jone,
    lastEdited: DATE,
    starred: false,
  },
  {
    id: "google-search",
    name: "google search results",
    source: "google",
    editedBy: people.jone,
    lastEdited: DATE,
    starred: false,
  },
  {
    id: "factors",
    name: "factors",
    source: "factors",
    editedBy: people.jone,
    lastEdited: DATE,
    starred: false,
  },
  {
    id: "hubspot-list",
    name: "Hubspot List - 10 (05 Aug 25)",
    source: "hubspot",
    editedBy: people.jone,
    lastEdited: DATE,
    starred: true,
  },
];

export const checklist: ChecklistItem[] = [
  { id: "data-list", label: "Create your data list", done: true },
  { id: "integration", label: "Connect an integration", done: true },
  { id: "bitagent", label: "Learn about BitAgent", done: true },
  { id: "waterfall", label: "Customise waterfall providers", done: false },
];

export const planUsage = {
  used: 450000,
  total: 5500000,
  planName: "Booster Plan",
};
