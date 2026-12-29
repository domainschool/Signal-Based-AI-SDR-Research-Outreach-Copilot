import type {
  AccountSignal,
  CriticFinding,
  GroundingStatus,
  OutreachTouch,
  ValuePropConfig,
} from '../types/domain';

const HYPE_PATTERNS: RegExp[] = [
  /\b(revolutionary|game[- ]?changer|10x|guaranteed|skyrocket(?:ing)?|unprecedented|act now|urgent(?:ly)?|limited time)\b/i,
  /!{2,}/,
];

function extractOpeningSignature(text: string): string {
  const normalized = text
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .slice(0, 4)
    .join(' ');
  return normalized;
}

export function evaluateSequenceCritic(
  touches: OutreachTouch[],
  allAccountSignals: AccountSignal[],
  valueProp: ValuePropConfig
): OutreachTouch[] {
  const validSignalIds = new Set(allAccountSignals.map((s) => s.id));
  const hasNegativeSignal = allAccountSignals.some((s) => s.isNegativeSignal);
  const openingCounts = new Map<string, number>();

  for (const touch of touches) {
    const sig = extractOpeningSignature(touch.body);
    if (sig.length > 0) {
      openingCounts.set(sig, (openingCounts.get(sig) ?? 0) + 1);
    }
  }

  return touches.map((touch) => {
    const findings: CriticFinding[] = [];
    const validLinked = touch.linkedSignalIds.filter((id) => validSignalIds.has(id));
    const combinedText = `${touch.subjectOrHook} ${touch.body}`;

    if (validLinked.length === 0) {
      findings.push({
        ruleId: 'missing_citation',
        severity: 'error',
        message: 'No verified signal_id linked. Attach a source signal or treat as ungrounded.',
      });
    }

    for (const pattern of HYPE_PATTERNS) {
      const match = combinedText.match(pattern);
      if (match) {
        findings.push({
          ruleId: 'ungrounded_hype',
          severity: 'error',
          message: `Ungrounded urgency/superlative detected ("${match[0]}"). Replace with factual framing.`,
        });
        break;
      }
    }

    if (hasNegativeSignal) {
      const avoidedHit = valueProp.negativeSignalsToAvoid.find((term) =>
        term.trim().length > 0 && combinedText.toLowerCase().includes(term.toLowerCase())
      );
      if (avoidedHit) {
        findings.push({
          ruleId: 'negative_signal_clash',
          severity: 'error',
          message: `Tone conflict with active negative signal ("${avoidedHit}"). Shift to efficiency & risk containment.`,
        });
      }
    }

    const openingSig = extractOpeningSignature(touch.body);
    if (openingSig.length > 0 && (openingCounts.get(openingSig) ?? 0) > 1) {
      findings.push({
        ruleId: 'repetitive_opening',
        severity: 'warning',
        message: 'Opening phrasing repeats another touch in this sequence. Vary the hook.',
      });
    }

    const hasError = findings.some((f) => f.severity === 'error');
    const hasWarning = findings.some((f) => f.severity === 'warning');

    let groundingStatus: GroundingStatus;
    if (hasError) {
      groundingStatus = 'flagged';
    } else if (hasWarning || validLinked.length === 0) {
      groundingStatus = 'inference';
    } else {
      groundingStatus = 'cited';
    }

    return {
      ...touch,
      linkedSignalIds: validLinked,
      criticFindings: findings,
      groundingStatus,
      flaggedAcknowledged:
        groundingStatus === 'flagged' ? touch.flaggedAcknowledged : false,
    };
  });
}

export function computeGroundingScore(touches: OutreachTouch[]): number {
  if (touches.length === 0) return 0;
  const citedCount = touches.filter((t) => t.groundingStatus === 'cited').length;
  return Math.round((citedCount / touches.length) * 100);
}

export function countUnacknowledgedFlags(touches: OutreachTouch[]): number {
  return touches.filter((t) => t.groundingStatus === 'flagged' && !t.flaggedAcknowledged).length;
}

