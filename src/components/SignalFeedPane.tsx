import { AlertTriangle } from 'lucide-react';
import type { AccountSignal, SignalType } from '../types/domain';
import { SIGNAL_TYPE_LABELS, computeSignalRankScore } from '../services/signalService';

interface SignalFeedPaneProps {
  companyName: string;
  ticker: string;
  signals: AccountSignal[];
  negativeSignals: AccountSignal[];
  activeTypeFilter: SignalType | 'all';
  onTypeFilterChange: (type: SignalType | 'all') => void;
  inspectedSignalId: string | null;
  onSelectSignal: (signalId: string) => void;
}

const FILTER_OPTIONS: Array<{ value: SignalType | 'all'; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'filing_risk', label: '8-K/10-Q' },
  { value: 'earnings_priority', label: 'Earnings' },
  { value: 'leadership_change', label: 'Leadership' },
  { value: 'hiring_surge', label: 'Hiring' },
  { value: 'news_event', label: 'News' },
];

export function SignalFeedPane({
  companyName,
  ticker,
  signals,
  negativeSignals,
  activeTypeFilter,
  onTypeFilterChange,
  inspectedSignalId,
  onSelectSignal,
}: SignalFeedPaneProps) {
  return (
    <aside className="pane pane-left" aria-label="Account signal feed">
      <div className="pane-header">
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
          <h2 className="section-label">Signal Feed · {ticker}</h2>
          <span className="micro-badge">{signals.length} verified</span>
        </div>

        <div className="chip-row" role="group" aria-label="Filter signals by type">
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={`filter-chip ${activeTypeFilter === opt.value ? 'active' : ''}`}
              onClick={() => onTypeFilterChange(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="pane-body">
        {negativeSignals.length > 0 && (
          <div className="negative-banner" role="alert">
            <div className="negative-banner-title">
              <AlertTriangle size={14} aria-hidden="true" />
              Negative-Signal Guardrail
            </div>
            <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.45 }}>
              {negativeSignals[0]?.negativeSignalReason ??
                `${companyName} has active restructuring or cost-cut signals.`}
            </p>
            <span className="negative-banner-chip">
              Shift tone to efficiency &amp; risk containment
            </span>
          </div>
        )}

        {signals.length === 0 ? (
          <div className="evidence-box">
            <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)' }}>
              No signals match the current recency window and type filter. Expand to 90d or select All.
            </p>
          </div>
        ) : (
          signals.map((sig) => {
            const isSelected = sig.id === inspectedSignalId;
            const rankScore = computeSignalRankScore(sig);
            return (
              <button
                key={sig.id}
                type="button"
                className={`signal-card ${isSelected ? 'selected' : ''}`}
                data-confidence={sig.confidence}
                onClick={() => onSelectSignal(sig.id)}
              >
                <div className="signal-meta-row">
                  <span className="signal-id-pill">{sig.id}</span>
                  <span className="micro-badge">
                    {SIGNAL_TYPE_LABELS[sig.signalType]} · {sig.recencyDays}d
                  </span>
                </div>
                <p className="signal-summary">{sig.summary}</p>
                <div className="signal-meta-row">
                  <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                    Confidence: <strong style={{ color: 'var(--text-secondary)' }}>{sig.confidence}</strong>
                  </span>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    Score {rankScore}
                  </span>
                </div>
              </button>
            );
          })
        )}

        <p style={{ margin: '4px 0 0', fontSize: 11.5, color: 'var(--text-muted)' }} className="mono">
          Keys: J / K step signals · 1–5 jump touches
        </p>
      </div>
    </aside>
  );
}

