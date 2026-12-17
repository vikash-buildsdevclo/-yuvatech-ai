// ==========================================================
// MPLADS INTELLIGENCE — Vendor & Implementing Agency Dataset
// Comprehensive Profiles, AI Risk Analytics & Performance Records
// ==========================================================

export const vendorCategories = [
  'All Types',
  'Civil & Road Works',
  'Drinking Water & Sanitation',
  'Education & IT Infrastructure',
  'Healthcare & Medical Systems',
  'Rural Electrification',
  'State Implementing Agency'
];

export const sampleVendorsData = [
  {
    id: 'VND-001',
    name: 'Apex Infra Engineering Ltd',
    type: 'Civil & Road Works Contractor',
    category: 'Civil & Road Works',
    state: 'Madhya Pradesh',
    primaryDistrict: 'Bhopal',
    geographicReach: ['Bhopal', 'Indore', 'Raisen', 'Sehore'],
    totalProjects: 18,
    completedProjects: 9,
    inProgressProjects: 5,
    delayedProjects: 4,
    highRiskProjects: 3,
    totalSanctionedCr: 38.5,
    totalBilledCr: 31.2,
    avgCostOverrun: 18.4, // %
    paymentAnomalies: 4,
    avgDelayDays: 74,
    complianceScore: 62.0,
    aiRiskScore: 84, // 0-100
    riskLevel: 'CRITICAL',
    repeatedUsageIndex: 'HIGH (Awarded 42% of district road tenders)',
    costPattern: 'Consistently submits lowest bid (-15%), followed by post-sanction price variation escalation (+22%).',
    delayPattern: 'Average 74 days delay across monsoon and post-monsoon quarters.',
    paymentPattern: 'Requests 80%+ payment at 45% physical progress milestone.',
    repeatedAnomalies: [
      'Duplicate voucher invoicing detected (#INV-8834 / #INV-8839)',
      'Bitumen core quality lab test mismatch in Sihora package',
      'Missing geotagged milestone photos for Stage 3'
    ],
    aiRiskReasons: [
      'Disproportionate tender win rate (42%) in Bhopal collectorate indicating potential bidding ring collusion.',
      'High cost overrun average (18.4%) against standard 5% state benchmark.',
      '4 distinct payment anomalies flagged by Treasury Reconciliation Engine.'
    ],
    associatedProjects: [
      { id: 'MP-BPL-2025-004', name: 'Bhopal Outer Ring Feeder Road & Storm Channel', costCr: 4.8, status: 'Delayed', risk: 88 },
      { id: 'MP-BPL-2025-007', name: 'Kolar Road Bituminous Upgradation', costCr: 3.2, status: 'In Progress', risk: 78 },
      { id: 'MP-JBP-2025-003', name: 'Sihora All-Weather Road Package', costCr: 3.45, status: 'In Progress', risk: 82 }
    ]
  },

  {
    id: 'VND-002',
    name: 'Edutech Infraworks India Ltd',
    type: 'Education & IT Infrastructure Vendor',
    category: 'Education & IT Infrastructure',
    state: 'Madhya Pradesh',
    primaryDistrict: 'Jabalpur',
    geographicReach: ['Jabalpur', 'Mandla', 'Katni', 'Dindori'],
    totalProjects: 14,
    completedProjects: 11,
    inProgressProjects: 3,
    delayedProjects: 0,
    highRiskProjects: 0,
    totalSanctionedCr: 19.8,
    totalBilledCr: 16.5,
    avgCostOverrun: 1.8,
    paymentAnomalies: 0,
    avgDelayDays: 0,
    complianceScore: 98.2,
    aiRiskScore: 16,
    riskLevel: 'LOW',
    repeatedUsageIndex: 'MODERATE (Specialized Stem Lab Vendor)',
    costPattern: 'Zero unapproved cost variations; strictly conforms to GeM rate contracts.',
    delayPattern: 'On schedule or ahead of schedule by avg 8 days.',
    paymentPattern: 'Milestone billing synchronized 1:1 with school principal inspection sign-off.',
    repeatedAnomalies: [],
    aiRiskReasons: [
      'High compliance score (98.2%) with verified hardware serial hashes on PFMS portal.',
      'Zero payment discrepancies across 14 sanctioned school laboratories.'
    ],
    associatedProjects: [
      { id: 'MP-JBP-2025-001', name: 'Smart Science & AI Innovation Labs in 8 Schools', costCr: 1.85, status: 'In Progress', risk: 24 },
      { id: 'MP-JBP-2025-006', name: 'Robotics Center of Excellence, Patan', costCr: 1.20, status: 'Completed', risk: 14 }
    ]
  },

  {
    id: 'VND-003',
    name: 'MP Rural Road Development Authority (MPRRDA)',
    type: 'State Implementing Agency (Public Works)',
    category: 'State Implementing Agency',
    state: 'Madhya Pradesh',
    primaryDistrict: 'State-wide (52 Districts)',
    geographicReach: ['Bhopal', 'Jabalpur', 'Gwalior', 'Indore', 'Sagar', 'Rewa'],
    totalProjects: 64,
    completedProjects: 42,
    inProgressProjects: 16,
    delayedProjects: 6,
    highRiskProjects: 2,
    totalSanctionedCr: 142.0,
    totalBilledCr: 118.4,
    avgCostOverrun: 6.2,
    paymentAnomalies: 2,
    avgDelayDays: 24,
    complianceScore: 89.5,
    aiRiskScore: 38,
    riskLevel: 'MEDIUM',
    repeatedUsageIndex: 'PRINCIPAL STATE NODAL EXECUTOR',
    costPattern: 'SOP schedule of rates applied. Minor escalation due to raw material index revisions.',
    delayPattern: 'Delays primarily linked to monsoon land clearance and forest utility shifting.',
    paymentPattern: 'Standard milestone releases via Treasury single nodal account (SNA).',
    repeatedAnomalies: [
      'Delayed submission of Utilization Certificates for 2 quarters in Sagar division'
    ],
    aiRiskReasons: [
      'High volume of concurrent works across multiple districts creating inspection bottlenecks.',
      'Moderate delay pattern (24 days avg) in hilly rural road alignments.'
    ],
    associatedProjects: [
      { id: 'MP-JBP-2025-003', name: 'Rural Connectivity Highway Sihora', costCr: 3.45, status: 'In Progress', risk: 36 },
      { id: 'MP-BPL-2025-008', name: 'Phanda Block Culvert & Feeder Road', costCr: 2.10, status: 'Completed', risk: 28 }
    ]
  },

  {
    id: 'VND-004',
    name: 'National Jal & Sanitation Projects Ltd',
    type: 'Water & Sanitation Contractor',
    category: 'Drinking Water & Sanitation',
    state: 'Bihar',
    primaryDistrict: 'Patna',
    geographicReach: ['Patna', 'Gaya', 'Darbhanga', 'Muzaffarpur'],
    totalProjects: 22,
    completedProjects: 8,
    inProgressProjects: 6,
    delayedProjects: 8,
    highRiskProjects: 5,
    totalSanctionedCr: 46.0,
    totalBilledCr: 38.8,
    avgCostOverrun: 26.5,
    paymentAnomalies: 6,
    avgDelayDays: 112,
    complianceScore: 48.0,
    aiRiskScore: 91,
    riskLevel: 'CRITICAL',
    repeatedUsageIndex: 'HIGH RISK (Repeated Sole-Bidder Sanctions)',
    costPattern: 'Frequent supplementary estimate submissions claiming unforeseen subterranean hard rock.',
    delayPattern: 'Persistent delays exceeding 100 days across pipeline grid excavation.',
    paymentPattern: 'Claims 90% advance prior to hydrostatic pressure test verification.',
    repeatedAnomalies: [
      'Recycled geotag photo submissions from adjacent municipal wards',
      'Exceeds sanctioned depth billing without geotechnical soil strata logs',
      'Multiple citizen complaints of non-functional borewells'
    ],
    aiRiskReasons: [
      'Severe cost overrun (26.5%) and delay average (112 days).',
      'AI Vision model flagged duplicate pump station imagery across 2 distinct project IDs.',
      'Recommended for immediate CAG special audit and tender debarment.'
    ],
    associatedProjects: [
      { id: 'BR-PAT-2025-003', name: 'Patna Urban Storm Water Channel', costCr: 2.80, status: 'Delayed', risk: 92 },
      { id: 'BR-DAR-2025-001', name: 'Darbhanga Rural Piped Water Grid', costCr: 3.60, status: 'Delayed', risk: 89 }
    ]
  },

  {
    id: 'VND-005',
    name: 'Medispan Hospitals Infrastructure Pvt Ltd',
    type: 'Healthcare & Medical Systems Vendor',
    category: 'Healthcare & Medical Systems',
    state: 'Madhya Pradesh',
    primaryDistrict: 'Jabalpur',
    geographicReach: ['Jabalpur', 'Bhopal', 'Indore'],
    totalProjects: 8,
    completedProjects: 6,
    inProgressProjects: 2,
    delayedProjects: 0,
    highRiskProjects: 0,
    totalSanctionedCr: 24.5,
    totalBilledCr: 21.8,
    avgCostOverrun: 2.4,
    paymentAnomalies: 0,
    avgDelayDays: 4,
    complianceScore: 96.0,
    aiRiskScore: 22,
    riskLevel: 'LOW',
    repeatedUsageIndex: 'SPECIALIZED (NABH Certified Medical Engineering)',
    costPattern: 'Transparent turnkey equipment and civil pricing aligned with AIIMS rate schedules.',
    delayPattern: 'Delivered 88% of critical care wings within scheduled SLA.',
    paymentPattern: 'Payments released post-commissioning biomedical calibration certificate.',
    repeatedAnomalies: [],
    aiRiskReasons: [
      'Clean statutory compliance record with full medical council equipment calibration sign-offs.'
    ],
    associatedProjects: [
      { id: 'MP-JBP-2025-002', name: 'Jabalpur District Trauma ICU Wing', costCr: 3.20, status: 'In Progress', risk: 32 }
    ]
  },

  {
    id: 'VND-006',
    name: 'Surya Urja Green Power Systems',
    type: 'Rural Electrification Contractor',
    category: 'Rural Electrification',
    state: 'Uttar Pradesh',
    primaryDistrict: 'Varanasi',
    geographicReach: ['Varanasi', 'Mirzapur', 'Chandauli', 'Jaunpur'],
    totalProjects: 16,
    completedProjects: 13,
    inProgressProjects: 3,
    delayedProjects: 0,
    highRiskProjects: 0,
    totalSanctionedCr: 14.2,
    totalBilledCr: 12.8,
    avgCostOverrun: 0.9,
    paymentAnomalies: 0,
    avgDelayDays: 0,
    complianceScore: 97.8,
    aiRiskScore: 18,
    riskLevel: 'LOW',
    repeatedUsageIndex: 'MODERATE (MNRE Empanelled Vendor)',
    costPattern: 'Standardized solar module pricing conforming to national benchmarks.',
    delayPattern: 'Zero delays; rapid deployment of pre-fabricated high-mast poles.',
    paymentPattern: 'Automated milestone clearance with GPS timestamp logs.',
    repeatedAnomalies: [],
    aiRiskReasons: [
      'High physical verification rate (96.2%) on Asset Verification system.',
      'Full 5-year remote telemetry IoT monitoring active.'
    ],
    associatedProjects: [
      { id: 'UP-VAR-2025-005', name: 'Varanasi Rural Night Safety Solar Grid', costCr: 0.95, status: 'Completed', risk: 18 }
    ]
  }
];

export function calculateVendorOverview(vendors = sampleVendorsData) {
  const totalVendors = vendors.length;
  const highRiskVendors = vendors.filter((v) => v.aiRiskScore >= 70).length;
  const topPerforming = vendors.filter((v) => v.complianceScore >= 90 && v.aiRiskScore < 30).length;
  const totalBilled = vendors.reduce((acc, v) => acc + v.totalBilledCr, 0);
  const totalSanctioned = vendors.reduce((acc, v) => acc + v.totalSanctionedCr, 0);
  const totalAnomalies = vendors.reduce((acc, v) => acc + v.paymentAnomalies, 0);
  const avgDelay = Math.round(vendors.reduce((acc, v) => acc + v.avgDelayDays, 0) / (totalVendors || 1));

  return {
    totalVendors,
    highRiskVendors,
    topPerforming,
    totalBilled: totalBilled.toFixed(1),
    totalSanctioned: totalSanctioned.toFixed(1),
    totalAnomalies,
    avgDelay
  };
}
