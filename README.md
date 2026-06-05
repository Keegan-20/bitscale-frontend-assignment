# Bitscale Dashboard — Frontend Assignment

A **pixel-perfect, fully responsive** recreation of the Bitscale GTM workspace
dashboard, built with Next.js 15 + React 19. Beyond a faithful UI clone, every
surface is wired with real, stateful interactions persistence, undo, search,
filtering, and a premium upsell flow.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start dev server |
| `npm run build` / `npm start` | Production build & serve |
| `npm run type-check` | `tsc --noEmit` (strict mode) |


## Tech Stack

- **Next.js 15** (App Router) + **TypeScript** (strict)
- **Tailwind CSS v4** — CSS-first design tokens via `@theme`
- **Framer Motion** — interaction feedback (menus, theme toggle)
- **Lucide React** — icons · 
## Highlights

### 🎯 Pixel-perfect & responsive
- Faithful to the original layout, spacing, type scale, and colour system.
- Persistent 280px sidebar on desktop → slide-in drawer with backdrop,
  scroll-lock and focus management on tablet/mobile.
- The grids table progressively reveals meta columns at `md` and condenses to name + actions on phones.

### 🌗 Light / Dark mode
- One-tap day/night toggle, **persisted** to `localStorage`.
- Applied **before first paint** (no FOUC) via an inline bootstrap script.
- Syncs with the OS `prefers-color-scheme` until the user picks explicitly.

### 🗂️ Grids — full CRUD with safety nets
- **Create** new grids from the header → instantly editable, **saved to
  `localStorage`** (survives reload).
- **Row actions menu** (⋯) → **Edit** and **Delete**, rendered in a portal so it
  escapes overflow clipping.
- **Delete confirmation modal** before anything is removed.
- **Undo toast** — restore a deleted grid even after it's gone (full snapshot restore).
- **Debounced search** (300ms) that matches grid name *and* editor — and recurses into **nested workbook grids**, keeping a parent when its child
  matches.
- **Sorting** A→Z / Z→A, **star/unstar** with **live, dynamically updating tab counts** (My Grids / Starred).

### 📺 Latest from Bitscale — video preview
- Auto-scroll carousel with directional slide animations and dot indicators.
- Click any thumbnail → **portalled video modal** that **autoplays** the YouTube embed, with backdrop blur, scroll-lock, click-outside / Esc to close.

### 🔍 Find People — search, save & upsell
- **Filter logic** across multiple fields (name, title, company, location, etc) combined with keyword search.
- **Save Search** functionality — named searches persisted to `localStorage`, with apply / delete, relative timestamps, and filter chips.
- **Conversion-focused premium CTA** — free rows shown in full, remaining results **blurred behind an "Unlock with Enterprise Plan" upgrade card** to drive subscriptions, with a multi-step request flow (preview → request →  confirmation).

### ✅ Onboarding progress
- Animated progress bar + interactive checklist; hits a 100% celebration state when complete.

## Architecture

```
src/
├── app/            # layout (no-FOUC theme script), page composition, globals
├── components/
│   ├── layout/     # DashboardShell, Sidebar (drawer), Topbar
│   ├── dashboard/  # GridsSection, FindPeopleModal, LatestCard, cards, modals
│   ├── theme/      # ThemeToggle
│   └── ui/         # Button, Card, Modal, Toast, ProgressBar, Avatar, …
├── data/           # navigation, people, grids (mock data)
├── lib/utils.ts    # cn(), formatters
└── types/          # shared TypeScript types
```

**Design system** — colours, radii and shadows live as tokens in `globals.css`
under `@theme`; components reference generated utilities so nothing is
hard-coded twice.

**Animation strategy** — content-revealing and structural motion (page
fade/stagger, drawer, progress bar, row expand) is **CSS-driven** for reliable
first paint and `prefers-reduced-motion` support; **Framer Motion** handles
interactive feedback.

**Accessibility** — semantic landmarks, `role="dialog"` + `aria-modal`,
`role="progressbar"`, `aria-current`, visible focus rings, and keyboard-reachable
controls throughout.
