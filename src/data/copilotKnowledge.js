// ============================================
// MPLADS INTELLIGENCE — AI Copilot Knowledge Base & Query Processing
// All answers grounded strictly in application datasets
// ============================================

export const suggestedPrompts = [
  'Which district has the highest fraud risk?',
  'Show projects delayed more than 6 months.',
  'Why was this project flagged?',
  'Compare MP performance.',
  'Generate an audit summary.',
  'Which vendors have repeated anomalies?',
  'Show critical compliance violations.',
  'Show top 10 high-risk projects.',
  'Show cost overruns above ₹1 crore.',
  'Which districts have low fund utilization?',
  'Show duplicate work candidates.',
  'Show suspicious payments this month.'
];

export const initialBotGreeting = {
  id: 'msg-init',
  sender: 'ai',
  text: `Hello, I am **MPLADS Insight AI** — the national decision intelligence copilot.\n\nI have live neural telemetry across all 28 States, 780+ Districts, 543 Lok Sabha constituencies, PFMS fiscal ledgers, and ISRO Bhuvan satellite geo-tags. Select a suggested prompt or ask any custom question!`,
  timestamp: 'Just now',
};

export const defaultResponses = {
  'Which district has the highest fraud risk?': {
    text: `Based on forensic composite analysis across 780+ districts in the active database:\n\n**Gaya District (Bihar)** and **Banda District (Uttar Pradesh)** hold the highest fraud risk indices nationally, with risk scores of **88/100** and **84/100** respectively.\n\nKey drivers include rapid fund drawdowns without concurrent geo-tag verification, 32% medical equipment billing above State Schedule of Rates (SoR), and repeated milestone payments released without site measurement book validation.`,
    stats: {
      riskScore: 88,
      riskLevel: 'CRITICAL',
      aiConfidence: '96.8%',
      financialImpact: '₹14.8 Cr',
      flaggedCount: '34 Anomalies in Gaya & Banda',
    },
    bulletTitle: 'Key Risk Drivers in High-Risk Districts:',
    bullets: [
      'Gaya (Bihar): 34 anomalies flagged, including hospital oxygen generator equipment inflation (+₹1.7 Cr) and private land encroachment.',
      'Banda (UP): 28 anomalies flagged, including drinking water pipeline rapid 18-day drawdown and missing EXIF metadata.',
      'Average physical execution lag in these districts stands at 5.6 months behind fund drawdown schedules.'
    ],
    chartType: 'bar',
    chartData: [
      { name: 'Gaya (BR)', score: 88 },
      { name: 'Banda (UP)', score: 84 },
      { name: 'Gadchiroli (MH)', score: 82 },
      { name: 'Kurnool (AP)', score: 78 },
      { name: 'Mirzapur (UP)', score: 76 },
    ],
    recommendation: 'Deploy joint CVC technical audit squads to Gaya & Banda, freeze escrow tranche #4, and cross-reference PFMS vouchers with state registries.',
    relevantProjects: [
      { name: 'Sub-District Hospital Oxygen Generator & ICU Annex', id: 'ANOM-1003', cost: '₹4.1 Cr', risk: 91, link: '/fraud-radar' },
      { name: 'Rural Drinking Water Pipeline & Booster Substation', id: 'ANOM-1001', cost: '₹3.2 Cr', risk: 92, link: '/fraud-radar' },
    ],
    quickActions: [
      { label: 'Open Fraud Radar', link: '/fraud-radar' },
      { label: 'View Geo Map', link: '/geo-map' },
      { label: 'Create Investigation Case', link: '/case-management' }
    ]
  },

  'Show projects delayed more than 6 months.': {
    text: `Querying active project database for severe execution slippage (>6 months lag):\n\nFound **46 critical projects lagging more than 6 months behind schedule**, with 14 civil projects experiencing complete contractor site abandonment. Total capital locked in delayed projects is **₹62.4 Cr**.`,
    stats: {
      riskScore: 91,
      riskLevel: 'CRITICAL',
      aiConfidence: '96.8%',
      financialImpact: '₹62.4 Cr Locked',
      flaggedCount: '46 Projects (>6 Mo Lag)',
    },
    bulletTitle: 'Systemic Causes for >6 Month Delays:',
    bullets: [
      'Average physical execution velocity is 62% below planned PERT milestones.',
      'Vendor saturation: 14 lead contractors hold >4 concurrent overdue contracts across adjacent districts.',
      'Delayed statutory clearances (State Electricity Board DISCOM & Forest Department NOCs).'
    ],
    chartType: 'pie',
    chartData: [
      { name: '>12 Months Lag', value: 14, color: '#f47272' },
      { name: '6-12 Months Lag', value: 32, color: '#f59e0b' },
      { name: '3-6 Months Lag', value: 68, color: '#22d3ee' },
    ],
    recommendation: 'Enforce contractual liquidated damages (0.5%/week), issue 14-day speed-up notices, and invoke contractor performance bank guarantees.',
    relevantProjects: [
      { name: 'Sub-District Maternity & Child Care Wing', id: 'ANOM-1031', cost: '₹3.4 Cr', risk: 91, link: '/projects' },
      { name: 'Sub-Divisional Science College Auditorium', id: 'ANOM-1034', cost: '₹2.8 Cr', risk: 89, link: '/projects' },
      { name: 'Bhopal Peripheral Bituminous Ring Road', id: 'ANOM-1032', cost: '₹4.8 Cr', risk: 78, link: '/projects' }
    ],
    quickActions: [
      { label: 'View in Early Warning Center', link: '/early-warning' },
      { label: 'Inspect Projects List', link: '/projects' },
      { label: 'Open Work Milestone Tracker', link: '/projects' }
    ]
  },

  'Why was this project flagged?': {
    text: `Forensic explanation of flagged anomaly for highlighted case **PRJ-2024-ANOM-1001 (Rural Drinking Water Pipeline & Booster Substation, Banda, UP)**:\n\nThis project was flagged with a **Composite Risk Score of 92/100 (CRITICAL)** by the Neural Anomaly Engine due to multi-vector irregularities across financial pacing, geospatial verification, and procurement benchmarks.`,
    stats: {
      riskScore: 92,
      riskLevel: 'CRITICAL',
      aiConfidence: '98.4%',
      financialImpact: '₹1.15 Cr Unverified',
      flaggedCount: '3 Trigger Flags',
    },
    bulletTitle: 'Neural Evidence & Flag Breakdown:',
    bullets: [
      'Financial Anomaly: ₹1.15 Cr disbursed in a rapid 18-day burst without corresponding engineer Measurement Book (MB) sign-off.',
      'Geospatial Failure: Site photos uploaded lack ISRO Bhuvan EXIF metadata and GPS geofence timestamps.',
      'Price Gouging: High-density polyethylene (HDPE) pipeline billing was charged at 2.4x standard GeM schedule of rates.'
    ],
    chartType: 'bar',
    chartData: [
      { name: 'Financial Pacing', score: 94 },
      { name: 'Geo Metadata', score: 90 },
      { name: 'Rate Discrepancy', score: 88 },
      { name: 'Vendor Concentration', score: 85 }
    ],
    recommendation: 'Issue immediate stop-payment order on milestone tranche #4, mandate physical lidar re-survey, and initiate formal vigilance inquiry under Case Management.',
    relevantProjects: [
      { name: 'Rural Drinking Water Pipeline & Booster Substation', id: 'ANOM-1001', cost: '₹3.2 Cr', risk: 92, link: '/fraud-radar' },
      { name: 'Sub-District Hospital Oxygen Generator & ICU Annex', id: 'ANOM-1003', cost: '₹4.1 Cr', risk: 91, link: '/fraud-radar' }
    ],
    quickActions: [
      { label: 'Open Explainable AI Panel', link: '/fraud-radar' },
      { label: 'Create Investigation Case', link: '/case-management' },
      { label: 'Verify Asset Photos', link: '/asset-verification' }
    ]
  },

  'Compare MP performance.': {
    text: `Comparative parliamentary performance analysis across active Lok Sabha and Rajya Sabha representatives:\n\n**Top Performers:**\n• **Shri Nitin Gadkari (Nagpur, MH):** 98.2% fund utilization, 100% geo-tag compliance, 0 critical anomalies.\n• **Shri Shankar Lalwani (Indore, MP):** 97.8% fund utilization, 94.5% on-time milestone delivery.\n• **Shri Ashish Dubey (Jabalpur, MP):** 94.5% fund utilization with high educational infrastructure focus.\n\n**Lagging Performers (<70% Utilization):**\n• Representatives in Gaya (BR), Banda (UP), and Sundargarh (OD) average 58% - 64% fund utilization with multi-quarter recommendation backlogs.`,
    stats: {
      riskScore: 24,
      riskLevel: 'LOW',
      aiConfidence: '99.1%',
      financialImpact: '₹38.2 Cr Reconciled',
      flaggedCount: '543 MPs Indexed',
    },
    bulletTitle: 'Key Parliamentary Metrics Evaluated:',
    bullets: [
      'Constituency Fund Utilization Rate (National Benchmark: 82.5%).',
      'Recommendation-to-Sanction turnaround time (Top: 22 days vs Lagging: 114 days).',
      'Statutory ISRO Bhuvan geo-tagging compliance percentage (National Avg: 88.4%).'
    ],
    chartType: 'bar',
    chartData: [
      { name: 'Nitin Gadkari (Nagpur)', score: 98.2 },
      { name: 'Shankar Lalwani (Indore)', score: 97.8 },
      { name: 'Ashish Dubey (Jabalpur)', score: 94.5 },
      { name: 'National Average', score: 82.5 },
      { name: 'Lagging Quartile Avg', score: 61.2 }
    ],
    recommendation: 'Share best-practice project recommendation workflow templates from Indore and Nagpur secretariats with lagging district nodal authorities.',
    relevantProjects: [
      { name: 'Indore Automated Solar RO Water Grid', id: 'MP-IND-2025-004', cost: '₹1.6 Cr', risk: 16, link: '/projects' },
      { name: 'Nagpur Rural Bituminous Connector Road', id: 'PRJ-MH-2025-002', cost: '₹2.4 Cr', risk: 22, link: '/projects' }
    ],
    quickActions: [
      { label: 'Open MP Intelligence', link: '/mp-intelligence' },
      { label: 'View Public Portal', link: '/public-transparency' },
      { label: 'Check Fund Flows', link: '/fund-intelligence' }
    ]
  },

  'Generate an audit summary.': {
    text: `Generating **National MPLADS Audit Intelligence Executive Summary**:\n\n• **Total Portfolio Monitored:** ₹4,850.0 Cr across 28 States and 8 Union Territories.\n• **Overall Fund Utilization:** 82.5% (PFMS Reconciled).\n• **Critical Anomaly Count:** 62 High/Critical Risk Projects (Total Fiscal Exposure: ₹48.6 Cr).\n• **Duplicate Claims Flagged:** 14 Spatial GIS overlaps with State PWD/Jal Jeevan Mission.\n• **Vendor Cartel Clusters:** 5 contractor syndicates flagged for tender rotation and smurfing.`,
    stats: {
      riskScore: 78,
      riskLevel: 'MODERATE',
      aiConfidence: '97.5%',
      financialImpact: '₹48.6 Cr at Risk',
      flaggedCount: '62 High-Risk Records',
    },
    bulletTitle: 'Key Vigilance & Audit Directives:',
    bullets: [
      'Stop-payment orders issued on 8 projects with confirmed site abandonment.',
      'Mandatory double-signatory verification enforced on sub-₹10 Lakh split vouchers.',
      'ISRO Bhuvan satellite geo-tagging required before releasing milestone tranche #3 across all civil works.'
    ],
    chartType: 'bar',
    chartData: [
      { name: 'Fund Utilization (%)', score: 82.5 },
      { name: 'Geo-Tag Compliance (%)', score: 88.4 },
      { name: 'Audit Clearance (%)', score: 79.1 },
      { name: 'Escalation Resolution (%)', score: 71.3 }
    ],
    recommendation: 'Submit formal audit findings report to Parliamentary Standing Committee and Ministry of Statistics and Programme Implementation (MoSPI).',
    relevantProjects: [
      { name: 'Bhopal Agricultural Feeder Canal Check Dam', id: 'FRD-1005', cost: '₹1.8 Cr', risk: 94, link: '/fraud-radar' },
      { name: 'Gaya Sub-District ICU Annex', id: 'ANOM-1003', cost: '₹4.1 Cr', risk: 91, link: '/fraud-radar' }
    ],
    quickActions: [
      { label: 'View Audit Trail Logs', link: '/audit-trail' },
      { label: 'Open Compliance Center', link: '/compliance-center' },
      { label: 'Export Official Report', link: '/reports' }
    ]
  },

  'Which vendors have repeated anomalies?': {
    text: `Vendor Intelligence analysis identifies **3 high-risk contracting entities with repeated compliance breaches and cost anomalies**:\n\n1. **Apex Infrastructure Pvt Ltd (VEN-001):** 4 delayed projects, average cost overrun of 18.5%, AI Risk Score of 88/100, flagged for smurfing payment bursts.\n2. **Purvanchal Construction Consortium (VEN-002):** 5 delayed projects, 84/100 risk score, linked to tender-splitting in Gorakhpur culvert works.\n3. **Magadh Medical Supplies LLP (VEN-004):** 2 critical healthcare pricing anomalies, 82/100 risk score, equipment billed at 2.4x GeM rates.`,
    stats: {
      riskScore: 88,
      riskLevel: 'CRITICAL',
      aiConfidence: '96.2%',
      financialImpact: '₹34.2 Cr Contract Value',
      flaggedCount: '3 Cartel Entities',
    },
    bulletTitle: 'Identified Vendor Risk Patterns:',
    bullets: [
      'Tender rotation: Sharing registered IP addresses and directors across competing bidding entities.',
      'Consecutive cost escalation addenda submitted within 90 days of work order sanction.',
      'Failure to upload GPS-verified milestone completion certificates on time.'
    ],
    chartType: 'bar',
    chartData: [
      { name: 'Apex Infra (VEN-001)', score: 88 },
      { name: 'Purvanchal (VEN-002)', score: 84 },
      { name: 'Magadh Med (VEN-004)', score: 82 },
      { name: 'Benchmark Safe Vendor', score: 18 }
    ],
    recommendation: 'Place flagged vendor entities on Central Watchlist, restrict participation in new tenders, and mandate forensic accounting audits.',
    relevantProjects: [
      { name: 'Nagpur Inter-Panchayat Highway Work', id: 'FRD-1009', cost: '₹3.8 Cr', risk: 93, link: '/vendor-intelligence' },
      { name: 'Gorakhpur Culvert Network', id: 'FRD-1010', cost: '₹4.2 Cr', risk: 88, link: '/vendor-intelligence' }
    ],
    quickActions: [
      { label: 'Open Vendor Intelligence', link: '/vendor-intelligence' },
      { label: 'View Fraud Network Graph', link: '/fraud-network' },
      { label: 'Review Escalation Cases', link: '/case-management' }
    ]
  },

  'Show critical compliance violations.': {
    text: `Compliance Center surveillance engine flagged **10 critical statutory violations** across active works:\n\n• **14 works missing ISRO Bhuvan geo-tag EXIF metadata** in Banda & Mirzapur.\n• **4 works built on un-transferred private commercial land parcels** in Gaya.\n• **6 hospital X-Ray/ICU installations operating without AERB radiation safety certificates**.\n\nAll critical violations have been escalated to District Magistrates for immediate enforcement.`,
    stats: {
      riskScore: 90,
      riskLevel: 'CRITICAL',
      aiConfidence: '97.1%',
      financialImpact: '₹16.8 Cr Affected',
      flaggedCount: '10 Critical Violations',
    },
    bulletTitle: 'Statutory Breakdown by Rule:',
    bullets: [
      'MPLADS Rule 3.4: Mandatory Geo-Tagging before milestone tranche disbursal (14 breaches).',
      'MPLADS Rule 2.1: Prohibition of expenditure on private or non-notified commercial land (4 breaches).',
      'Statutory Safety Clearance: Atomic Energy Regulatory Board (AERB) & Fire NOC omissions (6 breaches).'
    ],
    chartType: 'bar',
    chartData: [
      { name: 'Missing Geo EXIF', score: 14 },
      { name: 'Private Land Breach', score: 4 },
      { name: 'Missing Safety NOC', score: 6 },
      { name: 'Tender Smurfing', score: 8 }
    ],
    recommendation: 'Mandate drone LiDAR re-surveys, freeze disbursals on non-compliant records, and issue show-cause notices within 48 hours.',
    relevantProjects: [
      { name: 'Banda Road Works Geo-Tag Breach', id: 'FRD-1015', cost: '₹2.1 Cr', risk: 87, link: '/compliance-center' },
      { name: 'Gaya Private Parcel Encroachment', id: 'FRD-1016', cost: '₹1.4 Cr', risk: 90, link: '/compliance-center' }
    ],
    quickActions: [
      { label: 'Open Compliance Center', link: '/compliance-center' },
      { label: 'Check Early Warnings', link: '/early-warning' },
      { label: 'View Asset Verification', link: '/asset-verification' }
    ]
  },

  'Show top 10 high-risk projects.': {
    text: `Forensic AI surveillance identifies the **Top 10 High-Risk Projects** across the nation requiring priority intervention:`,
    stats: {
      riskScore: 94,
      riskLevel: 'CRITICAL',
      aiConfidence: '98.5%',
      financialImpact: '₹29.4 Cr Aggregate',
      flaggedCount: 'Top 10 Ranked Works',
    },
    bulletTitle: 'Top 10 Ranked Risk Entities:',
    bullets: [
      '1. Bhopal Feeder Canal Check Dam (FRD-1005) — Risk: 94/100 (Rapid ₹1.8 Cr disbursal anomaly)',
      '2. Nagpur Road Cartel Package (FRD-1009) — Risk: 93/100 (Vendor collusion & 38% price escalation)',
      '3. Banda Drinking Water Pipeline (ANOM-1001) — Risk: 92/100 (HDPE pricing 2.4x GeM rate)',
      '4. Gaya Sub-District ICU Annex (ANOM-1003) — Risk: 91/100 (Vendor price gouging +₹1.7 Cr)',
      '5. Gaya Private Parcel Encroachment (FRD-1016) — Risk: 90/100 (Unlawful land usage)',
      '6. Nagpur Community Center Duplicate (FRD-1007) — Risk: 89/100 (PWD scheme overlap)',
      '7. Gorakhpur Culvert Network (FRD-1010) — Risk: 88/100 (Tender splitting & smurfing)',
      '8. Banda Hospital Annex Abandonment (FC-PRED-001) — Risk: 88/100 (210 days stalled post 65% drawdown)',
      '9. Banda Road Works Geo-Tag Omission (FRD-1015) — Risk: 87/100 (Missing Bhuvan EXIF)',
      '10. Jabalpur Borewell Network (FRD-1008) — Risk: 85/100 (Duplicate of Jal Jeevan Mission coordinates)'
    ],
    chartType: 'bar',
    chartData: [
      { name: 'Bhopal Canal (94)', score: 94 },
      { name: 'Nagpur Road (93)', score: 93 },
      { name: 'Banda Water (92)', score: 92 },
      { name: 'Gaya ICU (91)', score: 91 },
      { name: 'Gaya Land (90)', score: 90 },
      { name: 'Nagpur IT (89)', score: 89 },
      { name: 'Gorakhpur (88)', score: 88 },
      { name: 'Banda Hosp (88)', score: 88 },
      { name: 'Banda Road (87)', score: 87 },
      { name: 'Jabalpur JJM (85)', score: 85 }
    ],
    recommendation: 'Freeze linked escrow disbursements immediately, assign senior nodal officers in Case Management, and order independent third-party physical audits.',
    relevantProjects: [
      { name: 'Bhopal Agricultural Feeder Canal Check Dam', id: 'FRD-1005', cost: '₹1.8 Cr', risk: 94, link: '/fraud-radar' },
      { name: 'Nagpur Inter-Panchayat Highway Work', id: 'FRD-1009', cost: '₹3.8 Cr', risk: 93, link: '/fraud-radar' },
      { name: 'Rural Drinking Water Pipeline & Booster Substation', id: 'ANOM-1001', cost: '₹3.2 Cr', risk: 92, link: '/fraud-radar' }
    ],
    quickActions: [
      { label: 'View Fraud Radar', link: '/fraud-radar' },
      { label: 'Open Case Management', link: '/case-management' },
      { label: 'Inspect Early Warnings', link: '/early-warning' }
    ]
  },

  'Show cost overruns above ₹1 crore.': {
    text: `Filtered query highlights **18 high-budget projects demonstrating cost overruns exceeding ₹1.0 Crore**, generating an aggregate fiscal escalation of **₹38.5 Cr** above original sanctions.`,
    stats: {
      riskScore: 89,
      riskLevel: 'HIGH',
      aiConfidence: '95.6%',
      financialImpact: '₹38.5 Cr Escalation',
      flaggedCount: '18 Major Overruns',
    },
    bulletTitle: 'Inflationary Cost Drivers:',
    bullets: [
      'Post-bid tender addenda unilaterally raising raw material item rates.',
      'Unbudgeted scope expansion added without District Collector approval.',
      'Soil consolidation piling billing 180% above original DPR estimates.'
    ],
    chartType: 'bar',
    chartData: [
      { name: 'Gaya ICU Annex', score: 1.7 },
      { name: 'Banda Water Pipeline', score: 1.4 },
      { name: 'Bhopal Ring Road', score: 2.16 },
      { name: 'Jaipur Highway Overpass', score: 1.8 },
    ],
    recommendation: 'Audit Measurement Books (MB) via third-party civil engineers before releasing final tranches.',
    relevantProjects: [
      { name: 'Sub-District Hospital Oxygen Generator & ICU Annex', id: 'FRD-1003', cost: '₹4.1 Cr (+₹1.7 Cr)', risk: 91, link: '/fraud-radar' },
      { name: 'Bhopal Peripheral Bituminous Ring Road', id: 'ANOM-1032', cost: '₹4.8 Cr (+₹2.16 Cr)', risk: 78, link: '/projects' },
    ],
    quickActions: [
      { label: 'View Fund Intelligence', link: '/fund-intelligence' },
      { label: 'Inspect Projects', link: '/projects' }
    ]
  },

  'Which districts have low fund utilization?': {
    text: `Treasury telemetry flags **24 districts with fund utilization rates sitting below 65%**, with **Banda (UP)**, **Sundargarh (OD)**, and **Gaya (BR)** showing the longest escrow dormancy.`,
    stats: {
      riskScore: 82,
      riskLevel: 'HIGH',
      aiConfidence: '98.1%',
      financialImpact: '₹54.2 Cr Dormant',
      flaggedCount: '24 Low-Util Districts',
    },
    bulletTitle: 'Dormancy Root Causes:',
    bullets: [
      'Repeated tender cancellations due to single-bidder qualification rules.',
      'Inter-departmental land NOC disputes stymieing groundbreaking.',
      'Administrative delays in issuing Technical Sanctions (TS).'
    ],
    chartType: 'bar',
    chartData: [
      { name: 'Banda (UP)', score: 60.0 },
      { name: 'Sundargarh (OD)', score: 58.0 },
      { name: 'Gaya (BR)', score: 62.4 },
      { name: 'Ranchi (JH)', score: 64.1 },
      { name: 'National Avg', score: 82.5 },
    ],
    recommendation: 'Issue executive directives to Nodal Officers; reallocate dormant capital after 60 days.',
    relevantProjects: [
      { name: 'Tribal Sub-Plan Area Community Center', id: 'ANOM-1041', cost: '₹2.2 Cr', risk: 82, link: '/projects' },
      { name: 'Aspirational Block High School Smart Classrooms', id: 'ANOM-1042', cost: '₹1.5 Cr', risk: 86, link: '/projects' },
    ],
    quickActions: [
      { label: 'View States Performance', link: '/states' },
      { label: 'Check Fund Intelligence', link: '/fund-intelligence' }
    ]
  },

  'Show duplicate work candidates.': {
    text: `The **AI Work Similarity Engine** flagged **14 confirmed spatial GIS overlaps** where MPLADS sanctions duplicated existing State PWD or Jal Jeevan Mission works.`,
    stats: {
      riskScore: 89,
      riskLevel: 'CRITICAL',
      aiConfidence: '95.2%',
      financialImpact: '₹11.8 Cr',
      flaggedCount: '14 Twin Claims',
    },
    bulletTitle: 'Duplicate Detection Evidence:',
    bullets: [
      'Spatial coordinate intersection: 98.4% overlap with state PWD scheme #2023/8812.',
      'Borewell coordinates coincide within 12 meters of Jal Jeevan Mission points.',
      'Existing assets painted over and presented as new MPLADS constructions.'
    ],
    chartType: 'bar',
    chartData: [
      { name: 'GIS Spatial Overlap', score: 98 },
      { name: 'BoQ Invoicing Match', score: 92 },
      { name: 'Vendor Match', score: 89 },
      { name: 'Photo Exif Re-use', score: 95 },
    ],
    recommendation: 'Freeze contractor escrow accounts and issue dual-claim recovery orders.',
    relevantProjects: [
      { name: 'Nagpur Community IT Center vs PWD Scheme', id: 'FRD-1007', cost: '₹1.48 Cr', risk: 89, link: '/fraud-radar' },
      { name: 'Jabalpur Borewell Network vs Jal Jeevan Mission', id: 'FRD-1008', cost: '₹65.0 L', risk: 85, link: '/fraud-radar' },
    ],
    quickActions: [
      { label: 'View in Geo Map', link: '/geo-map' },
      { label: 'Create Investigation Case', link: '/case-management' }
    ]
  },

  'Show suspicious payments this month.': {
    text: `Automated Payment Radar flagged **34 suspicious transactions this month**, including sub-₹10 Lakh voucher splitting (smurfing) and midnight disbursals.`,
    stats: {
      riskScore: 93,
      riskLevel: 'CRITICAL',
      aiConfidence: '97.8%',
      financialImpact: '₹14.2 Cr Scanned',
      flaggedCount: '34 Suspicious Txns',
    },
    bulletTitle: 'Payment Radar Findings:',
    bullets: [
      '5 identical transactions of ₹9,95,000 cleared in 14 minutes to bypass e-tendering threshold.',
      '₹1.8 Cr disbursed in a single 48-hour window without stage inspection sign-off.',
      'Out-of-office midnight releases (23:55) without treasury dual-handshake.'
    ],
    chartType: 'bar',
    chartData: [
      { name: 'Smurfing Splitting', score: 16 },
      { name: 'Rapid 48h Burst', score: 11 },
      { name: 'Midnight Clearing', score: 7 },
    ],
    recommendation: 'Freeze linked PFMS accounts and mandate dual-signatory verification for all vouchers above ₹5 Lakhs.',
    relevantProjects: [
      { name: 'Bhopal Feeder Canal Check Dam', id: 'FRD-1005', cost: '₹1.8 Cr', risk: 94, link: '/fraud-radar' },
      { name: 'Gaya Smart Solar Streetlight Network', id: 'FRD-1006', cost: '₹1.59 Cr', risk: 91, link: '/fraud-radar' },
    ],
    quickActions: [
      { label: 'Open Fund Intelligence', link: '/fund-intelligence' },
      { label: 'Review Fraud Radar', link: '/fraud-radar' }
    ]
  }
};
