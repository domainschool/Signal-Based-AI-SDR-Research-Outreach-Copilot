export type SignalType =
  | 'earnings_priority'
  | 'leadership_change'
  | 'hiring_surge'
  | 'filing_risk'
  | 'news_event';

export type ConfidenceLevel = 'high' | 'medium' | 'low';

export type RecencyWindow = 7 | 30 | 90;

export type GroundingStatus = 'cited' | 'inference' | 'flagged';

export type OutreachChannel = 'email' | 'linkedin' | 'call_script';

export type ThemeMode = 'light' | 'dark';

export type DensityMode = 'comfortable' | 'compact';

export interface AccountSignal {
  id: string;
  ticker: string;
  companyName: string;
  signalType: SignalType;
  summary: string;
  detectedAt: string; // ISO date
  recencyDays: number;
  confidence: ConfidenceLevel;
  sourceTitle: string;
  sourceUrl: string;
  evidenceQuote: string;
  isNegativeSignal?: boolean;
  negativeSignalReason?: string;
}

export interface AccountSignalBundle {
  ticker: string;
  companyName: string;
  industry: string;
  hqLocation: string;
  signals: AccountSignal[];
}

export interface PersonaProfile {
  id: string;
  roleTitle: string;
  seniority: string;
  kpis: string[];
  objections: string[];
  preferredChannelTone: string;
}

export interface ValuePropConfig {
  productName: string;
  corePitch: string;
  negativeSignalsToAvoid: string[];
}

export interface CriticFinding {
  ruleId: 'missing_citation' | 'ungrounded_hype' | 'repetitive_opening' | 'negative_signal_clash';
  severity: 'error' | 'warning';
  message: string;
}

export interface OutreachTouch {
  id: string;
  channel: OutreachChannel;
  stepNumber: 1 | 2 | 3 | 4 | 5;
  timingLabel: string;
  label: string;
  subjectOrHook: string;
  body: string;
  linkedSignalIds: string[];
  groundingStatus: GroundingStatus;
  criticFindings: CriticFinding[];
  flaggedAcknowledged: boolean;
  recommendedMaxWords: number;
}

