# project_specs.md — Signal-Based AI SDR Research & Outreach Copilot

## 1. Product Overview

**Product Name:** Signal-Based AI SDR Research & Outreach Copilot  
**Design System:** *Signal Atelier* (strictly governed by `instructions/design.md`)  
**Core Purpose:** A citation-first research and multi-touch outreach workbench that turns verifiable company signals (SEC filings, earnings priorities, leadership changes, hiring surges, and news events) into persona-conditioned 5-touch outbound sequences—enforcing a strict **Domain Grounding Contract** so no claim goes out unverified.

---

## 2. Inputs

### Tier 1 (MVP 1 — Local Zero-Config Workbench)
- **Target Account Selection:** Switch between pre-seeded accounts (`SNOW`, `HUBS`, `SHOP`) plus quick ticker search/filtering.
- **Signal Filters & Controls:**
  - Signal-type filter chips (`All`, `8-K/10-Q` (`filing_risk`), `Earnings` (`earnings_priority`), `Leadership` (`leadership_change`), `Hiring` (`hiring_surge`), `News` (`news_event`)).
  - Recency window segmented control (`7d` | `30d` | `90d`).
- **Buying-Committee Persona Selection:** `VP Engineering`, `CFO`, `CISO` (each with role KPIs, objections, and preferred channel tone).
- **Value Proposition Config (`ValuePropConfig`):** Editable product name, core pitch, and negative-signal rules to avoid.
- **Sequence & Grounding Edits:**
  - Inline editing of subject/hook and body copy for each of the 5 touches.
  - Interactive toggling/re-linking of `signal_id` citations backing each touch.
  - **Skeptical Buyer Rewrite** toggle (deterministic local rewrite for tighter word count, ROI/risk framing, and lower hype).
  - Acknowledgement of `flagged` critic warnings prior to export.
  - Reset-to-mock-fixtures action.
- **UI Ergonomics:** Light/Dark mode toggle (Warm Alabaster Light default + Obsidian Filing Room Dark mode), Density toggle (`Comfortable` | `Compact`), and keyboard shortcuts (`J`/`K`, `1–5`, `⌘/Ctrl+Shift+C`, `/`).

### Tier 2 (MVP 2 — Live Ingestion & LLM Grounding)
- Dynamic ticker lookup for live SEC EDGAR + NewsAPI/GDELT retrieval.
- Server-side LLM sequence generation and critic verification using environment-configured provider keys.

### Tier 3 (Enterprise Scaling)
- Authenticated workspace sessions, role-based controls (`sdr` | `revops_manager` | `admin`), persisted sequences/overrides, and Recharts analytics filters.

---

## 3. Workflows

1. **Signal Ingestion & Filtering:**
   - Load `AccountSignalBundle` for the active ticker (Tier 1: typed local mock fixtures; Tier 2: server-side EDGAR + NewsAPI + hiring fixture merge with TTL cache and fallback).
   - Filter by `signalType` and `recencyDays`, rank by recency × signal weight, and surface a pinned **Negative-Signal Guardrail** banner when layoffs/restructuring cues are present.
2. **Persona Mapping & Multi-Touch Sequence Generation:**
   - Map active signals + selected `PersonaProfile` + `ValuePropConfig` into a 5-touch sequence:
     1. Email 1 (Trigger-First)
     2. LinkedIn Note / Connection
     3. Email 2 (Threaded Follow-Up)
     4. Cold Call 20s Opener
     5. Value / Exit Touch
   - Optionally transform copy via **Skeptical Buyer Rewrite**.
3. **Evidence Threading & Grounding Inspector:**
   - Preserve `signal_id`, `source_title`, `source_url`, `evidence_quote`, and `confidence` (`high` | `medium` | `low`) on every signal.
   - Selecting or hovering a `signal_id` pill highlights the verbatim `evidence_quote` and source metadata in the right-hand Grounding & Evidence Drawer.
   - Compute live **Grounding Score** (`%` of touches with at least one cited `signal_id`).
4. **Critic / Policy Gate:**
   - Evaluate every touch for: missing `linkedSignalIds`, ungrounded urgency/superlatives, repetitive openings across touches, and tone conflicts with active negative signals.
   - Assign `groundingStatus` (`cited` | `inference` | `flagged`) with concise rationale. Never silently downgrade `flagged` to `cited`; block one-click export on unacknowledged `flagged` touches.
5. **SDR Handoff & Export:**
   - Copy full sequence as clean Markdown (`⌘/Ctrl+Shift+C` or button with `Copied` micro-interaction).
   - Download structured CSV for CRM/sequencer import.

---

## 4. Tools & Integrations

- **Frontend Stack:** Vite + React + Strict TypeScript (`strict: true`, zero `any`), managed with `pnpm`.
- **Styling & Design System:** Custom CSS variables and design tokens strictly matching `instructions/design.md` (*Signal Atelier*):
  - Fonts: `Newsreader` (display/account headings), `Plus Jakarta Sans` (UI & sequence copy), `JetBrains Mono` (`tabular-nums` for tickers, dates, scores, `signal_id` chips).
  - Surfaces & Borders: Warm Alabaster (`#F7F5F0` / `#FFFFFF` / `#EFECE6`) & Obsidian (`#0E1116` / `#151921` / `#1C222D`) with `1px solid var(--border-hairline)` structural rules and restrained elevation (`0 10px 30px -12px rgba(15, 23, 42, 0.14)` only for floating palettes/modals).
  - Icons: `lucide-react` (paired with text labels for WCAG AA accessibility).
- **Tier 2 Integrations (Planned):** SEC EDGAR API (`data.sec.gov` with compliant `User-Agent`), NewsAPI (with GDELT/RSS + fixture fallback), Gemini/OpenAI structured JSON API.
- **Tier 3 Integrations (Planned):** Supabase / Postgres with RLS, Recharts analytics, RBAC middleware.

---

## 5. Expected Outputs

- **Grounded `AccountSignalBundle`:** Typed array of `AccountSignal` objects with `id`, `ticker`, `companyName`, `signalType`, `summary`, `detectedAt`, `recencyDays`, `confidence`, `sourceTitle`, `sourceUrl`, `evidenceQuote`, and optional `isNegativeSignal` flag.
- **5-Touch `OutreachTouch[]` Sequence:** Each touch includes `id`, `channel`, `stepNumber`, `timingLabel`, `subjectOrHook`, `body`, `linkedSignalIds`, `groundingStatus` (`cited` | `inference` | `flagged`), and `criticNotes`.
- **Live Telemetry:** Grounding Score (`% Cited`), word/character budget meters per touch, and Critic verdict summaries.
- **Exports:** Copy-ready Markdown string and downloadable `.csv` file.

---

## 6. Data Storage

- **Tier 1 (MVP 1):** Local typed JSON fixtures + React state (with `localStorage` persistence for theme preference and density).
- **Tier 2 (MVP 2):** Server-side TTL cache for EDGAR/News responses + local JSON fixture fallbacks.
- **Tier 3 (Enterprise):** Supabase / Postgres (`workspaces`, `profiles`, `accounts`, `signals`, `personas`, `outreach_sequences`, `outreach_touches`, `audit_logs`) with Row-Level Security (RLS).

---

## 7. Deployment Target

- **Primary Static Target (Tier 1):** Vite production build targeting GitHub Pages (`gh-pages` branch, `base` configured in `vite.config.ts`).
- **Tier 2 / 3 Runtime:** Separate server/edge API runtime when live ingestion, LLM routes, and Postgres persistence are enabled.
- **Confirmation Gate:** Every GitHub push/deploy requires explicit user confirmation after local testing.

---

## 8. Definition of Done (Tier 1 — MVP 1)

1. `pnpm run build` and `tsc --noEmit` (strict TypeScript, zero `any`) pass with zero errors or warnings.
2. 3-pane *Signal Atelier* workbench (`56px` sticky top command bar, `320px` left Signal Feed, `1fr` center Multi-Touch Sequence Studio, `360px` right Grounding & Evidence Drawer) renders cleanly with responsive collapse and zero default unstyled browser controls.
3. All typography (`Newsreader`, `Plus Jakarta Sans`, `JetBrains Mono`), color tokens (Light & Dark modes), hairline borders, shadow constraints, and Evidence Thread highlight interactions strictly match `instructions/design.md`.
4. All 3 seeded accounts (`SNOW`, `HUBS`, `SHOP`), 3 personas (`VP Engineering`, `CFO`, `CISO`), signal filters, recency window (`7d`/`30d`/`90d`), negative-signal banner, inline touch editing, `signal_id` re-linking, Critic Gate, Skeptical Buyer Rewrite, Markdown copy, CSV download, and Reset-to-Fixtures work end-to-end locally.
5. Domain Grounding Invariants verified: every signal retains `signal_id`, `source_title`, `source_url`, `evidence_quote`, and `confidence`; `flagged` touches are never silently downgraded to `cited` and require acknowledgement before export.
6. Local verification completed and approved by the user before moving to Tier 2 or deploying to GitHub Pages.

