# Bitscale Dashboard

A pixel-faithful, fully responsive recreation of the Bitscale GTM workspace
dashboard, built as a production-grade Next.js application.

## Tech Stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript** (strict mode)
- **Tailwind CSS v4** (CSS-first design tokens via `@theme`)
- **Framer Motion** — button interaction feedback
- **Lucide React** — icon set
- `clsx` + `tailwind-merge` — conflict-safe class composition

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build        # production build
npm run start        # serve the production build
npm run type-check   # tsc --noEmit
npm run lint         # next lint
```

## Architecture

```
src/
├── app/
│   ├── layout.tsx          # root layout, fonts, metadata
│   ├── page.tsx            # dashboard composition
│   ├── loading.tsx         # route-level skeleton
│   └── globals.css         # design tokens + keyframes
├── components/
│   ├── layout/             # DashboardShell, Sidebar, Topbar
│   ├── dashboard/          # WelcomeHeader, cards, grids table
│   └── ui/                 # Button, Card, Avatar, ProgressBar, …
├── data/                   # navigation, people, grids (mock data)
├── lib/utils.ts            # cn(), formatters
└── types/                  # shared TypeScript types
```

### Design system

All colours, radii and shadows live as tokens in `globals.css` under `@theme`
(e.g. `--color-ink-500`, `--color-brand-600`, `--radius-card`). Components
reference the generated Tailwind utilities (`text-ink-500`, `bg-brand-100`,
`rounded-[var(--radius-card)]`) so there are no duplicated hard-coded styles.

### Responsiveness

- **Desktop (≥1024px):** persistent 280px sidebar.
- **Tablet / mobile (<1024px):** sidebar collapses into a slide-in drawer with
  a backdrop, scroll-lock and focus management.
- The grids table reveals its meta columns at `md` and condenses to
  name + actions on phones.

### Animation strategy

Content-revealing and structural animations (page fade/stagger, the mobile
drawer, the progress bar, and row expand/collapse) are **CSS-driven**. This
keeps them reliable on first paint (no dependency on JS animation frames),
verifiable, and they degrade automatically under `prefers-reduced-motion`.
**Framer Motion** powers the interactive button hover/press feedback, which
degrades gracefully.

### Accessibility

Semantic landmarks (`header`, `nav`, `main`, `aside`), `role="dialog"` +
`aria-modal` on the drawer, `role="progressbar"` with value attributes,
`aria-current` on the active nav item, visible focus rings, and keyboard-
reachable controls throughout.
