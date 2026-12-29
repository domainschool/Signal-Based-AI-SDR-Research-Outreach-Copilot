import type {
  AccountSignal,
  RecencyWindow,
  SignalType,
} from '../types/domain';

export const SIGNAL_TYPE_LABELS: Record<SignalType, string> = {
  filing_risk: '8-K / 10-Q',
  earnings_priority: 'Earnings',
  leadership_change: 'Leadership',
  hiring_surge: 'Hiring',
  news_event: 'News',
};

const TYPE_WEIGHT: Record<SignalType, number> = {
  filing_risk: 1.35,
  leadership_change: 1.3,
  earnings_priority: 1.2,
  hiring_surge: 1.1,
  news_event: 0.95,
};

const CONFIDENCE_WEIGHT: Record<AccountSignal['confidence'], number> = {
  high: 1.25,
  medium: 1.0,
  low: 0.75,
};

export function computeSignalRankScore(signal: AccountSignal): number {
  const recencyDecay = Math.max(0.2, 1 - signal.recencyDays / 100);
  return Math.round(
    recencyDecay * TYPE_WEIGHT[signal.signalType] * CONFIDENCE_WEIGHT[signal.confidence] * 100
  );
}

export function filterAndRankSignals(
  signals: AccountSignal[],
  activeType: SignalType | 'all',
  recencyWindow: RecencyWindow
): AccountSignal[] {
  return signals
    .filter((s) => s.recencyDays <= recencyWindow)
    .filter((s) => (activeType === 'all' ? true : s.signalType === activeType))
    .slice()
    .sort((a, b) => computeSignalRankScore(b) - computeSignalRankScore(a));
}

export function getNegativeSignals(signals: AccountSignal[]): AccountSignal[] {
  return signals.filter((s) => s.isNegativeSignal === true);
}

