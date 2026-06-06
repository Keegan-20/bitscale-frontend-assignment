"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type FormEvent,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import EmptyIllustrationSrc from "../../../public/EmptyIllustration.png";
import FileSearchSrc from "../../../public/file-search.png";
import {
  X,
  ArrowLeft,
  ChevronDown,
  Search,
  Eye,
  Lock,
  Bookmark,
  UserPlus,
  Briefcase,
  Globe,
  LocateFixed,
  MapPin,
  Users,
  Workflow,
  ExternalLink,
  Loader2,
  Trash2,
  Check,
  type LucideProps,
} from "lucide-react";

interface FindPeopleModalProps {
  open: boolean;
  onClose: () => void;
}

interface FilterField {
  id: string;
  label: string;
  example: string;
  icon: ComponentType<LucideProps>;
}

const FILTERS: FilterField[] = [
  { id: "job-title", label: "Job Title", example: "E.g: Manager, Software Engineer", icon: Briefcase },
  { id: "company-website", label: "Company Website", example: "Eg: Google.com, LinkedIn.com", icon: Globe },
  { id: "person-location", label: "Person Location", example: "Eg: London, Great New York City", icon: LocateFixed },
  { id: "company-location", label: "Company Location", example: "E.g: United States, UAE", icon: MapPin },
  { id: "company-headcount", label: "Company Headcount", example: "E.g: 11-50 , 10000+", icon: Users },
  { id: "management-level", label: "Management Level", example: "E.g: Owner, Founder", icon: Workflow },
];

type ColumnKey =
  | "name"
  | "title"
  | "headline"
  | "linkedin"
  | "company"
  | "companyUrl"
  | "companySize";

const COLUMNS: { key: ColumnKey; label: string; width: number }[] = [
  { key: "name", label: "Name", width: 140 },
  { key: "title", label: "Title", width: 120 },
  { key: "headline", label: "Headline", width: 150 },
  { key: "linkedin", label: "LinkedIn URL", width: 150 },
  { key: "company", label: "Company", width: 110 },
  { key: "companyUrl", label: "Company URL", width: 130 },
  { key: "companySize", label: "Company Size", width: 120 },
];

const TABLE_WIDTH = COLUMNS.reduce((w, c) => w + c.width, 0);

interface Person {
  id: string;
  name: string;
  title: string;
  headline: string;
  linkedin: string;
  company: string;
  companyUrl: string;
  companySize: string;
  personLocation: string;
  companyLocation: string;
}

const PEOPLE: Person[] = [
  { id: "1", name: "Sarah Chen", title: "VP of Engineering", headline: "Scaling teams & platforms at high growth startups", linkedin: "linkedin.com/in/sarahchen", company: "Stripe", companyUrl: "stripe.com", companySize: "5000+", personLocation: "San Francisco", companyLocation: "United States" },
  { id: "2", name: "Marcus Holloway", title: "Head of Growth", headline: "Demand gen, lifecycle & GTM strategy", linkedin: "linkedin.com/in/mholloway", company: "Notion", companyUrl: "notion.so", companySize: "1001-5000", personLocation: "New York", companyLocation: "United States" },
  { id: "3", name: "Priya Nair", title: "Senior Product Manager", headline: "0→1 product builder, ex-Google", linkedin: "linkedin.com/in/priyanair", company: "Figma", companyUrl: "figma.com", companySize: "1001-5000", personLocation: "London", companyLocation: "United Kingdom" },
  { id: "4", name: "David Okonkwo", title: "Founder & CEO", headline: "Building the future of developer tooling", linkedin: "linkedin.com/in/dokonkwo", company: "Linear", companyUrl: "linear.app", companySize: "51-200", personLocation: "Austin", companyLocation: "United States" },
  { id: "5", name: "Elena Rossi", title: "Director of Sales", headline: "Enterprise SaaS revenue leader", linkedin: "linkedin.com/in/elenarossi", company: "Datadog", companyUrl: "datadoghq.com", companySize: "5000+", personLocation: "New York", companyLocation: "United States" },
  { id: "6", name: "James Whitfield", title: "Staff Software Engineer", headline: "Distributed systems & infra at scale", linkedin: "linkedin.com/in/jwhitfield", company: "Vercel", companyUrl: "vercel.com", companySize: "201-500", personLocation: "Austin", companyLocation: "United States" },
  { id: "7", name: "Aisha Rahman", title: "Chief Marketing Officer", headline: "Brand, content & category creation", linkedin: "linkedin.com/in/aisharahman", company: "Airtable", companyUrl: "airtable.com", companySize: "501-1000", personLocation: "Dubai", companyLocation: "UAE" },
  { id: "8", name: "Tom Bergström", title: "Engineering Manager", headline: "Leading frontend platform teams", linkedin: "linkedin.com/in/tbergstrom", company: "Supabase", companyUrl: "supabase.com", companySize: "51-200", personLocation: "Stockholm", companyLocation: "Sweden" },
  // Locked rows — shown blurred behind the upgrade CTA.
  { id: "9",  name: "Natalie Kim",     title: "Head of Product",          headline: "Zero-to-one product leadership at B2B SaaS", linkedin: "linkedin.com/in/nataliekim",   company: "Loom",      companyUrl: "loom.com",       companySize: "201-500",   personLocation: "San Francisco", companyLocation: "United States" },
  { id: "10", name: "Ravi Shankar",    title: "Solutions Engineer",       headline: "Technical pre-sales & enterprise onboarding",  linkedin: "linkedin.com/in/ravishankar", company: "Snowflake", companyUrl: "snowflake.com",  companySize: "5000+",     personLocation: "Seattle",       companyLocation: "United States" },
  { id: "11", name: "Clara Dubois",    title: "Senior Designer",          headline: "Systems design & brand at consumer scale",     linkedin: "linkedin.com/in/claradubois", company: "Canva",     companyUrl: "canva.com",      companySize: "5000+",     personLocation: "Paris",         companyLocation: "France"        },
  { id: "12", name: "Leo Martínez",    title: "DevRel Engineer",          headline: "Building developer communities & OSS",         linkedin: "linkedin.com/in/leomartinez", company: "HashiCorp", companyUrl: "hashicorp.com",  companySize: "1001-5000", personLocation: "Mexico City",   companyLocation: "Mexico"        },
  { id: "13", name: "Sophie Andersen", title: "VP of Customer Success",   headline: "NRR-focused CS leadership at PLG companies",   linkedin: "linkedin.com/in/sophiea",     company: "Intercom",  companyUrl: "intercom.com",   companySize: "1001-5000", personLocation: "Dublin",        companyLocation: "Ireland"       },
  { id: "14", name: "Owen Fletcher",   title: "Principal Engineer",       headline: "Platform engineering & inner-source programs",  linkedin: "linkedin.com/in/owenfletcher",company: "Shopify",   companyUrl: "shopify.com",    companySize: "5000+",     personLocation: "Ottawa",        companyLocation: "Canada"        },
  { id: "15", name: "Mei Lin",         title: "Growth Product Manager",   headline: "Activation, retention & monetisation loops",   linkedin: "linkedin.com/in/meilin",      company: "Duolingo",  companyUrl: "duolingo.com",   companySize: "1001-5000", personLocation: "Pittsburgh",    companyLocation: "United States" },
];

// Maps each left-panel filter to the person field it searches against.
const FILTER_FIELD: Record<string, keyof Person> = {
  "job-title": "title",
  "company-website": "companyUrl",
  "person-location": "personLocation",
  "company-location": "companyLocation",
  "company-headcount": "companySize",
  "management-level": "title",
};

/* ---------------- Saved searches ---------------- */

interface SavedSearch {
  id: string;
  name: string;
  keyword: string;
  filterValues: Record<string, string>;
  createdAt: number;
}

const STORAGE_KEY = "bitscale:find-people:saved-searches";

function loadSavedSearches(): SavedSearch[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SavedSearch[]) : [];
  } catch {
    return [];
  }
}

function persistSavedSearches(list: SavedSearch[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    /* ignore quota / unavailable storage */
  }
}

// The human-readable filter values a saved search captured.
function searchChips(s: SavedSearch): { label: string; value: string }[] {
  const chips: { label: string; value: string }[] = [];
  if (s.keyword.trim()) chips.push({ label: "Keyword", value: s.keyword.trim() });
  for (const f of FILTERS) {
    const v = s.filterValues[f.id]?.trim();
    if (v) chips.push({ label: f.label, value: v });
  }
  return chips;
}

function timeAgo(ts: number): string {
  const mins = Math.floor((Date.now() - ts) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

// Soft avatar palettes, picked deterministically per row.
const AVATAR_STYLES = [
  "bg-[#EEF4FF] text-[#3538CD]",
  "bg-[#FDF2FA] text-[#C11574]",
  "bg-[#ECFDF3] text-[#027A48]",
  "bg-[#FFF6ED] text-[#C4320A]",
  "bg-[#F4F3FF] text-[#5925DC]",
  "bg-[#FFF1F3] text-[#C01048]",
  "bg-[#EFF8FF] text-[#175CD3]",
  "bg-[#F0FDF9] text-[#107569]",
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

// Renders the cell content for a given person + column.
function renderCell(person: Person, key: ColumnKey, index: number) {
  switch (key) {
    case "name":
      return (
        <div className="flex w-full min-w-0 items-center gap-2">
          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${
              AVATAR_STYLES[index % AVATAR_STYLES.length]
            }`}
          >
            {initials(person.name)}
          </span>
          <span className="truncate font-medium text-ink-900" title={person.name}>
            {person.name}
          </span>
        </div>
      );
    case "title":
      return (
        <span className="block w-full truncate text-ink-700" title={person.title}>
          {person.title}
        </span>
      );
    case "headline":
      return (
        <span className="block w-full truncate text-ink-500" title={person.headline}>
          {person.headline}
        </span>
      );
    case "linkedin":
      return (
        <a
          href={`https://${person.linkedin}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          title={person.linkedin}
          className="flex w-full min-w-0 items-center gap-1 text-[#175CD3] hover:underline dark:text-[#6ea8ff]"
        >
          <ExternalLink className="h-3 w-3 shrink-0" />
          <span className="truncate">{person.linkedin}</span>
        </a>
      );
    case "company":
      return (
        <span className="block w-full truncate font-medium text-ink-800" title={person.company}>
          {person.company}
        </span>
      );
    case "companyUrl":
      return (
        <a
          href={`https://${person.companyUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          title={person.companyUrl}
          className="flex w-full min-w-0 items-center gap-1 text-[#175CD3] hover:underline dark:text-[#6ea8ff]"
        >
          <ExternalLink className="h-3 w-3 shrink-0" />
          <span className="truncate">{person.companyUrl}</span>
        </a>
      );
    case "companySize":
      return (
        <span className="inline-flex items-center rounded-full bg-ink-100 px-2 py-0.5 text-[11px] font-medium text-ink-600">
          {person.companySize}
        </span>
      );
  }
}

export function FindPeopleModal({ open, onClose }: FindPeopleModalProps) {
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [previewed, setPreviewed] = useState(false);
  const [upgradeStep, setUpgradeStep] = useState<"idle" | "loading" | "success" | "requested">("idle");
  const [mobileView, setMobileView] = useState<"filters" | "results">("filters");

  // Filter inputs.
  const [keyword, setKeyword] = useState("");
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});
  const [expanded, setExpanded] = useState<string | null>(null);

  // Saved searches.
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>([]);
  const [savedOpen, setSavedOpen] = useState(false);
  const [saveOpen, setSaveOpen] = useState(false);
  const [searchName, setSearchName] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const savedRef = useRef<HTMLDivElement>(null);
  const saveRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  // Hydrate saved searches from localStorage once on mount.
  useEffect(() => setSavedSearches(loadSavedSearches()), []);

  // Reset demo state each time the modal closes so it always opens empty.
  useEffect(() => {
    if (!open) {
      setLoading(false);
      setPreviewed(false);
      setUpgradeStep("idle");
      setKeyword("");
      setFilterValues({});
      setExpanded(null);
      setSavedOpen(false);
      setSaveOpen(false);
      setSearchName("");
      setToast(null);
      setMobileView("filters");
    }
  }, [open]);

  // Close the saved-search popovers when clicking outside them.
  useEffect(() => {
    if (!savedOpen && !saveOpen) return;
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (savedOpen && savedRef.current && !savedRef.current.contains(t))
        setSavedOpen(false);
      if (saveOpen && saveRef.current && !saveRef.current.contains(t))
        setSaveOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [savedOpen, saveOpen]);

  // Has the user entered anything to search on yet?
  const hasAnyInput =
    keyword.trim().length > 0 ||
    Object.values(filterValues).some((v) => v.trim().length > 0);

  // Active filters, used both for matching and for the removable chips.
  const activeFilters = [
    ...(keyword.trim()
      ? [{ id: "keyword", label: "Keyword", value: keyword.trim() }]
      : []),
    ...FILTERS.filter((f) => filterValues[f.id]?.trim()).map((f) => ({
      id: f.id,
      label: f.label,
      value: filterValues[f.id].trim(),
    })),
  ];

  // Results are derived live from the filters once the user has previewed.
  const results = useMemo(() => {
    if (!previewed) return [];
    const kw = keyword.trim().toLowerCase();
    const active = Object.entries(filterValues).filter(([, v]) => v.trim());
    return PEOPLE.filter((p) => {
      const kwMatch =
        !kw ||
        [p.name, p.title, p.headline, p.company].some((f) =>
          f.toLowerCase().includes(kw),
        );
      const filterMatch = active.every(([id, val]) => {
        const field = FILTER_FIELD[id];
        return String(p[field]).toLowerCase().includes(val.trim().toLowerCase());
      });
      return kwMatch && filterMatch;
    });
  }, [previewed, keyword, filterValues]);

  const clearFilter = (id: string) => {
    if (id === "keyword") setKeyword("");
    else setFilterValues((v) => ({ ...v, [id]: "" }));
  };

  const clearAll = () => {
    setKeyword("");
    setFilterValues({});
    setExpanded(null);
  };

  // Escape to close + lock background scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  // Simulate fetching results before revealing the table.
  const handlePreview = () => {
    if (loading) return;
    setLoading(true);
    window.setTimeout(() => {
      setPreviewed(true);
      setLoading(false);
      setMobileView("results");
    }, 650);
  };

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((t) => (t === msg ? null : t)), 2200);
  };

  const persistAndSet = (next: SavedSearch[]) => {
    setSavedSearches(next);
    persistSavedSearches(next);
  };

  // Open the save popover, pre-filling a sensible default name.
  const openSaveForm = () => {
    const suggested = activeFilters.map((f) => f.value).slice(0, 2).join(" · ");
    setSearchName(suggested || "Untitled search");
    setSavedOpen(false);
    setSaveOpen(true);
  };

  const handleSaveSubmit = (e: FormEvent) => {
    e.preventDefault();
    const entry: SavedSearch = {
      id: Date.now().toString(36),
      name: searchName.trim() || "Untitled search",
      keyword,
      filterValues: { ...filterValues },
      createdAt: Date.now(),
    };
    persistAndSet([entry, ...savedSearches]);
    setSaveOpen(false);
    setSearchName("");
    showToast("Search saved");
  };

  // Apply a saved search's filters and immediately load its results.
  const applySearch = (s: SavedSearch) => {
    setKeyword(s.keyword);
    setFilterValues({ ...s.filterValues });
    setExpanded(null);
    setSavedOpen(false);
    setLoading(true);
    window.setTimeout(() => {
      setPreviewed(true);
      setLoading(false);
      setMobileView("results");
    }, 650);
    showToast(`Applied “${s.name}”`);
  };

  const deleteSearch = (id: string) => {
    persistAndSet(savedSearches.filter((s) => s.id !== id));
  };

  if (!mounted || !open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Find People"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-transparent"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Dialog */}
      <div className="animate-fade-in-up relative z-10 flex h-[82vh] max-h-[720px] w-full max-w-[1200px] flex-col overflow-hidden rounded-2xl bg-surface shadow-pop lg:flex-row">
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="focus-ring absolute right-2 top-2 z-20 flex h-6 w-6 items-center justify-center rounded-full text-ink-400 transition-colors hover:bg-ink-100 hover:text-ink-700"
        >
          <X className="h-3.5 w-3.5" />
        </button>

        {/* ---------------- Left: filters ---------------- */}
        <div className={`w-full flex-col border-b border-ink-200 lg:flex lg:h-full lg:w-[380px] lg:shrink-0 lg:border-b-0 lg:border-r ${mobileView === "filters" ? "flex h-full overflow-hidden" : "hidden"}`}>
          <div className="flex items-center justify-between px-6 pb-4 pt-6">
            <h2 className="text-xl font-bold text-ink-900">Find People</h2>
            <div className="relative" ref={savedRef}>
              <button
                type="button"
                onClick={() => {
                  setSaveOpen(false);
                  setSavedOpen((o) => !o);
                }}
                className="focus-ring inline-flex items-center gap-2 rounded-lg bg-ink-50 px-3 py-2 text-sm font-medium text-ink-700 transition-colors hover:bg-ink-100"
              >
                <ChevronDown
                  className={`h-4 w-4 text-ink-400 transition-transform ${
                    savedOpen ? "rotate-180" : ""
                  }`}
                />
                Saved Search
                {savedSearches.length > 0 && (
                  <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-ink-900 px-1.5 text-[11px] font-semibold text-ink-50">
                    {savedSearches.length}
                  </span>
                )}
              </button>

              {savedOpen && (
                <div className="animate-fade-in-up absolute right-0 top-full z-30 mt-2 w-[320px] overflow-hidden rounded-xl border border-ink-200 bg-surface shadow-pop">
                  <div className="flex items-center justify-between border-b border-ink-100 px-3.5 py-2.5">
                    <span className="text-xs font-semibold text-ink-700">
                      Saved Searches
                    </span>
                    {savedSearches.length > 0 && (
                      <span className="text-[11px] text-ink-400">
                        {savedSearches.length} saved
                      </span>
                    )}
                  </div>

                  {savedSearches.length === 0 ? (
                    <div className="px-6 py-8 text-center">
                      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-ink-50">
                        <Bookmark className="h-4 w-4 text-ink-400" />
                      </div>
                      <p className="mt-3 text-xs font-semibold text-ink-600">
                        No saved searches yet
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-ink-400">
                        Apply filters, then hit{" "}
                        <span className="font-medium text-ink-500">Save Search</span>{" "}
                        to reuse them anytime.
                      </p>
                    </div>
                  ) : (
                    <div className="scrollbar-thin max-h-[300px] overflow-y-auto py-1">
                      {savedSearches.map((s) => {
                        const chips = searchChips(s);
                        return (
                          <div
                            key={s.id}
                            className="group flex items-start gap-1 px-1.5"
                          >
                            <button
                              type="button"
                              onClick={() => applySearch(s)}
                              className="flex min-w-0 flex-1 flex-col gap-1.5 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-ink-50"
                            >
                              <div className="flex items-center gap-2">
                                <span className="truncate text-xs font-semibold text-ink-800">
                                  {s.name}
                                </span>
                                <span className="shrink-0 text-[10px] text-ink-400">
                                  {timeAgo(s.createdAt)}
                                </span>
                              </div>
                              <div className="flex flex-wrap gap-1">
                                {chips.slice(0, 3).map((c, i) => (
                                  <span
                                    key={i}
                                    className="inline-flex max-w-[120px] items-center rounded-full border border-ink-200 bg-ink-50 px-1.5 py-0.5 text-[10px] text-ink-600"
                                  >
                                    <span className="truncate">{c.value}</span>
                                  </span>
                                ))}
                                {chips.length > 3 && (
                                  <span className="self-center text-[10px] text-ink-400">
                                    +{chips.length - 3}
                                  </span>
                                )}
                              </div>
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteSearch(s.id)}
                              aria-label={`Delete ${s.name}`}
                              className="mt-1.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-ink-400 opacity-0 transition-all hover:bg-rose-50 hover:text-rose-600 focus-visible:opacity-100 group-hover:opacity-100 dark:hover:bg-rose-500/10 dark:hover:text-rose-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Scrollable filter list */}
          <div className="scrollbar-thin flex-1 overflow-y-auto px-6">
            {/* People Keyword (with input) */}
            <div className="border-b border-ink-200 py-3.5">
              <div className="flex items-center gap-2">
                <UserPlus className="h-5 w-5 shrink-0 text-ink-900" strokeWidth={2} />
                <span className="text-sm font-semibold text-ink-900">
                  People Keyword
                </span>
              </div>
              <div className="relative mt-3">
                <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Enter single keyword here..."
                  className="w-full border-0 bg-transparent pb-2 pl-5 text-sm text-ink-800 placeholder:text-ink-400 focus:outline-none"
                />
                <span className="absolute inset-x-0 bottom-0 h-px bg-ink-200" />
              </div>
            </div>

            {/* Collapsible filter rows */}
            {FILTERS.map(({ id, label, example, icon: Icon }) => {
              const value = filterValues[id] ?? "";
              const hasValue = value.trim().length > 0;
              const isOpen = expanded === id;
              return (
                <div key={id} className="border-b border-ink-200">
                  <button
                    type="button"
                    onClick={() => setExpanded(isOpen ? null : id)}
                    className="group flex w-full items-start gap-2 py-3.5 text-left"
                  >
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-ink-900" strokeWidth={2} />
                    <div className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-ink-900">
                        {label}
                        {hasValue && (
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        )}
                      </span>
                      <span
                        className={`mt-0.5 block truncate text-xs ${
                          hasValue ? "text-ink-700" : "text-ink-400"
                        }`}
                      >
                        {hasValue ? value : example}
                      </span>
                    </div>
                    <ChevronDown
                      className={`mt-1 h-3.5 w-3.5 shrink-0 text-ink-400 transition-transform ${
                        isOpen ? "rotate-180" : "group-hover:translate-y-0.5"
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="animate-fade-in-up pb-3.5">
                      <input
                        type="text"
                        autoFocus
                        value={value}
                        onChange={(e) =>
                          setFilterValues((v) => ({ ...v, [id]: e.target.value }))
                        }
                        placeholder={example}
                        className="focus-ring w-full rounded-lg border border-ink-200 bg-surface px-3 py-2 text-xs text-ink-800 placeholder:text-ink-400 focus:border-ink-300 focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Footer actions */}
          <div className="flex items-center gap-3 px-6 py-5">
            <div className="relative shrink-0" ref={saveRef}>
              <button
                type="button"
                onClick={() => (saveOpen ? setSaveOpen(false) : openSaveForm())}
                disabled={!hasAnyInput}
                title={hasAnyInput ? undefined : "Enter a keyword or filter to save"}
                className="focus-ring inline-flex h-11 items-center gap-2 rounded-lg bg-ink-50 px-4 text-sm font-semibold text-ink-700 transition-colors hover:bg-ink-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Image src={FileSearchSrc} alt="" className="h-4 w-4" />
                Save Search
              </button>

              {saveOpen && (
                <form
                  onSubmit={handleSaveSubmit}
                  className="animate-fade-in-up absolute bottom-full left-0 z-30 mb-2 w-[290px] rounded-xl border border-ink-200 bg-surface p-3 shadow-pop"
                >
                  <label
                    htmlFor="save-search-name"
                    className="block text-xs font-semibold text-ink-700"
                  >
                    Name this search
                  </label>
                  <input
                    id="save-search-name"
                    autoFocus
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                    placeholder="e.g. Engineers at Vercel"
                    className="focus-ring mt-2 w-full rounded-lg border border-ink-200 px-3 py-2 text-xs text-ink-800 placeholder:text-ink-400 focus:border-ink-300 focus:outline-none"
                  />
                  {activeFilters.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {activeFilters.slice(0, 4).map((f) => (
                        <span
                          key={f.id}
                          className="rounded-full bg-ink-50 px-2 py-0.5 text-[10px] font-medium text-ink-500"
                        >
                          {f.label}
                        </span>
                      ))}
                      {activeFilters.length > 4 && (
                        <span className="self-center text-[10px] text-ink-400">
                          +{activeFilters.length - 4}
                        </span>
                      )}
                    </div>
                  )}
                  <div className="mt-3 flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSaveOpen(false)}
                      className="focus-ring rounded-lg px-3 py-1.5 text-xs font-medium text-ink-500 transition-colors hover:text-ink-700"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="focus-ring inline-flex items-center gap-1.5 rounded-lg bg-ink-900 px-3 py-1.5 text-xs font-semibold text-ink-50 transition-colors hover:bg-ink-800"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Save
                    </button>
                  </div>
                </form>
              )}
            </div>
            <button
              type="button"
              onClick={handlePreview}
              disabled={loading || !hasAnyInput}
              title={hasAnyInput ? undefined : "Enter a keyword or filter to preview"}
              className="focus-ring inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-ink-900 px-4 text-sm font-semibold text-ink-50 transition-colors hover:bg-ink-800 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
              {loading ? "Loading…" : "Preview Result"}
            </button>
          </div>
        </div>

        {/* ---------------- Right: results ---------------- */}
        <div className={`min-w-0 flex-1 flex-col p-5 sm:p-6 lg:flex ${mobileView === "results" ? "flex" : "hidden"}`}>
          {/* Mobile back button */}
          <button
            type="button"
            onClick={() => setMobileView("filters")}
            className="mb-3 flex w-fit items-center gap-1.5 text-sm font-medium text-ink-600 hover:text-ink-900 lg:hidden"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to filters
          </button>

          {/* Top status area */}
          <div className="flex flex-col gap-1.5">
            {/* Badge row — right-aligned, with gap for close button */}
            <div className="flex justify-end pr-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBECDD] px-2.5 py-1 text-sm font-medium text-[#D9730E] dark:bg-[#3a2913] dark:text-[#f0b878]">
                <Search className="h-3.5 w-3.5" />
                8000/50000
              </span>
            </div>
            {/* Found + Unlock row */}
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-ink-600">
                Found{" "}
                <span className="font-medium text-ink-700">
                  {previewed ? results.length : 0}
                </span>{" "}
                {previewed && results.length === 1 ? "person" : "people"}.{" "}
                {previewed ? "Showing preview results" : "Click preview to view results"}
              </p>
              <span className="hidden items-center gap-1.5 text-sm text-[#CB912E] md:inline-flex dark:text-[#e0b15f]">
                <Lock className="h-4 w-4" />
                <span className="font-semibold">
                  Unlock 100,000 leads with Enterprise Plan*</span>
                </span>
            </div>

            {/* Active filter chips */}
            {activeFilters.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                {activeFilters.map((f) => (
                  <span
                    key={f.id}
                    className="inline-flex items-center gap-1 rounded-full border border-ink-200 bg-ink-50 py-1 pl-2.5 pr-1 text-[11px] text-ink-700"
                  >
                    <span className="font-medium text-ink-500">{f.label}:</span>
                    <span className="max-w-[160px] truncate">{f.value}</span>
                    <button
                      type="button"
                      onClick={() => clearFilter(f.id)}
                      aria-label={`Remove ${f.label} filter`}
                      className="flex h-4 w-4 items-center justify-center rounded-full text-ink-400 transition-colors hover:bg-ink-200 hover:text-ink-700"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
                <button
                  type="button"
                  onClick={clearAll}
                  className="ml-0.5 text-[11px] font-medium text-ink-500 underline-offset-2 hover:text-ink-700 hover:underline"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>

          {/* Results card */}
          <div className="mt-4 flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-ink-200">
            {previewed && results.length > 0 ? (
              /* ---------- Scrollable table (header + rows synced) ---------- */
              <div className="scrollbar-thin flex-1 overflow-auto">
                <div style={{ minWidth: TABLE_WIDTH }}>
                  {/* Sticky header */}
                  <div className="sticky top-0 z-10 flex items-center border-b border-ink-200 bg-gradient-to-b from-ink-50 to-ink-50/40">
                    {COLUMNS.map(({ key, label, width }) => (
                      <div
                        key={key}
                        className="flex shrink-0 items-center border-l border-ink-200/70 px-3 py-3 text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-500 first:border-l-0"
                        style={{ width }}
                      >
                        <span className="truncate">{label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Rows */}
                  {(() => {
                    const FREE_ROWS = 3;
                    const free = results.slice(0, FREE_ROWS);
                    const locked = results.slice(FREE_ROWS);
                    return (
                      <>
                        {/* Free rows */}
                        {free.map((person, i) => (
                          <div
                            key={person.id}
                            className="flex items-stretch border-b border-ink-100 transition-colors last:border-b-0 hover:bg-ink-50/50"
                          >
                            {COLUMNS.map(({ key, width }) => (
                              <div
                                key={key}
                                className="flex shrink-0 items-center overflow-hidden px-3 py-3 text-xs"
                                style={{ width }}
                              >
                                {renderCell(person, key, i)}
                              </div>
                            ))}
                          </div>
                        ))}

                        {/* Locked rows + CTA overlay */}
                        {locked.length > 0 && (
                          <div className="relative">
                            {/* Blurred locked rows */}
                            <div className="select-none">
                              {locked.map((person, i) => (
                                <div
                                  key={person.id}
                                  className="flex items-stretch border-b border-ink-100 blur-[3px]"
                                >
                                  {COLUMNS.map(({ key, width }) => (
                                    <div
                                      key={key}
                                      className="flex shrink-0 items-center overflow-hidden px-3 py-3 text-xs"
                                      style={{ width }}
                                    >
                                      {renderCell(person, key, FREE_ROWS + i)}
                                    </div>
                                  ))}
                                </div>
                              ))}
                            </div>

                            {/* Gradient fade + CTA */}
                            <div className={`absolute inset-0 flex flex-col ${upgradeStep === "requested" ? "items-center justify-start pt-4" : "items-center justify-center"}`}>
                              <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-surface/0 to-surface/60" />

                              {upgradeStep === "requested" ? (
                                /* ---- Slim requested banner ---- */
                                <div className="animate-fade-in-up relative z-10 mx-4 flex w-full max-w-sm items-center gap-3 rounded-xl border border-brand-100 bg-surface px-4 py-3 shadow-[0_4px_16px_rgba(37,112,235,0.10)]">
                                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-500/15">
                                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <p className="text-xs font-semibold text-ink-800">Upgrade request sent</p>
                                    <p className="text-[11px] text-ink-400">Our team will reach out within 24 hours.</p>
                                  </div>
                                  <span className="shrink-0 rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-600">
                                    {locked.length} locked
                                  </span>
                                </div>
                              ) : (
                              <div className="relative z-10 mx-4 flex w-full max-w-sm flex-col items-center rounded-2xl border border-brand-100 bg-surface px-6 py-5 shadow-[0_8px_32px_rgba(37,112,235,0.12)]">
                                {/* Brand glow blob */}
                                <div className="pointer-events-none absolute -top-8 left-1/2 h-24 w-48 -translate-x-1/2 rounded-full bg-brand-500/10 blur-2xl" />

                                {upgradeStep === "success" ? (
                                  /* ---- Success state ---- */
                                  <div className="animate-fade-in-up flex flex-col items-center py-1">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-500/15">
                                      <Check className="h-5 w-5 text-emerald-500" />
                                    </div>
                                    <p className="mt-3 text-sm font-bold text-ink-900">Request received!</p>
                                    <p className="mt-1 text-center text-xs leading-relaxed text-ink-500">
                                      Our team will reach out within 24 hours to set up your Enterprise access.
                                    </p>
                                    <button
                                      type="button"
                                      onClick={() => setUpgradeStep("requested")}
                                      className="mt-4 text-xs font-medium text-brand-600 underline-offset-2 hover:underline"
                                    >
                                      Back to results
                                    </button>
                                  </div>
                                ) : (
                                  /* ---- Default + loading state ---- */
                                  <>
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 shadow-[0_4px_12px_rgba(37,112,235,0.35)]">
                                      <Lock className="h-5 w-5 text-white" />
                                    </div>

                                    <p className="mt-3 text-sm font-bold text-ink-900">
                                      {locked.length} more lead{locked.length !== 1 ? "s" : ""} locked
                                    </p>
                                    <p className="mt-1 text-center text-xs leading-relaxed text-ink-500">
                                      Upgrade to Enterprise to unlock all results,
                                      export to CSV, and enrich every lead instantly.
                                    </p>

                                    <button
                                      type="button"
                                      disabled={upgradeStep === "loading"}
                                      onClick={() => {
                                        setUpgradeStep("loading");
                                        window.setTimeout(() => setUpgradeStep("success"), 1400);
                                      }}
                                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-brand-700 px-4 py-2.5 text-xs font-bold text-white shadow-[0_4px_14px_rgba(37,112,235,0.35)] transition-all hover:shadow-[0_6px_20px_rgba(37,112,235,0.45)] hover:brightness-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-80"
                                    >
                                      {upgradeStep === "loading" ? (
                                        <>
                                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                          Contacting sales…
                                        </>
                                      ) : (
                                        "Unlock 100,000 leads — Upgrade to Enterprise"
                                      )}
                                    </button>

                                    <div className="mt-3 flex items-center gap-3 text-[11px] text-ink-400">
                                      <span className="flex items-center gap-1">
                                        <Check className="h-3 w-3 text-emerald-500" />
                                        CSV export
                                      </span>
                                      <span className="flex items-center gap-1">
                                        <Check className="h-3 w-3 text-emerald-500" />
                                        CRM sync
                                      </span>
                                      <span className="flex items-center gap-1">
                                        <Check className="h-3 w-3 text-emerald-500" />
                                        Email enrichment
                                      </span>
                                    </div>
                                  </>
                                )}
                              </div>
                              )}
                            </div>
                          </div>
                        )}
                      </>
                    );
                  })()}
                </div>
              </div>
            ) : (
              /* ---------- Fluid header for empty states ---------- */
              <>
                <div className="border-b border-ink-200 bg-gradient-to-b from-ink-50 to-ink-50/40">
                  <div className="flex w-full items-center">
                    {COLUMNS.map(({ key, label }) => (
                      <div
                        key={key}
                        className="flex items-center border-l border-ink-200/70 px-3 py-3 text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-500 first:border-l-0"
                        style={{ flexGrow: label.length, flexBasis: 0 }}
                      >
                        <span className="truncate">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {previewed ? (
                  /* ---------- No matches ---------- */
                  <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-50">
                  <Search className="h-5 w-5 text-ink-400" />
                </div>
                <p className="mt-4 text-sm font-semibold text-ink-700">
                  No people match your filters
                </p>
                <p className="mt-1 max-w-xs text-xs text-ink-400">
                  Try broadening or removing a filter to see more results.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="focus-ring mt-4 inline-flex items-center gap-1.5 rounded-lg bg-ink-50 px-3 py-2 text-xs font-semibold text-ink-700 transition-colors hover:bg-ink-100"
                >
                  <X className="h-3.5 w-3.5" />
                  Clear all filters
                </button>
              </div>
            ) : (
              /* ---------- Initial empty state ---------- */
              <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
                <Image
                  src={EmptyIllustrationSrc}
                  alt=""
                  className="select-none"
                  priority
                />
                <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink-400">
                  Start your Company search , preview, and import companies for
                  enrichment by applying any filter in the left panel.
                </p>
                <p className="mt-2 text-[15px] font-medium text-ink-400">OR</p>
                <p className="mt-1 text-[15px] text-ink-400">
                  Import companies from saved Search.
                </p>
              </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Toast */}
        {toast && (
          <div className="animate-fade-in-up pointer-events-none absolute bottom-5 left-1/2 z-40 -translate-x-1/2">
            <div className="inline-flex items-center gap-2 rounded-lg bg-ink-900 px-3.5 py-2 text-xs font-medium text-ink-50 shadow-[0_8px_24px_rgba(16,24,40,0.24)]">
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              {toast}
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

