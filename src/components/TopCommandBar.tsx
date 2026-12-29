import type { RefObject } from 'react';
import {
  Check,
  Copy,
  Download,
  Moon,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
} from 'lucide-react';
import type {
  AccountSignalBundle,
  DensityMode,
  RecencyWindow,
  ThemeMode,
} from '../types/domain';

interface TopCommandBarProps {
  activeView: 'workbench' | 'about';
  onSelectView: (view: 'workbench' | 'about') => void;
  accounts: AccountSignalBundle[];
  selectedTicker: string;
  onSelectTicker: (ticker: string) => void;
  tickerQuery: string;
  onTickerQueryChange: (q: string) => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
  groundingScore: number;
  unacknowledgedFlags: number;
  recencyWindow: RecencyWindow;
  onRecencyChange: (w: RecencyWindow) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  density: DensityMode;
  onDensityChange: (d: DensityMode) => void;
  copiedState: boolean;
  onCopyMarkdown: () => void;
  onExportCsv: () => void;
  onOpenValueProp: () => void;
  onReset: () => void;
}

const RECENCY_OPTIONS: RecencyWindow[] = [7, 30, 90];

export function TopCommandBar({
  activeView,
  onSelectView,
  accounts,
  selectedTicker,
  onSelectTicker,
  tickerQuery,
  onTickerQueryChange,
  searchInputRef,
  groundingScore,
  unacknowledgedFlags,
  recencyWindow,
  onRecencyChange,
  theme,
  onToggleTheme,
  density,
  onDensityChange,
  copiedState,
  onCopyMarkdown,
  onExportCsv,
  onOpenValueProp,
  onReset,
}: TopCommandBarProps) {
  const filteredAccounts = accounts.filter(
    (a) =>
      a.ticker.toLowerCase().includes(tickerQuery.trim().toLowerCase()) ||
      a.companyName.toLowerCase().includes(tickerQuery.trim().toLowerCase())
  );

  const exportBlocked = unacknowledgedFlags > 0;

  return (
    <header className="topbar">
      <div className="topbar-group">
        <div className="brand-mark" title="Signal-Based AI SDR Research & Outreach Copilot">
          <span className="brand-glyph" aria-hidden="true">
            S
          </span>
          <span className="brand-name">Signal-Based AI SDR Research &amp; Outreach Copilot</span>
        </div>

        <div className="segmented" role="group" aria-label="Application view">
          <button
            type="button"
            className={`segmented-item ${activeView === 'workbench' ? 'active' : ''}`}
            aria-pressed={activeView === 'workbench'}
            onClick={() => onSelectView('workbench')}
          >
            Workbench
          </button>
          <button
            type="button"
            className={`segmented-item ${activeView === 'about' ? 'active' : ''}`}
            aria-pressed={activeView === 'about'}
            onClick={() => onSelectView('about')}
          >
            About
          </button>
        </div>

        <div className="account-pill-group" role="group" aria-label="Target accounts">
          {filteredAccounts.map((acc) => (
            <button
              key={acc.ticker}
              type="button"
              className={`ticker-btn ${acc.ticker === selectedTicker ? 'active' : ''}`}
              onClick={() => onSelectTicker(acc.ticker)}
              title={acc.companyName}
            >
              {acc.ticker}
            </button>
          ))}
        </div>

        <div className="search-input-wrap">
          <Search size={13} className="search-icon" aria-hidden="true" />
          <input
            ref={searchInputRef}
            type="text"
            className="search-input"
            value={tickerQuery}
            onChange={(e) => onTickerQueryChange(e.target.value)}
            placeholder="Filter ticker..."
            aria-label="Filter ticker"
          />
          <span className="kbd-hint" aria-hidden="true">
            /
          </span>
        </div>

        <span className="micro-badge" title="Tier 1 local fixture mode">
          EDGAR · NewsAPI · Fixture
        </span>
      </div>

      <div className="topbar-group">
        <span
          className={`status-badge ${
            unacknowledgedFlags > 0
              ? 'status-flagged'
              : groundingScore >= 80
                ? 'status-cited'
                : 'status-inference'
          }`}
          title="Percentage of touches backed by verified citations with zero critic errors"
        >
          <ShieldCheck size={13} aria-hidden="true" />
          {groundingScore}% Cited
        </span>

        <div className="segmented" role="group" aria-label="Recency window">
          {RECENCY_OPTIONS.map((w) => (
            <button
              key={w}
              type="button"
              className={`segmented-item mono ${recencyWindow === w ? 'active' : ''}`}
              aria-pressed={recencyWindow === w}
              onClick={() => onRecencyChange(w)}
            >
              {w}d
            </button>
          ))}
        </div>
      </div>

      <div className="topbar-group">
        <button
          type="button"
          className="btn btn-icon"
          onClick={onOpenValueProp}
          title="Configure Value Proposition"
          aria-label="Configure Value Proposition"
        >
          <SlidersHorizontal size={14} />
        </button>

        <div className="segmented" role="group" aria-label="Density mode">
          <button
            type="button"
            className={`segmented-item ${density === 'comfortable' ? 'active' : ''}`}
            aria-pressed={density === 'comfortable'}
            onClick={() => onDensityChange('comfortable')}
          >
            Comfortable
          </button>
          <button
            type="button"
            className={`segmented-item ${density === 'compact' ? 'active' : ''}`}
            aria-pressed={density === 'compact'}
            onClick={() => onDensityChange('compact')}
          >
            Compact
          </button>
        </div>

        <button
          type="button"
          className="btn btn-icon"
          onClick={onToggleTheme}
          title={theme === 'light' ? 'Switch to Obsidian Dark Mode' : 'Switch to Warm Alabaster Light Mode'}
          aria-label="Toggle color theme"
        >
          {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
        </button>

        <button
          type="button"
          className="btn btn-icon"
          onClick={onReset}
          title="Reset to mock fixtures"
          aria-label="Reset to mock fixtures"
        >
          <RotateCcw size={14} />
        </button>

        <button
          type="button"
          className="btn"
          onClick={onCopyMarkdown}
          disabled={exportBlocked}
          title={
            exportBlocked
              ? `Acknowledge ${unacknowledgedFlags} flagged touch(es) before copying`
              : 'Copy Sequence Markdown (Cmd/Ctrl+Shift+C)'
          }
        >
          {copiedState ? <Check size={14} /> : <Copy size={14} />}
          {copiedState ? 'Copied' : 'Markdown'}
        </button>

        <button
          type="button"
          className="btn btn-primary"
          onClick={onExportCsv}
          disabled={exportBlocked}
          title={
            exportBlocked
              ? `Acknowledge ${unacknowledgedFlags} flagged touch(es) before exporting`
              : 'Download Sequence CSV'
          }
        >
          <Download size={14} />
          Export CSV
        </button>
      </div>
    </header>
  );
}

