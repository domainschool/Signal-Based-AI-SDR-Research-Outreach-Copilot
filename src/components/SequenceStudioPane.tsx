import {
  AlertOctagon,
  CheckCircle2,
  Link2,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type {
  AccountSignal,
  AccountSignalBundle,
  OutreachTouch,
  PersonaProfile,
} from '../types/domain';

interface SequenceStudioPaneProps {
  bundle: AccountSignalBundle;
  personas: PersonaProfile[];
  activePersona: PersonaProfile;
  onSelectPersona: (id: string) => void;
  skepticalMode: boolean;
  onToggleSkepticalMode: () => void;
  touches: OutreachTouch[];
  activeTouchIndex: number;
  onSelectTouch: (index: number) => void;
  allAccountSignals: AccountSignal[];
  onUpdateTouch: (touchId: string, field: 'subjectOrHook' | 'body', value: string) => void;
  onToggleSignalLink: (touchId: string, signalId: string) => void;
  onAcknowledgeFlag: (touchId: string) => void;
  onInspectSignal: (signalId: string) => void;
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function ChannelIcon({ channel }: { channel: OutreachTouch['channel'] }) {
  if (channel === 'linkedin') return <MessageSquare size={13} aria-hidden="true" />;
  if (channel === 'call_script') return <Phone size={13} aria-hidden="true" />;
  return <Mail size={13} aria-hidden="true" />;
}

export function SequenceStudioPane({
  bundle,
  personas,
  activePersona,
  onSelectPersona,
  skepticalMode,
  onToggleSkepticalMode,
  touches,
  activeTouchIndex,
  onSelectTouch,
  allAccountSignals,
  onUpdateTouch,
  onToggleSignalLink,
  onAcknowledgeFlag,
  onInspectSignal,
}: SequenceStudioPaneProps) {
  return (
    <main className="pane pane-center" aria-label="Multi-touch sequence studio">
      <div className="pane-header">
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div>
            <p className="section-label">
              {bundle.industry} · {bundle.hqLocation}
            </p>
            <h1 className="heading-account">
              {bundle.companyName}{' '}
              <span className="mono" style={{ fontSize: 16, fontWeight: 500, color: 'var(--text-muted)' }}>
                {bundle.ticker}
              </span>
            </h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <div className="segmented" role="group" aria-label="Target persona">
              {personas.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`segmented-item ${p.id === activePersona.id ? 'active' : ''}`}
                  aria-pressed={p.id === activePersona.id}
                  onClick={() => onSelectPersona(p.id)}
                >
                  {p.roleTitle}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={`btn btn-sm ${skepticalMode ? 'btn-primary' : ''}`}
              aria-pressed={skepticalMode}
              onClick={onToggleSkepticalMode}
              title="Tighter word count, ROI/risk framing, lower hype"
            >
              <Sparkles size={13} aria-hidden="true" />
              Skeptical Buyer {skepticalMode ? 'On' : 'Off'}
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: 12.5, color: 'var(--text-secondary)' }}>
          <span className="section-label">Persona Focus:</span>
          {activePersona.kpis.slice(0, 3).map((kpi) => (
            <span key={kpi} className="micro-badge">
              {kpi}
            </span>
          ))}
        </div>
      </div>

      <div className="pane-body">
        {touches.map((touch, idx) => {
          const isActive = idx === activeTouchIndex;
          const words = countWords(touch.body);
          const overBudget = words > touch.recommendedMaxWords;

          return (
            <article
              key={touch.id}
              className={`touch-card ${isActive ? 'active' : ''}`}
              onClick={() => onSelectTouch(idx)}
            >
              <div className="touch-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span className="touch-step-badge">
                    {touch.stepNumber} · {touch.timingLabel}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 600, fontSize: 13.5 }}>
                    <ChannelIcon channel={touch.channel} />
                    {touch.label}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span
                    className="mono"
                    style={{
                      fontSize: 11.5,
                      color: overBudget ? 'var(--accent-secondary)' : 'var(--text-muted)',
                    }}
                  >
                    {words}/{touch.recommendedMaxWords}w
                  </span>

                  {touch.groundingStatus === 'cited' && (
                    <span className="status-badge status-cited">
                      <ShieldCheck size={12} aria-hidden="true" />
                      Cited
                    </span>
                  )}
                  {touch.groundingStatus === 'inference' && (
                    <span className="status-badge status-inference">
                      <Sparkles size={12} aria-hidden="true" />
                      Inference
                    </span>
                  )}
                  {touch.groundingStatus === 'flagged' && (
                    <span className="status-badge status-flagged">
                      <AlertOctagon size={12} aria-hidden="true" />
                      Flagged
                    </span>
                  )}
                </div>
              </div>

              <input
                type="text"
                className="touch-input-subject"
                value={touch.subjectOrHook}
                onChange={(e) => onUpdateTouch(touch.id, 'subjectOrHook', e.target.value)}
                aria-label={`Touch ${touch.stepNumber} subject or hook`}
              />

              <textarea
                className="touch-textarea"
                value={touch.body}
                onChange={(e) => onUpdateTouch(touch.id, 'body', e.target.value)}
                aria-label={`Touch ${touch.stepNumber} body`}
              />

              <div className="touch-footer">
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11.5, color: 'var(--text-muted)' }}>
                    <Link2 size={12} aria-hidden="true" />
                    Citations:
                  </span>
                  {allAccountSignals.map((sig) => {
                    const isLinked = touch.linkedSignalIds.includes(sig.id);
                    return (
                      <button
                        key={sig.id}
                        type="button"
                        className={`signal-id-pill ${isLinked ? 'linked' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleSignalLink(touch.id, sig.id);
                        }}
                        onMouseEnter={() => onInspectSignal(sig.id)}
                        title={isLinked ? `Unlink ${sig.id}` : `Link ${sig.id} as citation`}
                      >
                        {sig.id}
                      </button>
                    );
                  })}
                </div>
              </div>

              {touch.criticFindings.length > 0 && (
                <div className={`critic-strip ${touch.groundingStatus === 'flagged' ? 'flagged' : ''}`}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    {touch.criticFindings.map((f, fIdx) => (
                      <span key={`${touch.id}-${f.ruleId}-${fIdx}`}>{f.message}</span>
                    ))}
                  </div>
                  {touch.groundingStatus === 'flagged' && (
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAcknowledgeFlag(touch.id);
                      }}
                      disabled={touch.flaggedAcknowledged}
                    >
                      <CheckCircle2 size={12} aria-hidden="true" />
                      {touch.flaggedAcknowledged ? 'Acknowledged' : 'Acknowledge'}
                    </button>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </main>
  );
}

