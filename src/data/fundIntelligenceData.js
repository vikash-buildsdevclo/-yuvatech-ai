// ==========================================================
// MPLADS INTELLIGENCE — Fund Flow Intelligence & Advanced Trend Datasets
// Complete Fund Lifecycle, AI Anomaly Engines & Multi-Vector Trends
// ==========================================================

export const FUND_LIFECYCLE_STAGES = [
  { id: 'SANCTION', label: '1. SANCTION', sub: 'Parliament / MoSPI Approval' },
  { id: 'FUND_RELEASE', label: '2. FUND RELEASE', sub: 'Central PFMS to District Escrow' },
  { id: 'IMPLEMENTING_AGENCY', label: '3. IMPLEMENTING AGENCY', sub: 'District Collectorate / MPRRDA' },
  { id: 'PAYMENT', label: '4. PAYMENT', sub: 'Milestone Vendor Disbursement' },
  { id: 'PROJECT', label: '5. PROJECT', sub: 'Ground Physical Execution' },
  { id: 'ASSET', label: '6. ASSET', sub: 'Geotagged Public Delivery' }
];

export const fundMetricsOverview = {
  sanctionedAmountCr: 3920.0,
  releasedAmountCr: 3450.0,
  utilizedAmountCr: 2980.5,
  remainingAmountCr: 469.5,
  fundUtilizationPct: 86.4,
  suspiciousTransactionsCr: 42.8,
  suspiciousTransactionsCount: 14,
  activeEscrowAccounts: 543,
  matchedVoucherRate: 98.2
};

// AI Fund Anomaly Incidents & Detections
export const aiFundAnomalies = [
  {
    id: 'FUND-ANOM-2026-01',
    type: 'YEAR_END_FUND_RUSH',
    title: 'Year-End March Expenditure Rush Detected in 4 Districts',
    riskLevel: 'HIGH',
    amountInvolvedCr: 18.4,
    detectedDate: '02-Mar-2026',
    state: 'Madhya Pradesh',
    districts: ['Bhopal', 'Sagar', 'Rewa', 'Patna'],
    headline: '62% of annual constituency fund utilized within the last 30 days of the fiscal year.',
    timeline: [
      { date: 'Q1 (Apr-Jun)', spentPct: 8, amountCr: 2.4, desc: 'Normal initial administrative sanctions' },
      { date: 'Q2 (Jul-Sep)', spentPct: 12, amountCr: 3.6, desc: 'Tender finalizations and initial advances' },
      { date: 'Q3 (Oct-Dec)', spentPct: 18, amountCr: 5.4, desc: 'Mid-year civil progress bills' },
      { date: 'Q4 Early (Jan-Feb)', spentPct: 14, amountCr: 4.2, desc: 'Pre-rush billing submissions' },
      { date: 'Last 30 Days (March)', spentPct: 62, amountCr: 18.4, desc: 'Mass invoice clearance without milestone verification' }
    ],
    transactionPattern: 'Multiple high-value payments cleared within 48 hours without corresponding Measurement Book (MB) physical inspection entries.',
    aiExplanation: 'Statistical anomaly: Expenditure rate accelerated by 480% compared to previous 9 months. AI risk engine flagged 12 transactions totaling ₹18.4 Cr rushed to avoid lapse of annual allocation.',
    recommendedAction: 'Place immediate freeze on unverified Q4 tranche releases; mandate third-party physical asset verification prior to ledger sign-off.'
  },

  {
    id: 'FUND-ANOM-2026-02',
    type: 'SUDDEN_EXPENDITURE_SPIKE',
    title: 'Sudden Expenditure Spike in Drainage Works Cluster',
    riskLevel: 'CRITICAL',
    amountInvolvedCr: 6.2,
    detectedDate: '26-Feb-2026',
    state: 'Bihar',
    districts: ['Patna', 'Darbhanga'],
    headline: '₹6.2 Cr disbursed in 72 hours across 3 adjacent civil packages under identical contractor umbrella.',
    transactionPattern: 'Tranche payments released on consecutive days without intermediate stage inspection certificates.',
    aiExplanation: 'Inward billing frequency exceeded normal standard deviation by 4.2σ. Rapid consecutive drawdowns from District Nodal Escrow.',
    recommendedAction: 'Issue statutory audit inquiry to Executive Engineer and withhold contractor retention guarantee.'
  },

  {
    id: 'FUND-ANOM-2026-03',
    type: 'PAYMENT_BEFORE_PROGRESS',
    title: 'Payment Ahead of Ground Physical Progress (Advance Mismatch)',
    riskLevel: 'HIGH',
    amountInvolvedCr: 3.45,
    detectedDate: '20-Feb-2026',
    state: 'Madhya Pradesh',
    districts: ['Bhopal'],
    headline: '82% of total contract capital paid while physical site execution remains at 40%.',
    transactionPattern: 'Contractor invoiced 3 consecutive milestones simultaneously without field officer geotag photo validation.',
    aiExplanation: 'Work Milestone Tracker detected 42% fiscal-to-physical progress gap. Payment curve significantly outpaces construction velocity.',
    recommendedAction: 'Audit Measurement Book MB-448 and order site inspection by Sub-Divisional Officer.'
  },

  {
    id: 'FUND-ANOM-2026-04',
    type: 'UNUSED_FUNDS_ACCUMULATION',
    title: 'Prolonged Unused Capital in District Collectorate Escrow',
    riskLevel: 'MEDIUM',
    amountInvolvedCr: 8.8,
    detectedDate: '15-Feb-2026',
    state: 'Uttar Pradesh',
    districts: ['Mirzapur'],
    headline: '₹8.8 Cr lying idle in district escrow for over 14 months without tender publication.',
    transactionPattern: 'Central allocation received in Nov 2024; zero work orders issued to date.',
    aiExplanation: 'Constituency development capital under-utilized due to administrative delay in administrative approval.',
    recommendedAction: 'Send automated advisory to District Magistrate for expedited tender sanction or reallocation.'
  }
];

// ==========================================================
// ADVANCED TREND ANALYSIS DATASETS
// ==========================================================

// 1. Financial Trends
export const financialTrends = {
  monthlyExpenditure: [
    { month: 'Apr 25', allocated: 280, spent: 140, projected: 150 },
    { month: 'May 25', allocated: 290, spent: 165, projected: 180 },
    { month: 'Jun 25', allocated: 310, spent: 195, projected: 210 },
    { month: 'Jul 25', allocated: 320, spent: 220, projected: 230 },
    { month: 'Aug 25', allocated: 340, spent: 240, projected: 250 },
    { month: 'Sep 25', allocated: 360, spent: 280, projected: 275 },
    { month: 'Oct 25', allocated: 380, spent: 310, projected: 300 },
    { month: 'Nov 25', allocated: 390, spent: 340, projected: 330 },
    { month: 'Dec 25', allocated: 410, spent: 380, projected: 360 },
    { month: 'Jan 26', allocated: 430, spent: 410, projected: 390 },
    { month: 'Feb 26', allocated: 450, spent: 440, projected: 420 },
    { month: 'Mar 26', allocated: 480, spent: 580, projected: 460 } // Rush spike
  ],
  quarterlyUtilization: [
    { quarter: 'Q1 (Apr-Jun)', utilization: 62.4, target: 70.0, fundsDisbursedCr: 500.0 },
    { quarter: 'Q2 (Jul-Sep)', utilization: 74.8, target: 75.0, fundsDisbursedCr: 740.0 },
    { quarter: 'Q3 (Oct-Dec)', utilization: 82.1, target: 80.0, fundsDisbursedCr: 1030.0 },
    { quarter: 'Q4 (Jan-Mar)', utilization: 94.6, target: 90.0, fundsDisbursedCr: 1430.5 }
  ],
  yearlyComparison: [
    { year: 'FY 2022-23', allocated: 3200, spent: 2680, utilization: 83.7, worksDone: 28400 },
    { year: 'FY 2023-24', allocated: 3500, spent: 3010, utilization: 86.0, worksDone: 32100 },
    { year: 'FY 2024-25', allocated: 3750, spent: 3290, utilization: 87.7, worksDone: 35400 },
    { year: 'FY 2025-26', allocated: 3920, spent: 3450, utilization: 88.0, worksDone: 38900 }
  ]
};

// 2. Project Trends
export const projectTrends = {
  completionRateTrend: [
    { month: 'Oct 25', completionRate: 74.2, onTimePct: 82, delayedPct: 18 },
    { month: 'Nov 25', completionRate: 76.5, onTimePct: 84, delayedPct: 16 },
    { month: 'Dec 25', completionRate: 79.1, onTimePct: 85, delayedPct: 15 },
    { month: 'Jan 26', completionRate: 82.4, onTimePct: 87, delayedPct: 13 },
    { month: 'Feb 26', completionRate: 85.8, onTimePct: 89, delayedPct: 11 },
    { month: 'Mar 26', completionRate: 88.2, onTimePct: 91, delayedPct: 9 }
  ],
  costOverrunTrend: [
    { category: 'Roads & Highways', avgOverrunPct: 14.8, count: 42 },
    { category: 'Water Supply Schemes', avgOverrunPct: 12.2, count: 28 },
    { category: 'Sanitation & Drainage', avgOverrunPct: 18.5, count: 35 },
    { category: 'Education Infrastructure', avgOverrunPct: 3.2, count: 18 },
    { category: 'Healthcare Wings', avgOverrunPct: 4.1, count: 12 },
    { category: 'Community Halls', avgOverrunPct: 5.6, count: 14 }
  ]
};

// 3. Risk & Compliance Trends
export const riskTrends = {
  fraudAndCompliance: [
    { month: 'Oct 25', fraudAnomalies: 24, complianceScore: 91.2, criticalAlerts: 18 },
    { month: 'Nov 25', fraudAnomalies: 19, complianceScore: 93.4, criticalAlerts: 14 },
    { month: 'Dec 25', fraudAnomalies: 28, complianceScore: 89.8, criticalAlerts: 22 },
    { month: 'Jan 26', fraudAnomalies: 14, complianceScore: 95.1, criticalAlerts: 10 },
    { month: 'Feb 26', fraudAnomalies: 9,  complianceScore: 97.2, criticalAlerts: 6 },
    { month: 'Mar 26', fraudAnomalies: 6,  complianceScore: 98.4, criticalAlerts: 4 }
  ]
};

// 4. Geographic Trends
export const geographicTrends = {
  highRiskStates: [
    { state: 'Bihar', riskScore: 78, expenditureCr: 1510.6, fraudIncidents: 18, delayRate: 24 },
    { state: 'Jharkhand', riskScore: 72, expenditureCr: 680.4, fraudIncidents: 12, delayRate: 21 },
    { state: 'Uttar Pradesh', riskScore: 68, expenditureCr: 2890.0, fraudIncidents: 22, delayRate: 18 },
    { state: 'Madhya Pradesh', riskScore: 64, expenditureCr: 1280.5, fraudIncidents: 14, delayRate: 14 },
    { state: 'Odisha', riskScore: 61, expenditureCr: 840.2, fraudIncidents: 9, delayRate: 12 }
  ],
  highRiskDistricts: [
    { district: 'Patna', state: 'Bihar', riskScore: 88, anomalies: 6, pendingWorks: 48 },
    { district: 'Bhopal', state: 'Madhya Pradesh', riskScore: 84, anomalies: 4, pendingWorks: 32 },
    { district: 'Darbhanga', state: 'Bihar', riskScore: 82, anomalies: 5, pendingWorks: 29 },
    { district: 'Varanasi', state: 'Uttar Pradesh', riskScore: 79, anomalies: 3, pendingWorks: 24 },
    { district: 'Ranchi', state: 'Jharkhand', riskScore: 76, anomalies: 4, pendingWorks: 22 }
  ]
};
