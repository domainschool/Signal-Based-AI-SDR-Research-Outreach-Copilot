import type {
  AccountSignalBundle,
  OutreachTouch,
  PersonaProfile,
} from '../types/domain';

export function formatSequenceMarkdown(
  bundle: AccountSignalBundle,
  persona: PersonaProfile,
  touches: OutreachTouch[],
  groundingScore: number
): string {
  const header = [
    `# ${bundle.companyName} (${bundle.ticker}) — ${persona.roleTitle} Sequence`,
    `**Grounding Score:** ${groundingScore}% Cited | **Touches:** ${touches.length}`,
    '',
  ];

  const sections = touches.map((touch) => {
    const signals =
      touch.linkedSignalIds.length > 0 ? touch.linkedSignalIds.join(', ') : 'None';
    return [
      `## Touch ${touch.stepNumber}: ${touch.label} (${touch.timingLabel} · ${touch.channel})`,
      `- **Status:** \`${touch.groundingStatus.toUpperCase()}\` | **Cited Signals:** ${signals}`,
      `- **Subject / Hook:** ${touch.subjectOrHook}`,
      '',
      touch.body,
      '',
    ].join('\n');
  });

  return [...header, ...sections].join('\n');
}

function escapeCsvCell(value: string): string {
  const safe = value.replace(/"/g, '""');
  return `"${safe}"`;
}

export function formatSequenceCsv(
  bundle: AccountSignalBundle,
  persona: PersonaProfile,
  touches: OutreachTouch[]
): string {
  const headers = [
    'ticker',
    'company_name',
    'persona',
    'step_number',
    'timing_label',
    'channel',
    'grounding_status',
    'linked_signal_ids',
    'subject_or_hook',
    'body',
  ];

  const rows = touches.map((t) =>
    [
      bundle.ticker,
      bundle.companyName,
      persona.roleTitle,
      String(t.stepNumber),
      t.timingLabel,
      t.channel,
      t.groundingStatus,
      t.linkedSignalIds.join('|'),
      t.subjectOrHook,
      t.body,
    ]
      .map(escapeCsvCell)
      .join(',')
  );

  return [headers.join(','), ...rows].join('\n');
}

export function downloadTextFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

