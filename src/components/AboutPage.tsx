import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Code2,
  Compass,
  Copy,
  Database,
  DollarSign,
  Sparkles,
  Users,
} from 'lucide-react';
import { DOMAIN_TERMS, VIBE_CODING_PROMPTS } from '../data/aboutSlides';

interface SlideMeta {
  id: number;
  label: string;
  icon: typeof Compass;
}

const SLIDES: SlideMeta[] = [
  { id: 1, label: '1. Problem & Core Concept', icon: Compass },
  { id: 2, label: '2. Required Domain Knowledge', icon: Award },
  { id: 3, label: '3. Data Flow & Architecture', icon: Database },
  { id: 4, label: '4. Stakeholders & Users', icon: Users },
  { id: 5, label: '5. Consulting Valuations', icon: DollarSign },
  { id: 6, label: '6. College & Resume Strategy', icon: Briefcase },
  { id: 7, label: '7. AI Vibe-Coding Prompts', icon: Code2 },
  { id: 8, label: '8. Further Enhancements', icon: Sparkles },
];

export function AboutPage() {
  const [activeSlide, setActiveSlide] = useState<number>(1);
  const [expandedPromptId, setExpandedPromptId] = useState<string>('1.1');
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  const handleCopyPrompt = async (id: string, body: string) => {
    try {
      await navigator.clipboard.writeText(body);
      setCopiedPromptId(id);
      window.setTimeout(() => setCopiedPromptId((curr) => (curr === id ? null : curr)), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="about-layout">
      <nav className="about-sidebar" aria-label="Educational guide slides">
        <div style={{ padding: '4px 6px 10px', borderBottom: '1px solid var(--border-hairline)', marginBottom: 8 }}>
          <p className="section-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <BookOpen size={12} aria-hidden="true" />
            Product Playbook
          </p>
        </div>

        {SLIDES.map((slide) => {
          const Icon = slide.icon;
          const isActive = slide.id === activeSlide;
          return (
            <button
              key={slide.id}
              type="button"
              className={`about-tab ${isActive ? 'active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => setActiveSlide(slide.id)}
            >
              <Icon size={15} aria-hidden="true" style={{ flexShrink: 0 }} />
              <span>{slide.label}</span>
            </button>
          );
        })}
      </nav>

      <section className="about-stage" aria-live="polite">
        <div className="about-card">
          {activeSlide === 1 && (
            <div className="about-slide-content">
              <div className="about-slide-heading">
                <Compass size={20} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                <h1 className="heading-account" style={{ fontSize: 26 }}>
                  The Business Problem: Ending “Spray &amp; Pray” Outbound
                </h1>
              </div>

              <p className="about-lead">
                Modern B2B outbound sales is trapped between <strong>sequence fatigue</strong> and{' '}
                <strong>research starvation</strong>. Sales Development Representatives (SDRs) face
                daily quotas of 80–120 touches, pushing them toward generic templates that get
                archived—while thorough manual account research across 10-Q filings, earnings calls,
                and job boards consumes <strong>20–30 minutes per prospect</strong>.
              </p>

              <div className="about-flow-box">
                <p className="section-label" style={{ marginBottom: 10 }}>
                  The Broken Outbound Loop
                </p>
                <div className="about-flow-row">
                  <span className="flow-pill flow-pill-warn">25-Min Manual Research</span>
                  <ArrowRight size={15} style={{ color: 'var(--text-muted)' }} />
                  <span className="flow-pill flow-pill-caution">Signal Latency &amp; Persona Mismatch</span>
                  <ArrowRight size={15} style={{ color: 'var(--text-muted)' }} />
                  <span className="flow-pill flow-pill-warn">Low Reply Rates &amp; Hallucinated AI Copy</span>
                </div>
              </div>

              <p className="about-body">
                When teams naively bolt an LLM onto outbound, they create a <strong>trust bug</strong>:
                the model fabricates compliments or ignores sensitive events like layoffs. In
                enterprise sales, one hallucinated claim can burn a Fortune 500 account for a year.
              </p>

              <div className="about-callout">
                <strong>The Solution (Signal-Based AI SDR Research &amp; Outreach Copilot):</strong> Separate verifiable{' '}
                <em>Account Signals</em> from <em>Persona Hypotheses</em>. Every drafted touch must
                cite a timestamped <code className="mono">signal_id</code> and verbatim{' '}
                <code className="mono">evidence_quote</code>, pass a rule-based Critic Gate, and
                respect negative-signal guardrails before export.
              </div>
            </div>
          )}

          {activeSlide === 2 && (
            <div className="about-slide-content">
              <div className="about-slide-heading">
                <Award size={20} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                <h1 className="heading-account" style={{ fontSize: 26 }}>
                  Required Domain Knowledge &amp; Key Concepts
                </h1>
              </div>

              <p className="about-lead">
                Vibe coding amplifies whatever mental model you bring into it. Before building an AI
                SDR copilot, students should master these six enterprise Go-To-Market (GTM) and AI
                reliability concepts:
              </p>

              <div className="about-grid-2">
                {DOMAIN_TERMS.map((item) => (
                  <div key={item.term} className="about-mini-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                      <strong style={{ fontSize: 14 }}>{item.term}</strong>
                      <span className="micro-badge">{item.category}</span>
                    </div>
                    <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      {item.definition}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSlide === 3 && (
            <div className="about-slide-content">
              <div className="about-slide-heading">
                <Database size={20} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                <h1 className="heading-account" style={{ fontSize: 26 }}>
                  High-Level Data Flow &amp; Architecture
                </h1>
              </div>

              <p className="about-lead">
                Instead of a monolithic “prompt wrapper,” the application is structured as a
                deterministic 5-stage pipeline with strict TypeScript contracts and progressive
                3-tier scaling:
              </p>

              <div className="about-flow-box">
                <p className="section-label" style={{ marginBottom: 10 }}>
                  Signal-to-Sequence Pipeline
                </p>
                <div className="about-flow-row">
                  <span className="flow-pill flow-pill-ok">1. Ingest (EDGAR / News / Hiring)</span>
                  <ArrowRight size={14} style={{ color: 'var(--text-muted)' }} />
                  <span className="flow-pill">2. Normalize &amp; Rank (Recency × Weight)</span>
                  <ArrowRight size={14} style={{ color: 'var(--text-muted)' }} />
                  <span className="flow-pill">3. Persona Mapping</span>
                  <ArrowRight size={14} style={{ color: 'var(--text-muted)' }} />
                  <span className="flow-pill">4. 5-Touch Sequence Draft</span>
                  <ArrowRight size={14} style={{ color: 'var(--text-muted)' }} />
                  <span className="flow-pill flow-pill-ok">5. Critic Gate &amp; Export</span>
                </div>
              </div>

              <div className="about-grid-3">
                <div className="about-mini-card">
                  <span className="micro-badge">Tier 1 · Active MVP</span>
                  <h3 style={{ margin: '8px 0 4px', fontSize: 14.5 }}>Zero-Config Workbench</h3>
                  <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
                    Typed local JSON fixtures (`SNOW`, `HUBS`, `SHOP`), instant client-side
                    filtering, deterministic 5-touch generator, rule-based Critic Gate, and
                    Markdown/CSV export.
                  </p>
                </div>

                <div className="about-mini-card">
                  <span className="micro-badge">Tier 2 · Live Data</span>
                  <h3 style={{ margin: '8px 0 4px', fontSize: 14.5 }}>Server Ingestion &amp; LLM</h3>
                  <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
                    Server-side SEC EDGAR (`data.sec.gov`) + NewsAPI routes with TTL caching and
                    fixture fallbacks, skeleton loaders, and structured-JSON Gemini/OpenAI drafting.
                  </p>
                </div>

                <div className="about-mini-card">
                  <span className="micro-badge">Tier 3 · Enterprise</span>
                  <h3 style={{ margin: '8px 0 4px', fontSize: 14.5 }}>Supabase, RBAC &amp; Analytics</h3>
                  <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
                    Postgres persistence with Row-Level Security (RLS), `audit_logs`, role-based
                    route guards, and Recharts signal-velocity &amp; grounding compliance dashboards.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeSlide === 4 && (
            <div className="about-slide-content">
              <div className="about-slide-heading">
                <Users size={20} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                <h1 className="heading-account" style={{ fontSize: 26 }}>
                  Stakeholders, Users &amp; Daily Workflow
                </h1>
              </div>

              <p className="about-lead">
                Four distinct roles inside a B2B revenue organization interact with a Signal-Based
                SDR Copilot—each measuring success differently:
              </p>

              <div className="about-grid-2">
                <div className="about-mini-card">
                  <strong style={{ fontSize: 14 }}>Sales Development Reps (SDRs / BDRs)</strong>
                  <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--text-secondary)' }}>
                    <strong>How they use it:</strong> Select a target ticker, scan ranked 7d/30d
                    signals, pick a persona (`CFO`, `VP Eng`, `CISO`), tweak inline copy, verify
                    citations in the right drawer, and export to Outreach/Salesloft in under 3 minutes.
                  </p>
                </div>

                <div className="about-mini-card">
                  <strong style={{ fontSize: 14 }}>Account Executives (AEs)</strong>
                  <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--text-secondary)' }}>
                    <strong>How they use it:</strong> Pre-call executive prep—using the verbatim
                    10-Q/8-K evidence quotes and persona objection library to anchor discovery calls
                    in verifiable business pain.
                  </p>
                </div>

                <div className="about-mini-card">
                  <strong style={{ fontSize: 14 }}>RevOps &amp; Sales Enablement</strong>
                  <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--text-secondary)' }}>
                    <strong>How they use it:</strong> Govern the central `ValuePropConfig`,
                    negative-signal watchlists, and Critic compliance rules so every rep stays on
                    message and off spam lists.
                  </p>
                </div>

                <div className="about-mini-card">
                  <strong style={{ fontSize: 14 }}>VP of Sales / CRO</strong>
                  <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--text-secondary)' }}>
                    <strong>How they use it:</strong> Track Grounding Score compliance, signal-to-meeting
                    conversion lift, and territory coverage without increasing headcount.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeSlide === 5 && (
            <div className="about-slide-content">
              <div className="about-slide-heading">
                <DollarSign size={20} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                <h1 className="heading-account" style={{ fontSize: 26 }}>
                  External Consulting Cost &amp; Commercial Valuation
                </h1>
              </div>

              <p className="about-lead">
                What would a boutique B2B AI engineering consultancy charge an enterprise revenue
                team to design, architect, build, and deploy this platform from scratch?
              </p>

              <table className="about-table">
                <thead>
                  <tr>
                    <th>Delivery Phase</th>
                    <th>Scope &amp; Deliverables</th>
                    <th>Timeline</th>
                    <th>Est. Consulting Fee</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Discovery &amp; UX Design</strong></td>
                    <td>GTM interviews, signal taxonomy, Signal Atelier design system, clickable Figma prototypes</td>
                    <td className="mono">2–3 wks</td>
                    <td className="mono">$18,000 – $28,000</td>
                  </tr>
                  <tr>
                    <td><strong>Tier 1–2 Core Build</strong></td>
                    <td>React/TS 3-pane workbench, SEC EDGAR + NewsAPI ingestion, structured LLM &amp; Critic Gate</td>
                    <td className="mono">5–7 wks</td>
                    <td className="mono">$45,000 – $75,000</td>
                  </tr>
                  <tr>
                    <td><strong>Tier 3 Enterprise &amp; Security</strong></td>
                    <td>Supabase/Postgres RLS, SSO/RBAC, CRM webhooks, Recharts analytics, SOC2-ready audit logs</td>
                    <td className="mono">4–6 wks</td>
                    <td className="mono">$35,000 – $60,000</td>
                  </tr>
                  <tr>
                    <td><strong>Total Custom Build</strong></td>
                    <td><strong>End-to-end production deployment &amp; enablement</strong></td>
                    <td className="mono"><strong>11–16 wks</strong></td>
                    <td className="mono"><strong>$98,000 – $163,000</strong></td>
                  </tr>
                </tbody>
              </table>

              <div className="about-callout">
                <strong>Why it commands this value:</strong> Replacing even 15 minutes of manual
                research across a 20-person SDR team saves <strong>~100+ hours/week</strong> while
                lifting qualified meeting rates—delivering a typical commercial payback under 90 days.
              </div>
            </div>
          )}

          {activeSlide === 6 && (
            <div className="about-slide-content">
              <div className="about-slide-heading">
                <Briefcase size={20} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                <h1 className="heading-account" style={{ fontSize: 26 }}>
                  College Application &amp; Resume Differentiation Strategy
                </h1>
              </div>

              <p className="about-lead">
                Admissions officers and hiring managers see hundreds of generic “ChatGPT wrappers.”
                This project stands out because it demonstrates <strong>domain fluency</strong>,{' '}
                <strong>trust/verification engineering</strong>, and <strong>editorial UI craft</strong>.
              </p>

              <div className="about-grid-2">
                <div className="about-mini-card">
                  <strong style={{ fontSize: 14 }}>What Signals Top-1% Engineering</strong>
                  <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 13, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <li>Enforces a schema-level <strong>Domain Grounding Contract</strong> rather than prompt-only “do not hallucinate” wishes.</li>
                    <li>Separates pure business services (ranking, critic policy, export) from React presentation components.</li>
                    <li>Handles real-world failure modes: negative-signal tone guardrails, export gating, and WCAG AA accessibility.</li>
                  </ul>
                </div>

                <div className="about-mini-card">
                  <strong style={{ fontSize: 14 }}>Resume-Ready Bullet Points</strong>
                  <ul style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 13, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <li><em>“Architected a citation-first AI SDR workbench in React &amp; strict TypeScript that maps SEC 8-K/10-Q and hiring signals into persona-specific 5-touch sequences.”</em></li>
                    <li><em>“Built a deterministic Critic Gate &amp; Negative-Signal Guardrail engine enforcing 100% source-quote traceability and blocking ungrounded outbound exports.”</em></li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeSlide === 7 && (
            <div className="about-slide-content">
              <div className="about-slide-heading">
                <Code2 size={20} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                <h1 className="heading-account" style={{ fontSize: 26 }}>
                  AI Vibe-Coding Prompt Runway
                </h1>
              </div>

              <p className="about-lead">
                Click any prompt below to inspect or copy the exact tiered sequence from{' '}
                <code className="mono">prompts.md</code> used to architect and scale this workbench:
              </p>

              <div className="prompt-accordion">
                {VIBE_CODING_PROMPTS.map((p) => {
                  const isOpen = expandedPromptId === p.id;
                  const isCopied = copiedPromptId === p.id;
                  return (
                    <div key={p.id} className="prompt-item">
                      <div className="prompt-header">
                        <button
                          type="button"
                          className="prompt-toggle"
                          aria-expanded={isOpen}
                          onClick={() => setExpandedPromptId(isOpen ? '' : p.id)}
                        >
                          <span className="micro-badge">{p.id}</span>
                          <span style={{ fontWeight: 600, fontSize: 13.5, textAlign: 'left' }}>
                            {p.title}
                          </span>
                          <span className="micro-badge" style={{ marginLeft: 'auto' }}>
                            {p.tier}
                          </span>
                        </button>

                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() => void handleCopyPrompt(p.id, p.body)}
                          aria-label={`Copy ${p.title}`}
                        >
                          {isCopied ? <Check size={13} /> : <Copy size={13} />}
                          {isCopied ? 'Copied' : 'Copy'}
                        </button>

                        <button
                          type="button"
                          className="btn btn-icon btn-sm"
                          onClick={() => setExpandedPromptId(isOpen ? '' : p.id)}
                          aria-label={isOpen ? 'Collapse prompt' : 'Expand prompt'}
                        >
                          {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </button>
                      </div>

                      {isOpen && (
                        <pre className="prompt-code">
                          <code>{p.body}</code>
                        </pre>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeSlide === 8 && (
            <div className="about-slide-content">
              <div className="about-slide-heading">
                <Sparkles size={20} style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                <h1 className="heading-account" style={{ fontSize: 26 }}>
                  Further Enhancements &amp; Production Roadmap
                </h1>
              </div>

              <p className="about-lead">
                Once Tier 1–3 are complete, high-growth revenue teams typically extend this platform
                with four production-grade capabilities:
              </p>

              <div className="about-grid-2">
                <div className="about-mini-card">
                  <strong style={{ fontSize: 14 }}>1. Live CRM &amp; Sequencer Bi-Directional Sync</strong>
                  <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--text-secondary)' }}>
                    Push approved 5-touch sequences directly into HubSpot, Salesforce, Outreach, or
                    Apollo while pulling closed-lost notes to avoid repeating failed angles.
                  </p>
                </div>

                <div className="about-mini-card">
                  <strong style={{ fontSize: 14 }}>2. Paid Intent &amp; Enrichment Connectors</strong>
                  <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--text-secondary)' }}>
                    Layer Clay, 6sense, Bombora, or LinkedIn Sales Navigator exports on top of SEC
                    EDGAR and NewsAPI for private-company coverage.
                  </p>
                </div>

                <div className="about-mini-card">
                  <strong style={{ fontSize: 14 }}>3. Call Intelligence Objection Feedback Loop</strong>
                  <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--text-secondary)' }}>
                    Ingest Gong/Chorus call transcripts to automatically update each persona’s
                    live objection library and winning proof points.
                  </p>
                </div>

                <div className="about-mini-card">
                  <strong style={{ fontSize: 14 }}>4. Reply Attribution &amp; Signal ROI</strong>
                  <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--text-secondary)' }}>
                    Measure which signal types (e.g., 8-K leadership changes vs. hiring surges)
                    generate the highest positive reply rate per persona.
                  </p>
                </div>
              </div>
            </div>
          )}

          <footer className="about-footer">
            <button
              type="button"
              className="btn"
              disabled={activeSlide === 1}
              onClick={() => setActiveSlide((s) => Math.max(1, s - 1))}
            >
              <ChevronLeft size={14} />
              Previous
            </button>

            <span className="mono" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
              Slide {activeSlide} of {SLIDES.length}
            </span>

            <button
              type="button"
              className="btn btn-primary"
              disabled={activeSlide === SLIDES.length}
              onClick={() => setActiveSlide((s) => Math.min(SLIDES.length, s + 1))}
            >
              Next
              <ChevronRight size={14} />
            </button>
          </footer>
        </div>
      </section>
    </div>
  );
}
