import type {
  AccountSignalBundle,
  PersonaProfile,
  ValuePropConfig,
} from '../types/domain';

export const DEFAULT_VALUE_PROP: ValuePropConfig = {
  productName: 'Meridian FinOps & Cloud Governance',
  corePitch:
    'Automated cloud-spend attribution, workload right-sizing, and real-time compliance guardrails that cut wasted compute by 22–34% without slowing engineering releases.',
  negativeSignalsToAvoid: [
    'hypergrowth',
    'massive expansion',
    'skyrocketing headcount',
    'transformational moonshot',
  ],
};

export const PERSONA_PROFILES: PersonaProfile[] = [
  {
    id: 'vp_eng',
    roleTitle: 'VP Engineering',
    seniority: 'VP / SVP',
    kpis: ['Release velocity', 'Infrastructure reliability', 'Cloud cost per query', 'Zero-downtime migrations'],
    objections: [
      'We already have internal dashboards for cloud spend.',
      'My team cannot afford a 3-month instrumentation project.',
      'We do not want another agent adding latency to production.',
    ],
    preferredChannelTone: 'Direct, architectural, low-fluff, respects engineering time.',
  },
  {
    id: 'cfo',
    roleTitle: 'CFO',
    seniority: 'C-Suite',
    kpis: ['Gross margin expansion', 'Predictable cloud COGS', 'Payback period < 6 months', 'Vendor consolidation'],
    objections: [
      'Show me hard margin impact, not soft productivity claims.',
      'We are freezing net-new software spend this quarter.',
      'How does this reconcile with our existing ERP & FinOps reporting?',
    ],
    preferredChannelTone: 'Crisp, unit-economics driven, conservative on claims, audit-ready.',
  },
  {
    id: 'ciso',
    roleTitle: 'CISO',
    seniority: 'C-Suite / SVP',
    kpis: ['Audit readiness (SOC2/ISO)', 'Blast-radius containment', 'AI data governance', 'Zero unapproved shadow compute'],
    objections: [
      'Any tool touching cloud telemetry needs strict least-privilege IAM.',
      'We cannot send sensitive production logs outside our VPC.',
      'Security review cycles take 60+ days.',
    ],
    preferredChannelTone: 'Measured, risk-containment oriented, verifiable compliance posture.',
  },
];

export const ACCOUNT_BUNDLES: AccountSignalBundle[] = [
  {
    ticker: 'SNOW',
    companyName: 'Snowflake Inc.',
    industry: 'Cloud Data Platform',
    hqLocation: 'Bozeman, MT',
    signals: [
      {
        id: 'SNOW-10Q-01',
        ticker: 'SNOW',
        companyName: 'Snowflake Inc.',
        signalType: 'filing_risk',
        summary:
          'Q3 10-Q highlights GPU-related cloud infrastructure costs pressuring product gross margins as Cortex AI workloads scale.',
        detectedAt: '2026-12-23',
        recencyDays: 6,
        confidence: 'high',
        sourceTitle: 'SEC Form 10-Q — Item 2 (MD&A Margin Discussion)',
        sourceUrl: 'https://www.sec.gov/edgar/browse/?CIK=0001640147',
        evidenceQuote:
          'Product gross margin decreased 140 bps year-over-year primarily due to increased GPU compute capacity reserved to support customer adoption of AI features prior to full monetization.',
      },
      {
        id: 'SNOW-EARN-02',
        ticker: 'SNOW',
        companyName: 'Snowflake Inc.',
        signalType: 'earnings_priority',
        summary:
          'Management emphasized workload efficiency and predictable customer consumption controls as top FY27 retention levers.',
        detectedAt: '2026-12-18',
        recencyDays: 11,
        confidence: 'high',
        sourceTitle: 'Q3 FY27 Earnings Call Transcript — CEO Remarks',
        sourceUrl: 'https://investors.snowflake.com/',
        evidenceQuote:
          'Enterprise customers are asking for tighter visibility into AI query spend before expanding multi-year commitments; cost governance is now a board-level topic.',
      },
      {
        id: 'SNOW-HIRE-03',
        ticker: 'SNOW',
        companyName: 'Snowflake Inc.',
        signalType: 'hiring_surge',
        summary:
          'Open roles in Cloud FinOps & Security Governance rose from 3 to 11 postings over the past 24 days.',
        detectedAt: '2026-12-11',
        recencyDays: 18,
        confidence: 'medium',
        sourceTitle: 'Hiring Velocity Feed — Engineering & Security Tracks',
        sourceUrl: 'https://careers.snowflake.com/',
        evidenceQuote:
          '11 active requisitions mentioning "multi-cloud cost telemetry", "GPU utilization", and "FedRAMP/SOC2 automated controls" posted in the last 30 days.',
      },
      {
        id: 'SNOW-NEWS-04',
        ticker: 'SNOW',
        companyName: 'Snowflake Inc.',
        signalType: 'news_event',
        summary:
          'Expanded sovereign-cloud compliance footprint across EU regulated banking accounts, raising audit automation scope.',
        detectedAt: '2026-11-15',
        recencyDays: 44,
        confidence: 'medium',
        sourceTitle: 'Reuters Tech — European Financial Cloud Expansion',
        sourceUrl: 'https://www.reuters.com/technology/',
        evidenceQuote:
          'Snowflake announced dedicated EU financial-sector deployments requiring continuous policy attestation across regional data enclaves.',
      },
    ],
  },
  {
    ticker: 'HUBS',
    companyName: 'HubSpot, Inc.',
    industry: 'CRM & Customer Platform',
    hqLocation: 'Cambridge, MA',
    signals: [
      {
        id: 'HUBS-8K-01',
        ticker: 'HUBS',
        companyName: 'HubSpot, Inc.',
        signalType: 'filing_risk',
        summary:
          'Form 8-K discloses targeted real-estate consolidation and G&A efficiency program aimed at expanding operating margin by 200 bps.',
        detectedAt: '2026-12-24',
        recencyDays: 5,
        confidence: 'high',
        sourceTitle: 'SEC Form 8-K — Item 2.05 (Cost & Efficiency Plan)',
        sourceUrl: 'https://www.sec.gov/edgar/browse/?CIK=0001404655',
        evidenceQuote:
          'The Company approved a targeted operating efficiency plan focused on vendor consolidation, infrastructure unit-cost discipline, and selective real-estate exits.',
        isNegativeSignal: true,
        negativeSignalReason:
          'Active cost-efficiency & restructuring disclosure (8-K Item 2.05) — avoid growth-hype pitches; anchor strictly on hard cost reduction and risk containment.',
      },
      {
        id: 'HUBS-LEAD-02',
        ticker: 'HUBS',
        companyName: 'HubSpot, Inc.',
        signalType: 'leadership_change',
        summary:
          'Appointed new SVP of Platform Infrastructure with prior track record in multi-region AWS cost optimization.',
        detectedAt: '2026-12-16',
        recencyDays: 13,
        confidence: 'high',
        sourceTitle: 'HubSpot Investor Relations — Executive Announcement',
        sourceUrl: 'https://ir.hubspot.com/',
        evidenceQuote:
          'New infrastructure leadership will oversee cloud architecture reliability, AI inference unit economics, and platform security posture across global clusters.',
      },
      {
        id: 'HUBS-HIRE-03',
        ticker: 'HUBS',
        companyName: 'HubSpot, Inc.',
        signalType: 'hiring_surge',
        summary:
          'Staff SRE & Trust Engineering roles doubled (4 to 8) with focus on automated compliance evidence collection.',
        detectedAt: '2026-12-04',
        recencyDays: 25,
        confidence: 'medium',
        sourceTitle: 'Hiring Velocity Feed — Platform & Trust Org',
        sourceUrl: 'https://www.hubspot.com/careers',
        evidenceQuote:
          '8 open roles prioritizing "automated SOC2/ISO control mapping" and "AWS Graviton migration efficiency".',
      },
      {
        id: 'HUBS-EARN-04',
        ticker: 'HUBS',
        companyName: 'HubSpot, Inc.',
        signalType: 'earnings_priority',
        summary:
          'Up-market enterprise seat expansion requires stricter enterprise security questionnaires and predictable AI credit margins.',
        detectedAt: '2026-10-29',
        recencyDays: 61,
        confidence: 'low',
        sourceTitle: 'Q3 Earnings Call — CFO Commentary',
        sourceUrl: 'https://ir.hubspot.com/',
        evidenceQuote:
          'As we move up-market, enterprise procurement cycles scrutinize both security certifications and transparent infrastructure reliability.',
      },
    ],
  },
  {
    ticker: 'SHOP',
    companyName: 'Shopify Inc.',
    industry: 'Commerce Infrastructure',
    hqLocation: 'Ottawa, ON',
    signals: [
      {
        id: 'SHOP-EARN-01',
        ticker: 'SHOP',
        companyName: 'Shopify Inc.',
        signalType: 'earnings_priority',
        summary:
          'Post-BFCM operational debrief highlighted record checkout peak throughput and focus on keeping cloud hosting % of revenue flat.',
        detectedAt: '2026-12-26',
        recencyDays: 3,
        confidence: 'high',
        sourceTitle: 'Q4 Operational Update — Peak Commerce Infrastructure',
        sourceUrl: 'https://investors.shopify.com/',
        evidenceQuote:
          'Maintaining flat infrastructure spend as a percentage of GMV through Black Friday/Cyber Monday remains a core pillar of our free-cash-flow discipline.',
      },
      {
        id: 'SHOP-10Q-02',
        ticker: 'SHOP',
        companyName: 'Shopify Inc.',
        signalType: 'filing_risk',
        summary:
          '10-Q Risk Factors expanded disclosure on third-party AI model hosting costs and PCI-DSS v4.0 continuous compliance overhead.',
        detectedAt: '2026-12-14',
        recencyDays: 15,
        confidence: 'high',
        sourceTitle: 'SEC Form 10-Q — Item 1A Risk Factors',
        sourceUrl: 'https://www.sec.gov/edgar/browse/?CIK=0001594805',
        evidenceQuote:
          'Compliance with evolving payment security standards (PCI-DSS v4.0) and scaling merchant AI tooling may increase cloud and audit expenses if not tightly governed.',
      },
      {
        id: 'SHOP-HIRE-03',
        ticker: 'SHOP',
        companyName: 'Shopify Inc.',
        signalType: 'hiring_surge',
        summary:
          'Production Engineering & FinOps Automation openings jumped from 2 to 9 in 21 days.',
        detectedAt: '2026-12-08',
        recencyDays: 21,
        confidence: 'medium',
        sourceTitle: 'Hiring Velocity Feed — Production Engineering',
        sourceUrl: 'https://www.shopify.com/careers',
        evidenceQuote:
          '9 roles seeking engineers experienced in "real-time compute cost attribution" and "zero-latency policy guardrails".',
      },
      {
        id: 'SHOP-NEWS-04',
        ticker: 'SHOP',
        companyName: 'Shopify Inc.',
        signalType: 'news_event',
        summary:
          'Enterprise B2B wholesale push added three Fortune 500 retail migrations requiring rapid security sign-off.',
        detectedAt: '2026-11-10',
        recencyDays: 49,
        confidence: 'medium',
        sourceTitle: 'Commerce Tech Brief — Enterprise B2B Wins',
        sourceUrl: 'https://news.shopify.com/',
        evidenceQuote:
          'Enterprise retail migrations increasingly hinge on transparent cloud resilience and automated compliance reporting during procurement.',
      },
    ],
  },
];

