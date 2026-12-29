export interface PromptEntry {
  id: string;
  tier: string;
  title: string;
  body: string;
}

export const VIBE_CODING_PROMPTS: PromptEntry[] = [
  {
    id: '1.1',
    tier: 'Tier 1 · MVP 1',
    title: 'Prompt 1.1: Workbench Shell, Types, and Mock Signal Fixtures',
    body: `Build a Signal-Based AI SDR Research & Outreach Copilot workbench with zero external APIs or auth. Use clean modular TypeScript types and local mock JSON arrays only.

Include:
1. Domain types: AccountSignal (id, ticker, companyName, signalType: earnings_priority | leadership_change | hiring_surge | filing_risk | news_event, summary, detectedAt, recencyDays, confidence: high | medium | low, sourceTitle, sourceUrl, evidenceQuote), PersonaProfile (id, roleTitle, seniority, kpis, objections, preferredChannelTone), OutreachTouch (id, channel: email | linkedin | call_script, stepNumber, timingLabel, subjectOrHook, body, linkedSignalIds, groundingStatus: cited | inference | flagged), and ValuePropConfig (productName, corePitch, negativeSignalsToAvoid).
2. Seed 3 target accounts (e.g., SNOW, HUBS, SHOP) with realistic mock SEC 8-K/10-Q, earnings, news, and hiring-surge signals, plus 3 synthetic personas (VP Engineering, CFO, CISO) and a default ValuePropConfig.
3. A 3-column desktop workbench layout: left Account & Signal Feed, center Multi-Touch Sequence Editor, right Grounding & Evidence Inspector.`,
  },
  {
    id: '1.2',
    tier: 'Tier 1 · MVP 1',
    title: 'Prompt 1.2: Instant Signal Filtering, Recency Scoring, and Sequence State',
    body: `Wire up immediate client-side state changes on the workbench without any backend calls:
1. Add account switching, signal-type filter chips, a recency window toggle (7d / 30d / 90d), and a negative-signal warning banner (e.g., layoffs or restructuring flags that warn against hype-heavy pitches).
2. Add a persona selector that updates recommended angles and regenerates a deterministic mock 5-touch sequence (Email 1 trigger-first, LinkedIn note, Email 2 threaded follow-up, Cold Call 20s opener, Value/Exit touch) from the selected account's signals.
3. Make every touch inline-editable, allow toggling/re-linking which signal_ids back a touch, and compute a live Grounding Score (% of touches with at least one cited signal_id).`,
  },
  {
    id: '1.3',
    tier: 'Tier 1 · MVP 1',
    title: 'Prompt 1.3: Critic Gate, Skeptical Buyer Mode, and Local Export',
    body: `Add client-side quality guardrails and export controls to the workbench:
1. Implement a rule-based Critic / Policy Check panel that flags any touch missing a linked signal_id, containing ungrounded urgency/superlatives, or repeating openings across touches.
2. Add a "Skeptical Buyer Rewrite" toggle that applies a deterministic local transformation (tighter word count, ROI/risk framing, lower hype).
3. Add a "Copy Sequence Markdown" button and a "Download CSV" export for SDR handoff, plus a reset-to-mock-fixtures button.`,
  },
  {
    id: '2.1',
    tier: 'Tier 2 · MVP 2',
    title: 'Prompt 2.1: Environment Config & Server-Side Ingestion Routes',
    body: `Upgrade the app from local-only mock state to a server-side architecture using secure environment variables in a .env file (never expose secrets in client components; document required keys in .env.example, including LLM_API_KEY / GEMINI_API_KEY / OPENAI_API_KEY, NEWSAPI_KEY, and SEC_EDGAR_USER_AGENT).

Create server-side API routes/handlers for:
1. SEC EDGAR submissions & recent filing deltas (sending a compliant User-Agent header and caching responses with TTL + fallback to local JSON fixtures on rate limits or errors).
2. NewsAPI (or GDELT/RSS fallback) recent company trigger retrieval normalized into AccountSignal records.
3. Merging live signals with mock hiring-surge fixtures into a unified AccountSignalBundle.`,
  },
  {
    id: '2.2',
    tier: 'Tier 2 · MVP 2',
    title: 'Prompt 2.2: Async Streaming, Loading Skeletons, and Error Boundaries',
    body: `Add asynchronous ingestion and generation UX with resilient loading states:
1. Build skeleton loaders for the Signal Feed, Evidence Inspector, and each card in the Multi-Touch Sequence while live SEC/News fetches and LLM drafts run in parallel.
2. Support streamed or progressive section updates (Signals -> Persona Angle -> Touch 1-5 -> Critic Gate) with cancellation support and per-source status pills (Live, Cached, Fixture Fallback, Rate-Limited).
3. Add clear inline error banners and retry buttons so a NewsAPI or EDGAR failure never blanks the workbench.`,
  },
  {
    id: '2.3',
    tier: 'Tier 2 · MVP 2',
    title: 'Prompt 2.3: Grounded LLM Generation & Citation Critic Endpoint',
    body: `Replace deterministic mock sequence generation with a server-side LLM integration (supporting Gemini or OpenAI via environment variables) using strict structured JSON output:
1. Pass only the retrieved AccountSignalBundle (with signal_ids and evidenceQuotes), PersonaProfile, and ValuePropConfig into the prompt.
2. Require every OutreachTouch to return linkedSignalIds and a groundingStatus (cited | inference | flagged).
3. Add a server-side Critic/Verifier pass that checks whether every claim in the draft aligns with its cited evidenceQuote, attaches a short rationale for any flagged line, and displays source links in the inspector.`,
  },
  {
    id: '3.1',
    tier: 'Tier 3 · Enterprise',
    title: 'Prompt 3.1: Persistent Postgres / Supabase Schema & Repositories',
    body: `Add persistent database storage using Supabase / Postgres with clean repository layers and migration SQL:
1. Tables: workspaces, profiles (role: sdr | revops_manager | admin), accounts, signals (unique on workspace_id + source_url/hash for delta deduplication), personas, outreach_sequences, outreach_touches, and audit_logs (recording signal refreshes, critic overrides, and exports).
2. Enable Row-Level Security (RLS) policies scoped by workspace membership and backfill/seed the 3 demo accounts for new workspaces.
3. Persist edits, grounding overrides, and exported sequence snapshots so SDRs can resume work across sessions.`,
  },
  {
    id: '3.2',
    tier: 'Tier 3 · Enterprise',
    title: 'Prompt 3.2: Middleware Route Guards, RBAC & Rate Limiting',
    body: `Harden the application for multi-user enterprise deployment:
1. Add server/edge middleware route guards protecting /workbench, /signals, /analytics, and /api/* routes, redirecting unauthenticated users while preserving return URLs.
2. Enforce role-based access: SDRs can research, edit sequences, and export; RevOps/Admins can manage ValuePropConfig, connectors, and API keys.
3. Add per-workspace rate limiting, input validation (ticker/schema bounds), and structured server error logging without leaking stack traces or provider keys.`,
  },
  {
    id: '3.3',
    tier: 'Tier 3 · Enterprise',
    title: 'Prompt 3.3: Recharts Revenue Intelligence & Unified Dark Mode',
    body: `Add enterprise observability and polish across the entire app:
1. Build an Analytics view powered by Recharts: Signal Velocity by Type (bar/area chart over time), Grounding & Citation Compliance Rate (composed/line chart), Sequence Readiness by Persona (stacked bar), and Connector Freshness/Fallback breakdown.
2. Implement a unified Dark Mode toggle (persisted in user preferences + system preference fallback, zero flash on load) across navigation, workbench panes, modals, tables, CSV/Markdown previews, and Recharts tooltips/axes.
3. Add keyboard shortcuts (e.g., refresh signals, approve touch, copy next email) and compact density mode for high-volume SDR teams.`,
  },
];

export interface DomainTerm {
  term: string;
  category: string;
  definition: string;
}

export const DOMAIN_TERMS: DomainTerm[] = [
  {
    term: 'Signal vs. Context (Delta)',
    category: 'GTM Intelligence',
    definition:
      'Static firmographics ("Series C fintech") are context. A real signal is a time-bound change (delta): a new 8-K filing, margin compression in a 10-Q, a new SVP hire, or a 3x surge in FinOps job postings.',
  },
  {
    term: 'Domain Grounding Contract',
    category: 'AI Trust & Safety',
    definition:
      'Every extracted trigger must carry signal_id, source_title, source_url, evidence_quote, and confidence. Every outreach touch must link to a signal_id or be explicitly flagged—never fabricated.',
  },
  {
    term: 'Buying Committee (MEDDIC / SPICED)',
    category: 'Enterprise Sales',
    definition:
      'Enterprise deals involve multiple decision-makers. The same cloud-cost filing means unit-economics payback to a CFO, latency/migration risk to a VP Engineering, and IAM/audit exposure to a CISO.',
  },
  {
    term: 'Multi-Touch Sequence Arc',
    category: 'Outbound Cadence',
    definition:
      'Coordinated 5-step outreach across Email, LinkedIn, and 20s Cold Call openers—progressing from trigger-first curiosity to peer benchmarks and a clean value/exit touch without repeating hooks.',
  },
  {
    term: 'Negative-Signal Guardrail',
    category: 'Reputation Protection',
    definition:
      'Automatic detection of layoffs, restructuring, or cost-efficiency 8-Ks that warns reps away from hype-heavy pitches and shifts messaging toward hard cost reduction and risk containment.',
  },
  {
    term: 'Critic / Policy Gate',
    category: 'Deterministic Guardrails',
    definition:
      'A post-draft verification layer that inspects every touch for missing citations, ungrounded urgency/superlatives, and repetitive openings—blocking one-click export until flagged items are resolved or acknowledged.',
  },
];

