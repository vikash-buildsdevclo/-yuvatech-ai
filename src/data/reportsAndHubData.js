// ============================================
// MPLADS INTELLIGENCE — Phase 7 Reports & Data Hub Data
// ============================================

export const reportsList = [
  {
    id: 'REP-EXEC-01',
    title: 'Executive Report',
    category: 'National Overview',
    period: 'FY 2024-25 Q3',
    aiSummary:
      'National MPLADS fund utilization is at 80.8% with ₹11,980 Cr cumulative expenditure. High-density growth in solar water infrastructure and rural bituminous roads, with ₹86.4 Cr potential leakage identified across 247 critical projects.',
    metrics: [
      { label: 'Total Capital', value: '₹14,820 Cr' },
      { label: 'Expenditure', value: '₹11,980 Cr' },
      { label: 'Utilization', value: '80.8%' },
      { label: 'Critical Risk', value: '247 Works' },
    ],
    riskAnalysis:
      'Moderate systemic risk with concentrated cost escalation spikes in 3 regional clusters. Compliance integrity stands high at 87% national verification score.',
    recommendations: [
      'Expedite milestone clearance for 127 lagging rural health sub-centers.',
      'Mandate automated EXIF geo-telemetry before Q4 capital releases.',
    ],
    chartData: [
      { name: 'Roads', value: 34 },
      { name: 'Water', value: 24 },
      { name: 'Education', value: 18 },
      { name: 'Health', value: 12 },
      { name: 'Sanitation', value: 12 },
    ],
  },
  {
    id: 'REP-FUND-02',
    title: 'Fund Utilization Report',
    category: 'Fiscal Analytics',
    period: 'Quarterly Trajectory',
    aiSummary:
      'Phased financial disbursements show strong performance in Western & Southern states (Gujarat 94.2%, Tamil Nadu 91.5%). However, tribal block escrows in 12 aspirational blocks have remained dormant for over 14 months.',
    metrics: [
      { label: 'Drawdown Velocity', value: '76.4%' },
      { label: 'Escrow Reserves', value: '₹2,840 Cr' },
      { label: 'Top State', value: 'Gujarat (94%)' },
      { label: 'Dormant Capital', value: '₹94.2 Cr' },
    ],
    riskAnalysis:
      'Fiscal year-end disbursement flash clustering detected: 41% of annual drawdown concentrated in final March fortnight.',
    recommendations: [
      'Implement quarterly phased utilization caps to prevent year-end budget dumping.',
      'Auto-reallocate dormant funds in blocks idle for >12 months.',
    ],
    chartData: [
      { name: 'Q1', value: 21 },
      { name: 'Q2', value: 24 },
      { name: 'Q3', value: 26 },
      { name: 'Q4 (Surge)', value: 29 },
    ],
  },
  {
    id: 'REP-RISK-03',
    title: 'Project Risk Report',
    category: 'Risk Forensics',
    period: 'Live Neural Feed',
    aiSummary:
      'Algorithmic scanning across 248,392 records flags 1,348 anomalies. 384 works show high delinquency probability with average forecasted delay of 4.2 months.',
    metrics: [
      { label: 'Scanned Records', value: '248,392' },
      { label: 'Flagged Anomalies', value: '1,348' },
      { label: 'High Delay Prob', value: '127' },
      { label: 'Overrun Risk', value: '₹142.8 Cr' },
    ],
    riskAnalysis:
      'Cost overruns contribute 25% to the composite risk index, followed by schedule slippage (20%) and payment bursts (20%).',
    recommendations: [
      'Issue immediate stop-payment directives on milestone #4 for 18 high-divergence road projects.',
      'Enforce drone LiDAR terrain validation on steep gradient drainage works.',
    ],
    chartData: [
      { name: 'Low Risk', value: 68 },
      { name: 'Moderate', value: 18 },
      { name: 'High Risk', value: 10 },
      { name: 'Critical', value: 4 },
    ],
  },
  {
    id: 'REP-FRAUD-04',
    title: 'Fraud Detection Report',
    category: 'Integrity Surveillance',
    period: 'Forensic Audit Dossier',
    aiSummary:
      'Multi-tier graph analysis revealed 10 high-confidence fraud networks, including circular subcontracting cartels and 14 twin-invoiced duplicate works spanning state PWD schemes.',
    metrics: [
      { label: 'Cartel Hubs', value: '10 Scenarios' },
      { label: 'Duplicate Claims', value: '14 Works' },
      { label: 'Smurfing Batches', value: '34 Groups' },
      { label: 'Recoverable Capital', value: '₹19.2 Cr' },
    ],
    riskAnalysis:
      'Coordinated tender rotations detected among 5 vendors with common bank metadata and registered office addresses.',
    recommendations: [
      'Blacklist 5 front LLPs and freeze escrow disbursements pending CVC review.',
      'Mandate automated GeM benchmark pricing comparisons for all medical diagnostic equipment.',
    ],
    chartData: [
      { name: 'Cartels', value: 42 },
      { name: 'Duplicates', value: 28 },
      { name: 'Ghost Works', value: 18 },
      { name: 'Price Gouging', value: 12 },
    ],
  },
  {
    id: 'REP-DIST-05',
    title: 'District Performance Report',
    category: 'Decentralized Audit',
    period: 'Nationwide Rankings',
    aiSummary:
      'Evaluation across 780+ districts highlights stark variance: Pune and Ahmedabad exceed 96/100 performance scores, whereas Gaya (88 risk) and Banda (84 risk) exhibit structural monitoring gaps.',
    metrics: [
      { label: 'Districts Evaluated', value: '788' },
      { label: 'Top Tier Districts', value: '142' },
      { label: 'Vigilance Focus', value: '68' },
      { label: 'Avg District Spent', value: '₹48.6 Cr' },
    ],
    riskAnalysis:
      'Sub-divisional monitoring units in aspirational districts report 45% staff vacancy, impairing timely technical approvals.',
    recommendations: [
      'Establish District Project Monitoring Units (DPMUs) with dedicated third-party civil engineers.',
      'Institute annual District Collector performance rankings on fund speed and quality.',
    ],
    chartData: [
      { name: 'Top Tier', value: 38 },
      { name: 'Mid Tier', value: 46 },
      { name: 'Lagging', value: 16 },
    ],
  },
  {
    id: 'REP-COMP-06',
    title: 'Compliance Report',
    category: 'Statutory Verification',
    period: 'MoSPI Compliance Index',
    aiSummary:
      'National compliance rate registered at 87%. Sanction approvals (94%) and fund authorizations (89%) maintain highest compliance, while on-site asset geo-tagging (78%) remains the primary enforcement bottleneck.',
    metrics: [
      { label: 'Compliance Index', value: '87%' },
      { label: 'Evaluated Checks', value: '148,290' },
      { label: 'Critical Violations', value: '1.6%' },
      { label: 'Missing Geo-Tags', value: '8,900' },
    ],
    riskAnalysis:
      '142 works transitioned to "Completed" on state portals without verifiable camera latitude/longitude EXIF metadata.',
    recommendations: [
      'Block fund final settlement without cryptographic mobile app photo submission.',
      'Mandate bilingual public MPLADS asset plaques on all completed sites.',
    ],
    chartData: [
      { name: 'Sanction', value: 94 },
      { name: 'Fund Auth', value: 89 },
      { name: 'Progress', value: 81 },
      { name: 'Payment Docs', value: 84 },
      { name: 'Completion', value: 86 },
      { name: 'Asset Geo-Tag', value: 78 },
    ],
  },
];

export const dataHubUploadPipelineSteps = [
  'Data Processing',
  'Data Validation',
  'Data Cleaning',
  'Duplicate Detection',
  'AI Analysis',
  'Complete',
];
