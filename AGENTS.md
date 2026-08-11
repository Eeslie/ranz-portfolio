# AGENTS.md — Portfolio-Ranz

Guide for AI agents (and humans) working on **Ranz’s personal portfolio**. This document describes what the site is, how it is organized, and what changed during the Daniel Sun–inspired rebuild.

---

## Project summary

| Item | Detail |
|------|--------|
| **Name** | `portfolio-ranz` |
| **Purpose** | Single-page portfolio for Ranz — Web Developer & QA (development, manual QA, QA automation, vibe coding) |
| **Stack** | Next.js 16 (App Router), React 19, JavaScript (JSX), Tailwind CSS 3 |
| **Routing** | One route: `/` (`app/page.jsx`) — all sections are in-page anchors |
| **Design reference** | [danielsun.space](https://danielsun.space) — editorial layout, serif headlines, stone palette, pill header, clickable project tiles with hover |
| **Repo** | Not initialized as git in workspace (as of last check) |

---

## What happened (project history)

This site was **refactored toward Daniel Sun’s UI/UX** while keeping Ranz’s content, nav anchors, and QA/dev positioning.

### Phase 1 — Daniel-inspired rebuild (carousel era)

- Warm cream palette (`#f0ebe3`), Poppins/Inter fonts, traditional nav links in header.
- **Marquee carousel** under the hero (`Marquee.jsx`, `ProjectCarousel.jsx`) with placeholder project slides.
- Images copied to `public/img/`: `my-pic.jpeg`, `project-preview.jpg`.
- Centralized nav in `data/navigation.js`.
- Section order: Hero → About → Works (placeholder) → Services (marquee) → Tech Stack → Contact.

### Phase 2 — Static works grid (current)

User requested: **remove moving carousel**, use **clickable image cards with hover**, add **Works** from uploaded mockups, and a **2×2 services grid** matching Daniel’s “Everything your product needs…” block.

Changes applied:

1. **Removed** `components/Marquee/Marquee.jsx` and `components/Works/ProjectCarousel.jsx`.
2. **Added** `ProjectShowcaseCard.jsx` — featured + grid variants, tag pills, hover zoom/overlay, links via `href`.
3. **Works** uses screenshots in `public/img/projects/` (`featured-work.png`, `works-grid.png` with left/right crop).
4. **Services** moved to static grid; copy lives in `data/services.js` (Web Development, QA Testing, QA Automations, Vibe Coding).
5. **Visual system** shifted to **white background**, **DM Sans + Instrument Serif** (Google fonts in `app/layout.jsx`), max width **1400px**.
6. **Header** matches Daniel pattern: “Open to projects”, centered name, **Works / Story** tabs with `IntersectionObserver` on `#home`, `#works`, `#about`.
7. **Page order** (current): Hero → Works → Services → About (Story) → Tech Stack → Contact.

### Still placeholder (intentional)

- Project `href` values are `#` in `data/projects.js` — replace with real URLs.
- Contact email: `hello@example.com`.
- Social links: placeholder copy in `Contact.jsx`.
- Work images are **layout reference PNGs** from design mockups; swap for real project art when ready.

---

## Directory structure

```
Portfolio-Ranz/
├── app/
│   ├── layout.jsx          # Root layout, fonts, metadata
│   ├── page.jsx            # Home — composes all sections
│   └── globals.css         # Tailwind layers, smooth scroll, scrollbar
├── components/
│   ├── Header/Header.jsx   # Fixed nav, Works/Story toggle
│   ├── Hero/Hero.jsx       # Intro (#home)
│   ├── Works/
│   │   ├── Works.jsx       # Featured + 2-col grid
│   │   └── ProjectShowcaseCard.jsx
│   ├── Services/Services.jsx
│   ├── About/About.jsx     # Story (#about), profile photo
│   ├── TechStack/TechStack.jsx
│   └── Contact/Contact.jsx # Footer (#contact)
├── data/
│   ├── navigation.js       # Footer + legacy nav link list
│   ├── projects.js         # featuredProject + gridProjects
│   └── services.js         # Four service offerings
├── lib/
│   └── utils.js            # cn() — clsx + tailwind-merge (shadcn-style)
├── public/
│   └── img/
│       ├── my-pic.jpeg       # About section (also copy under img/ at repo root)
│       ├── profile.jpg
│       ├── project-preview.jpg
│       └── projects/
│           ├── featured-work.png
│           ├── works-grid.png
│           └── services-reference.png  # reference only; not imported in code yet
├── img/                      # Source uploads (mirror key files to public/ for Next)
├── components.json           # shadcn/ui config (JSX, no ui/ folder yet)
├── jsconfig.json             # Path alias @/* → project root
├── next.config.js            # Empty default config
├── tailwind.config.js        # shadcn color tokens + font-serif/sans
├── postcss.config.js
└── package.json
```

**Do not edit** `.next/` or `node_modules/` unless debugging build output.

---

## Page map (anchors & behavior)

| Section | DOM id | Component | Notes |
|---------|--------|-----------|--------|
| Hero | `#home` | `Hero` | Large serif headline; no carousel |
| Works | `#works` | `Works` | Featured card + 2 grid cards |
| Services | `#services` | `Services` | 2×2 grid, serif section title |
| Story / About | `#about` | `About` | `/img/my-pic.jpeg`, CTA to `#contact` |
| Toolkit | `#techstack` | `TechStack` | Inline array of skill pills |
| Contact | `#contact` | `Contact` | Footer headline + email + nav links |

**Header “Works” / “Story”** links to `#works` and `#about`. Observer treats `#home` as “works” view for tab highlighting.

**Smooth scroll:** `html { scroll-behavior: smooth; }` in `globals.css`.

---

## Data layer (where to edit content)

### `data/projects.js`

- `featuredProject` — one wide card.
- `gridProjects` — two cards; optional `imageFocus: 'left' | 'right'` for half-image crop on shared `works-grid.png`.
- Fields: `id`, `image`, `tags`, `href`, `title`, optional `imageFocus`.
- External URLs: `ProjectShowcaseCard` adds `target="_blank"` when `href` starts with `http`.

### `data/services.js`

Four services with `id`, `title`, `description`, `icon` (`globe` | `check` | `automation` | `spark`). Icons rendered in `Services.jsx` as inline SVGs.

### `data/navigation.js`

Footer links: Home, About, Works, Tech Stack, Contact. Header uses Works/Story tabs instead of this list on desktop.

---

## Component conventions

- **Client components:** All section components use `'use client'` (header observer, hover groups).
- **Imports:** `@/components/...`, `@/data/...` via `jsconfig.json`.
- **Styling:** Tailwind utility-first; headings often `font-serif`, body `font-sans`.
- **Images:** Next.js `Image` in About and showcase cards; grid split cards may use CSS `background-image` for left/right focus.
- **No API routes, no server actions, no database** — static marketing site.

---

## Design tokens (quick reference)

- Background: white (`bg-white`), subtle sections `#f7f7f5`
- Text: `stone-900` / `stone-500` / `stone-600`
- Cards: `rounded-[1.75rem]`, light ring, hover shadow
- Max content width: `max-w-[1400px]`
- Fonts: `--font-sans` (DM Sans), `--font-serif` (Instrument Serif)

---

## Commands

```bash
npm run dev    # Local dev (Turbopack)
npm run build  # Production build
npm run start  # Serve production build
npm run lint   # next lint
```

After dependency or layout changes, run `npm run build` to verify.

---

## Agent playbook (common tasks)

### Add a real project link

1. Add or replace image under `public/img/projects/`.
2. Update `data/projects.js` — set `href`, `title`, `tags`.
3. Confirm hover and external-tab behavior in `ProjectShowcaseCard.jsx`.

### Update bio or services copy

- Bio: `components/About/About.jsx`
- Services: `data/services.js` (preferred) or titles in `Services.jsx`
- Hero line: `components/Hero/Hero.jsx`

### Update contact / socials

- `components/Contact/Contact.jsx` — email and social block

### Add shadcn components

- `components.json` is configured for JSX and `@/lib/utils`.
- Run shadcn CLI from project root if adding primitives; keep existing stone/serif look.

### Match Daniel Sun more closely

- Reference live site and `public/img/projects/services-reference.png`.
- Preserve: pill header, large serif hero, tagged project cards, bordered services grid, footer headline “Pushing my limits through curiosity”.

### Avoid regressions

- Do **not** reintroduce marquee carousels unless explicitly requested.
- Keep **Works** as static clickable cards, not autoplay sliders.
- Copy new photos to **`public/`** — Next.js only serves static files from `public/`.

---

## Metadata

- Title: `Ranz | Web Developer & QA`
- Description mentions web development, QA testing, QA automations, vibe coding (`app/layout.jsx`).

---

## Open follow-ups

- [ ] Real project URLs and titles in `data/projects.js`
- [ ] Real email and social URLs in `Contact.jsx`
- [ ] Replace mockup PNGs with actual project screenshots
- [ ] Optional: wire `services-reference.png` into Services section visually
- [ ] Optional: initialize git and deployment (Vercel, etc.)

---

## Related Cursor context

Prior agent work on this repo covered: Cursor agent mode recommendations (Plan → Agent), Daniel Sun as design inspo, carousel → static grid migration, and user-provided reference images copied into `public/img/projects/`. Use this file as the source of truth for structure before large refactors.
