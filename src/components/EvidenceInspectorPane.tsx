import { AlertOctagon, ExternalLink, FileText, ShieldCheck } from 'lucide-react';
import type { AccountSignal, OutreachTouch, PersonaProfile } from '../types/domain';
import { SIGNAL_TYPE_LABELS } from '../services/signalService';

interface EvidenceInspectorPaneProps {
  inspectedSignal: AccountSignal | null;
  pulseSignalKey: number;
  activeTouch: OutreachTouch | undefined;
  activePersona: PersonaProfile;
}

export function EvidenceInspectorPane({
  inspectedSignal,
  pulseSignalKey,
  activeTouch,
  activePersona,
}: EvidenceInspectorPaneProps) {
  return (
    <aside className="pane pane-right" aria-label="Grounding and evidence inspector">
      <div className="pane-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <h2 className="section-label">Grounding &amp; Evidence</h2>
          {inspectedSignal && <span className="signal-id-pill linked">{inspectedSignal.id}</span>}
        </div>
      </div>

      <div className="pane-body">
        {inspectedSignal ? (
          <div key={pulseSignalKey} className="evidence-box pulse">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <span className="micro-badge">{SIGNAL_TYPE_LABELS[inspectedSignal.signalType]}</span>
              <span className="mono" style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                {inspectedSignal.detectedAt} ({inspectedSignal.recencyDays}d ago)
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 7 }}>
              <FileText size={14} style={{ marginTop: 3, flexShrink: 0, color: 'var(--text-muted)' }} />
              <strong style={{ fontSize: 13.5, lineHeight: 1.4 }}>{inspectedSignal.sourceTitle}</strong>
            </div>

            <blockquote className="evidence-quote">“{inspectedSignal.evidenceQuote}”</blockquote>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                Confidence:{' '}
                <strong style={{ color: 'var(--text-primary)', textTransform: 'capitalize' }}>
                  {inspectedSignal.confidence}
                </strong>
              </span>
              <a
                href={inspectedSignal.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="source-link"
              >
                Verify Source
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : (
          <div className="evidence-box">
            <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)' }}>
              Select or hover any <code className="mono">signal_id</code> to inspect its verbatim evidence quote.
            </p>
          </div>
        )}

        {activeTouch && (
          <section className="evidence-box" aria-label="Critic gate verdict">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 className="section-label">Critic Gate · Touch {activeTouch.stepNumber}</h3>
              {activeTouch.groundingStatus === 'cited' ? (
                <span className="status-badge status-cited">
                  <ShieldCheck size={12} aria-hidden="true" />
                  Passed
                </span>
              ) : (
                <span
                  className={`status-badge ${
                    activeTouch.groundingStatus === 'flagged' ? 'status-flagged' : 'status-inference'
                  }`}
                >
                  <AlertOctagon size={12} aria-hidden="true" />
                  {activeTouch.groundingStatus === 'flagged' ? 'Action Required' : 'Review'}
                </span>
              )}
            </div>

            {activeTouch.criticFindings.length === 0 ? (
              <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
                All claims are backed by {activeTouch.linkedSignalIds.length} verified signal
                {activeTouch.linkedSignalIds.length === 1 ? '' : 's'} with zero policy violations.
              </p>
            ) : (
              <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12.5, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: 6 }}>
                {activeTouch.criticFindings.map((f, idx) => (
                  <li key={`${f.ruleId}-${idx}`}>{f.message}</li>
                ))}
              </ul>
            )}
          </section>
        )}

        <section className="evidence-box" aria-label="Persona objection handling">
          <h3 className="section-label">{activePersona.roleTitle} · Likely Objections</h3>
          <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>
            Tone: {activePersona.preferredChannelTone}
          </p>
          <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12.5, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: 6 }}>
            {activePersona.objections.map((obj) => (
              <li key={obj}>{obj}</li>
            ))}
          </ul>
        </section>
      </div>
    </aside>
  );
}

