import type {
  AccountSignal,
  AccountSignalBundle,
  OutreachTouch,
  PersonaProfile,
  ValuePropConfig,
} from '../types/domain';
import { evaluateSequenceCritic } from './criticService';

function getPersonaAngle(persona: PersonaProfile, hasNegative: boolean): string {
  if (persona.id === 'cfo') {
    return hasNegative
      ? 'protecting operating margin and consolidating redundant cloud spend with sub-6-month payback'
      : 'keeping cloud COGS predictable as AI workloads scale';
  }
  if (persona.id === 'ciso') {
    return hasNegative
      ? 'automating audit evidence without adding headcount or expanding IAM blast radius'
      : 'enforcing continuous least-privilege governance across regional cloud enclaves';
  }
  return hasNegative
    ? 'eliminating wasted compute without pulling engineers off core roadmap work'
    : 'attributing workload cost per query without adding production latency';
}

function applySkepticalRewrite(text: string): string {
  return text
    .replace(/\bwe help teams\b/gi, 'teams use this to')
    .replace(/\bworth a quick chat\b/gi, 'worth a 10-minute benchmark check')
    .replace(/\bexcited to\b/gi, 'looking to')
    .replace(/\bseamless(?:ly)?\b/gi, 'low-friction')
    .replace(/\bunlock(?:ing)?\b/gi, 'recover')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function generateDeterministicSequence(
  bundle: AccountSignalBundle,
  visibleSignals: AccountSignal[],
  persona: PersonaProfile,
  valueProp: ValuePropConfig,
  skepticalMode: boolean
): OutreachTouch[] {
  const pool = visibleSignals.length > 0 ? visibleSignals : bundle.signals;
  const primary = pool[0];
  const secondary = pool[1] ?? primary;
  const tertiary = pool[2] ?? secondary;
  const hasNegative = bundle.signals.some((s) => s.isNegativeSignal);
  const angle = getPersonaAngle(persona, hasNegative);

  const primaryRef = primary ? `${primary.sourceTitle} (${primary.detectedAt})` : `${bundle.companyName} filings`;
  const secondarySummary = secondary ? secondary.summary : 'recent infrastructure priorities';
  const tertiarySummary = tertiary ? tertiary.summary : 'team capacity shifts';

  const rawTouches: OutreachTouch[] = [
    {
      id: `${bundle.ticker}-${persona.id}-t1`,
      channel: 'email',
      stepNumber: 1,
      timingLabel: 'Day 1',
      label: 'Email 1 — Trigger-First',
      subjectOrHook: primary
        ? `${bundle.ticker} ${primary.signalType === 'filing_risk' ? 'filing' : 'signal'}: ${persona.kpis[0] ?? 'cost control'}`
        : `${bundle.companyName} — ${persona.kpis[0] ?? 'efficiency'}`,
      body: skepticalMode
        ? `Noticed in ${primaryRef} that ${primary?.summary ?? 'infrastructure spend is in focus'}.\n\nFor ${persona.roleTitle} teams facing that exact trade-off, ${valueProp.productName} focuses strictly on ${angle}—read-only telemetry, no agent overhead.\n\nIf you are already tracking this internally, happy to share our 2-page benchmark breakdown instead of booking time. Useful?`
        : `Read ${primaryRef} regarding ${bundle.companyName}: ${primary?.summary ?? 'recent operational shifts'}.\n\nGiven your focus on ${persona.kpis[0] ?? 'efficiency'}, we built ${valueProp.productName} to support ${angle}.\n\nOpen to a brief 12-minute look at how peer ${bundle.industry} teams handle this?`,
      linkedSignalIds: primary ? [primary.id] : [],
      groundingStatus: 'cited',
      criticFindings: [],
      flaggedAcknowledged: false,
      recommendedMaxWords: 95,
    },
    {
      id: `${bundle.ticker}-${persona.id}-t2`,
      channel: 'linkedin',
      stepNumber: 2,
      timingLabel: 'Day 3',
      label: 'LinkedIn Note',
      subjectOrHook: `Connection note — ${bundle.ticker} ${persona.roleTitle}`,
      body: skepticalMode
        ? `Saw ${bundle.companyName}'s recent update on ${secondarySummary.toLowerCase()} Sharing a concise peer note on ${angle}—no pitch deck, just raw unit-cost numbers if helpful.`
        : `Following ${bundle.companyName}'s recent move around ${secondarySummary.toLowerCase()} Would love to connect and share what we're seeing on ${angle}.`,
      linkedSignalIds: secondary ? [secondary.id] : [],
      groundingStatus: 'cited',
      criticFindings: [],
      flaggedAcknowledged: false,
      recommendedMaxWords: 45,
    },
    {
      id: `${bundle.ticker}-${persona.id}-t3`,
      channel: 'email',
      stepNumber: 3,
      timingLabel: 'Day 6',
      label: 'Email 2 — Threaded Follow-Up',
      subjectOrHook: `Re: ${primary ? `${bundle.ticker} ${primary.signalType === 'filing_risk' ? 'filing' : 'signal'}` : bundle.companyName}`,
      body: skepticalMode
        ? `One concrete data point to add to my note: ${tertiarySummary}\n\nMost ${persona.roleTitle} leaders push back with "${persona.objections[0] ?? 'we handle this internally'}"—which is fair. Our customers run a 14-day read-only audit first to verify hard savings before any rollout.\n\nWant the sample audit output?`
        : `Adding one quick angle to my earlier note—${tertiarySummary}\n\nWe often hear "${persona.objections[0] ?? 'we already track this internally'}" from ${persona.roleTitle} teams. ${valueProp.corePitch}\n\nWorth comparing notes next week?`,
      linkedSignalIds: tertiary ? [tertiary.id] : [],
      groundingStatus: 'cited',
      criticFindings: [],
      flaggedAcknowledged: false,
      recommendedMaxWords: 85,
    },
    {
      id: `${bundle.ticker}-${persona.id}-t4`,
      channel: 'call_script',
      stepNumber: 4,
      timingLabel: 'Day 9',
      label: 'Cold Call — 20s Opener',
      subjectOrHook: 'Permission-based spoken opener (~20s)',
      body: skepticalMode
        ? `"Hi, this is [Name] at ${valueProp.productName}. I know I'm catching you cold—do you have 20 seconds so I can tell you why I called?\n\nI read ${primaryRef} on ${bundle.companyName}'s focus on ${angle}. We help ${persona.roleTitle} teams cut compute waste without touching production latency. Is that on your radar this quarter, or already solved?"`
        : `"Hi, this is [Name] from ${valueProp.productName}—mind if I take 20 seconds to explain why I reached out?\n\nI saw ${primaryRef} highlighting ${bundle.companyName}'s recent shifts, and we've been helping ${persona.roleTitle} leaders with ${angle}. How are you approaching that right now?"`,
      linkedSignalIds: primary ? [primary.id] : [],
      groundingStatus: 'cited',
      criticFindings: [],
      flaggedAcknowledged: false,
      recommendedMaxWords: 75,
    },
    {
      id: `${bundle.ticker}-${persona.id}-t5`,
      channel: 'email',
      stepNumber: 5,
      timingLabel: 'Day 13',
      label: 'Value / Exit Touch',
      subjectOrHook: `Closing the loop — ${bundle.ticker} benchmark`,
      body: skepticalMode
        ? `I'll stop reaching out after this note. Given ${primaryRef}, I put together a 1-page ${bundle.industry} cost-governance checklist tailored for ${persona.roleTitle} teams.\n\nNo call required—reply "send" if you want the PDF, otherwise I'll close your file.`
        : `Last note from me—based on ${primaryRef}, I pulled a short ${bundle.industry} benchmark on ${angle} that may be useful for your Q1 planning.\n\nHappy to send it over with zero strings attached, or close the loop here.`,
      linkedSignalIds: primary ? [primary.id] : [],
      groundingStatus: 'cited',
      criticFindings: [],
      flaggedAcknowledged: false,
      recommendedMaxWords: 65,
    },
  ];

  const transformed = skepticalMode
    ? rawTouches.map((t) => ({ ...t, body: applySkepticalRewrite(t.body) }))
    : rawTouches;

  return evaluateSequenceCritic(transformed, bundle.signals, valueProp);
}

