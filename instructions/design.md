# design.md — Signal-Based AI SDR Research & Outreach Copilot

**Design System Name:** *Signal Atelier*

**Aesthetic Direction:** High-Craft Editorial Intelligence (Warm Alabaster Light Default + Obsidian Filing Room Dark Mode)

**Design Principles:** Calm authority, citation-first legibility, low-noise revenue telemetry, and razor-sharp hierarchy.

---

## 1. Visual Direction & Atmosphere

Enterprise SDR workbenches usually fail aesthetically in one of two extremes: sterile SaaS spreadsheets that feel like tax software, or neon-soaked "AI copilot" overlays that erode buyer trust. **Signal Atelier** borrows the composure of an institutional equity research desk paired with the tactile clarity of a modern editorial studio.

* **Light Mode (Default):** Warm alabaster and paper-ivory surfaces that reduce eye strain during 2-hour outbound blocks, separated by hairline architectural rules rather than heavy drop shadows.
* **Dark Mode (Unified Enterprise Toggle):** Deep graphite-slate and charcoal filing-room surfaces with calibrated amber/emerald/crimson semantic accents—zero pure `#000000` crush or glowing sci-fi borders.
* **Signature Visual Motif:** *Evidence Threads*. Every signal card carries a crisp left-edge confidence rail (`high`, `medium`, `low`), and hovering or selecting a `signal_id` pill highlights the exact supporting quote in the right-hand inspector with a subtle accent pulse.

---

## 2. Color Tokens & Semantic Palette

### Light Mode (Default)

| Token | Value | Role |
| --- | --- | --- |
| `--bg-canvas` | `#F7F5F0` | Primary application canvas (warm paper) |
| `--bg-surface` | `#FFFFFF` | Cards, sequence editors, inspectors |
| `--bg-subtle` | `#EFECE6` | Filter rails, inactive tabs, table headers |
| `--border-hairline` | `#E2DDD3` | 1px structural dividers and pane borders |
| `--text-primary` | `#16181D` | Headlines, active copy, primary tickers |
| `--text-secondary` | `#525866` | Subtitles, metadata, evidence quotes |
| `--text-muted` | `#7A8291` | Timestamps, character counts, captions |
| `--accent-primary` | `#1B4D3E` | Deep botanical emerald (primary CTAs, verified citations) |
| `--accent-primary-hover` | `#143B30` | Hover state for primary actions |
| `--accent-secondary` | `#B45309` | Warm burnished amber (earnings/hiring triggers, inference badges) |

### Dark Mode (`.dark` / `data-theme="dark"`)

| Token | Value | Role |
| --- | --- | --- |
| `--bg-canvas` | `#0E1116` | Deep obsidian canvas |
| `--bg-surface` | `#151921` | Elevated panels and sequence cards |
| `--bg-subtle` | `#1C222D` | Recessed rails, code/JSON chips, skeletons |
| `--border-hairline` | `#272F3D` | Crisp structural rules |
| `--text-primary` | `#F1F3F7` | High-contrast primary text |
| `--text-secondary` | `#A5B0C2` | Secondary labels and filing excerpts |
| `--text-muted` | `#6D788B` | Footnotes and telemetry captions |
| `--accent-primary` | `#34D399` | Calibrated emerald for verified grounding |
| `--accent-primary-hover` | `#10B981` | Hover state |
| `--accent-secondary` | `#F59E0B` | Signal highlight & caution amber |

### Grounding & Critic Status Tokens

* **Cited (`groundingStatus: "cited"`):** Emerald tint (`#ECFDF5` / `#064E3B` in dark) + check-shield icon.
* **Inference (`groundingStatus: "inference"`):** Amber tint (`#FFFBEB` / `#78350F` in dark) + spark/lens icon.
* **Flagged (`groundingStatus: "flagged"`):** Rose-crimson tint (`#FEF2F2` / `#7F1D1D` in dark) + alert icon; blocks one-click export unless acknowledged.
* **Negative Signal Banner (Layoffs / Restructuring):** Muted terracotta border (`#C2410C` / `#FB923C`) with an explicit *"Shift tone to efficiency & risk containment"* guidance chip.

---

## 3. Typography & Hierarchy

Pair an expressive editorial serif for account/filing titles with a crisp geometric sans for UI controls and a tabular monospace for tickers, dates, scores, and filing IDs.

* **Display / Account Headings:** `Newsreader` or `Instrument Serif` (tracking `-0.02em`, crisp optical sizing).
* **UI & Sequence Copy:** `Plus Jakarta Sans` or `Inter` (body `14px`–`15px`, line-height `1.55`, comfortable reading measure `62–72ch`).
* **Tickers, Dates, Grounding Scores & Citations:** `JetBrains Mono` with `font-variant-numeric: tabular-nums`.

### Type Scale

* **Page / Account Title:** `28px` / `1.2` (semibold/serif)
* **Section Header:** `13px` / `1.3` (uppercase, tracking `0.08em`, muted)
* **Sequence Touch Body:** `14.5px` / `1.6`
* **Evidence Quote:** `13.5px` / `1.55` (italicized or quote-bordered)
* **Micro Badges / Shortcuts:** `11.5px` / `1.2` (mono)

---

## 4. Spatial Architecture & Workbench Layout

The core experience is a **3-pane high-focus research workbench** (with responsive drawer collapse on tablets/mobile):

1. **Top Command Bar (`56px` height, sticky):**
* Left: Brand mark (*Signal Atelier*), Account Switcher (`SNOW`, `HUBS`, `SHOP` + search/add ticker), Connector Status Pills (`EDGAR`, `NewsAPI`, `Fixture`).
* Center: Live **Grounding Score Pill** (e.g., `92% Cited`) and **Recency Window Segmented Control** (`7d` | `30d` | `90d`).
* Right: Unified **Dark Mode Toggle**, **Density Toggle** (`Comfortable` | `Compact`), **Copy Markdown**, and **Export CSV**.


2. **Left Rail (`320px` width) — Signal Feed:**
* Signal-type filter chips (`All`, `8-K/10-Q`, `Earnings`, `Hiring`, `News`).
* Ranked signal cards showing recency badge, confidence rail, 2-line delta summary, and `signal_id` chip.
* Pinned **Negative-Signal Guardrail** card at the top whenever restructuring/layoff cues appear.


3. **Center Canvas (`1fr`, min `520px`) — Multi-Touch Sequence Studio:**
* Persona Switcher (`VP Engineering`, `CFO`, `CISO`) + **Skeptical Buyer Rewrite** toggle.
* Vertical stepper for **Touches 1–5** (Email 1, LinkedIn Note, Email 2 Thread, 20s Call Opener, Value/Exit Touch).
* Each touch card has inline editing, character/word budget meter, clickable `signal_id` citation pills, and a compact **Critic Verdict** strip.


4. **Right Inspector (`360px` width) — Grounding & Evidence Drawer:**
* Synchronized to the active touch or hovered `signal_id`.
* Displays verbatim `evidence_quote`, filing/article metadata, direct external source link, and Critic rationale for any `flagged` or `inference` line.



---

## 5. Component Craft, Motion & States

* **Borders & Elevation:** Prefer `1px solid var(--border-hairline)` over heavy shadows. Reserve subtle elevation (`0 10px 30px -12px rgba(15, 23, 42, 0.14)`) for floating command palettes and export modals.
* **Skeleton States:** Match exact card heights and line counts of Signal Cards and Touch Editors; use a slow horizontal shimmer (`1.8s ease-in-out infinite`) rather than spinning loaders.
* **Micro-Interactions:**
* Copy actions confirm via an inline `Copied` state transition (`150ms ease-out`).
* Citation linking animates a subtle highlight ring (`600ms`) on the matching evidence block.
* Respect `prefers-reduced-motion: reduce`.


* **Keyboard Ergonomics:** Support `J`/`K` to step signals, `1–5` to jump across sequence touches, `⌘/Ctrl + Shift + C` to copy sequence Markdown, and `/` to focus ticker search.

---

## 6. Data Visualization Standards (Tier 3 / Recharts)

* **Palette Discipline:** Charts inherit the active theme's semantic tokens; avoid rainbow multi-series palettes.
* **Required Views:**
* **Signal Velocity:** Area/bar chart grouped by `signalType` over rolling weeks.
* **Grounding Compliance:** Composed line + bar showing `Cited %` vs. `Flagged Count` per rep/sequence.
* **Persona Readiness:** Horizontal stacked bar showing approved vs. draft vs. blocked sequences by buying-committee role.


* **Tooltips:** Custom dark-adaptive floating cards showing exact counts, delta %, and source mix with `tabular-nums`.

---

## 7. Accessibility & Quality Checklist

* **Contrast:** Maintain WCAG AA (`>= 4.5:1`) for body copy and `>= 3:1` for borders, focus rings, and status badges in both Light and Dark modes.
* **Focus Visibility:** Never strip focus outlines; use a `2px` offset ring in `--accent-primary`.
* **Semantic Grounding:** Never convey `cited` vs. `flagged` status by color alone—always pair with text labels and icons.