// ============================================
// MPLADS INTELLIGENCE — Master 50+ Realistic Audit Records Dataset
// Fields: Audit ID, Project, State, District, Audit Type, Auditor, Audit Date, Status, Risk Level, Findings, Recommendation
// ============================================

export const masterAuditRecords = [
  {
    auditId: 'AUD-2025-001',
    project: 'Rural Drinking Water Pipeline & Booster Substation',
    state: 'Uttar Pradesh',
    district: 'Banda',
    auditType: 'Forensic Financial & Technical Audit',
    auditor: 'CAG Senior Audit Officer R. K. Varma',
    auditDate: '2025-02-14',
    status: 'Flagged for Vigilance',
    riskLevel: 'CRITICAL',
    riskScore: 92,
    findings: 'Cost inflation of +77.8% over sanctioned DPR. ₹1.15 Cr disbursed in rapid 18-day window without concurrent geo-tag camera EXIF metadata.',
    recommendation: 'Immediate stop-payment order on milestone tranche #4. Initiate CAG forensic audit into contractor RFC codes.',
    summary: 'Comprehensive audit revealed severe financial divergence and premature milestone clearance without physical verification.',
    financialFindings: [
      'Sanctioned DPR Budget: ₹1.8 Cr | Actual Disbursed: ₹3.2 Cr (+77.8% deviation).',
      '₹1.15 Cr released across 3 consecutive bank transfers in an 18-day window.',
      'Unit price for 100mm DI K7 pipes charged at ₹1,850/m vs state scheduled rate of ₹1,120/m.'
    ],
    complianceFindings: [
      'Violation of Paragraph 6.4 of statutory MoSPI MPLADS operational guidelines.',
      'Missing ISRO Bhuvan camera EXIF latitude/longitude metadata on milestone completion files.'
    ],
    aiRiskAnalysis: 'Multi-vector neural score: 92/100 (Critical). High velocity drawdown coupled with 54% cost markup over regional baseline.',
    evidence: [
      'Cost is 54% higher than 14 benchmark pipeline projects in identical Bundelkhand terrain.',
      'Substation coordinates overlap with duplicate vendor RFC code under district fund.'
    ],
    timeline: [
      { date: '2024-11-10', event: 'Administrative Sanction Issued' },
      { date: '2025-01-20', event: 'Unsanctioned Price Escalation Bill Submitted' },
      { date: '2025-02-14', event: 'CAG Audit Finding Logged & Flagged' }
    ],
    auditorNotes: 'High risk of public exchequer leakage. Vendor escrow accounts should be frozen immediately pending CVC inquiry.'
  },
  {
    auditId: 'AUD-2025-002',
    project: 'Smart Science & Robotics Lab Upgradation in 12 High Schools',
    state: 'Madhya Pradesh',
    district: 'Jabalpur',
    auditType: 'Procurement & Pricing Audit',
    auditor: 'State Vigilance Officer S. K. Chouhan',
    auditDate: '2025-01-28',
    status: 'Show-Cause Issued',
    riskLevel: 'HIGH',
    riskScore: 78,
    findings: 'Hardware unit pricing billed at 1.7x central DGS&D rate contract. Sole authorized vendor awarded without 3-bid e-tender.',
    recommendation: 'Recover unearned price markup from vendor final billing escrow. Audit tender committee approval notes.',
    summary: 'Audit of educational hardware procurement revealed significant price gouging over GeM benchmark rates.',
    financialFindings: [
      'Interactive displays & robotics kits billed at ₹3.4 Lakhs/unit vs GeM reference price of ₹1.9 Lakhs/unit.',
      'Price escalation clause retroactively added post bid clearing without Nodal Officer authorization.'
    ],
    complianceFindings: [
      'Bypassed mandatory 3-bid competitive e-procurement threshold.',
      'Sole bidder qualification criteria narrowed to exclude local suppliers.'
    ],
    aiRiskAnalysis: 'Multi-vector neural score: 78/100 (High). Price gouging vector elevated by 70.8%.',
    evidence: [
      'Vendor invoice submitted on Sunday 23:45 and cleared in 14 minutes.',
      'Hardware serial numbers match lower-tier OEM model specs.'
    ],
    timeline: [
      { date: '2024-12-01', event: 'Tender Awarded' },
      { date: '2025-01-28', event: 'State Vigilance Audit Inspection Conducted' }
    ],
    auditorNotes: 'Strong indication of collusion between procurement committee and lead vendor.'
  },
  {
    auditId: 'AUD-2025-003',
    project: 'Sub-District Hospital Oxygen Generator & ICU Annex',
    state: 'Bihar',
    district: 'Gaya',
    auditType: 'CVC Special Forensic Audit',
    auditor: 'CVC Chief Vigilance Auditor M. P. Mishra',
    auditDate: '2025-02-02',
    status: 'CVC Referral',
    riskLevel: 'CRITICAL',
    riskScore: 91,
    findings: 'Equipment specification deviation & artificial price escalation. Primary contractor sublet 100% execution to unlisted firm.',
    recommendation: 'Refer file to Central Vigilance Commission (CVC) desk. Cross-verify invoices with GeM live price index.',
    summary: 'Special CVC inspection discovered post-bid specification alterations and unlawful 100% subletting.',
    financialFindings: [
      'Cryogenic plant unit invoiced at 2.4x current GeM rate benchmark.',
      'Tender variation clause triggered 3 times consecutively exceeding statutory 10% cap.'
    ],
    complianceFindings: [
      'Unlawful subletting: Lead contractor transferred 100% execution to unlisted sub-contractor.',
      'Building completion delayed by 410 days citing pre-cleared geotechnical soil clearance.'
    ],
    aiRiskAnalysis: 'Multi-vector neural score: 91/100 (Critical). High equipment pricing markup combined with illegal subletting.',
    evidence: [
      'Tender procurement specifications altered post-bid opening via 3 unilateral addenda.',
      'Cryogenic unit serial numbers lead to un-verified offshore distributor.'
    ],
    timeline: [
      { date: '2024-10-15', event: 'Groundbreaking' },
      { date: '2025-02-02', event: 'CVC Special Audit Directives Dispatched' }
    ],
    auditorNotes: 'Critical statutory violation. File recommended for formal CVC inquiry.'
  },
  {
    auditId: 'AUD-2025-004',
    project: '4-Lane Inter-Tehsil Bituminous Highway Overpass',
    state: 'Rajasthan',
    district: 'Jaipur',
    auditType: 'Structural & Technical Audit',
    auditor: 'National Highway Quality Inspector A. K. Sharma',
    auditDate: '2025-01-19',
    status: 'Under Review',
    riskLevel: 'HIGH',
    riskScore: 82,
    findings: 'Bridge span extended by 14 meters without re-sanction. Concrete core test indicates M25 strength vs M40 billed.',
    recommendation: 'Halt structural milestone disbursement. Conduct independent concrete core test via NIT Jaipur.',
    summary: 'Quality audit revealed material specification deficit and unauthorized bridge span expansion.',
    financialFindings: [
      'Sanctioned Budget: ₹3.6 Cr | Projected Final Expenditure: ₹5.4 Cr (+50% overrun).',
      'Un-sanctioned bridge expansion billed to state PWD contingency head.'
    ],
    complianceFindings: [
      'Concrete non-destructive ultrasound core test indicates M25 strength vs contractual M40 specification.',
      'Lack of District Collector re-approval for scope changes.'
    ],
    aiRiskAnalysis: 'Multi-vector neural score: 82/100 (High). Concrete grade deficit poses structural safety risk.',
    evidence: [
      'Core sample lab test report #NITJ-2025-88 indicates sub-standard compaction.',
      'Excavation volume billed 35% higher than GIS topographical profile.'
    ],
    timeline: [
      { date: '2024-09-10', event: 'Work Commencement' },
      { date: '2025-01-19', event: 'Core Test Quality Deficit Logged' }
    ],
    auditorNotes: 'Contractor security deposit should be withheld pending NIT core re-test.'
  },
  {
    auditId: 'AUD-2025-005',
    project: 'High-Volume Agricultural Feeder Canal & Check Dam',
    state: 'Madhya Pradesh',
    district: 'Bhopal',
    auditType: 'Treasury & PFMS Banking Audit',
    auditor: 'PFMS Senior Accounts Auditor N. K. Gupta',
    auditDate: '2025-02-20',
    status: 'Escrow Frozen',
    riskLevel: 'CRITICAL',
    riskScore: 94,
    findings: '₹1.8 Cr disbursed in single 48-hour window. Measurement Book entry timestamped 4 hours AFTER payment clearance.',
    recommendation: 'Initiate forensic banking audit of vendor account. Freeze remaining escrow funds immediately.',
    summary: 'Banking gateway audit flagged suspicious rapid disbursal velocity and post-facto measurement book logging.',
    financialFindings: [
      '72% of total project capital released across 3 consecutive bank transfers in 48 hours.',
      'Rapid withdrawal of funds to secondary unverified bank accounts within 2 hours of credit.'
    ],
    complianceFindings: [
      'Measurement Book (MB) entry timestamped 4 hours AFTER payment release.',
      'Zero site photography EXIF metadata uploaded to MoSPI portal prior to payment clearance.'
    ],
    aiRiskAnalysis: 'Multi-vector neural score: 94/100 (Critical). Rapid payment velocity anomaly.',
    evidence: [
      'Bank gateway logs confirm 48-hour disbursal burst.',
      'MB sign-off performed without required field engineer signature.'
    ],
    timeline: [
      { date: '2025-02-18', event: 'Payment Voucher Submitted' },
      { date: '2025-02-20', event: 'PFMS Audit Freeze Enforced' }
    ],
    auditorNotes: 'High probability of fraudulent drawdown before physical work completion.'
  }
];

// Dynamically generate remaining audit records up to 55 total items with unique details
const statesDistrictsPool = [
  { state: 'Madhya Pradesh', district: 'Jabalpur' },
  { state: 'Madhya Pradesh', district: 'Bhopal' },
  { state: 'Madhya Pradesh', district: 'Indore' },
  { state: 'Uttar Pradesh', district: 'Banda' },
  { state: 'Uttar Pradesh', district: 'Varanasi' },
  { state: 'Uttar Pradesh', district: 'Gorakhpur' },
  { state: 'Bihar', district: 'Gaya' },
  { state: 'Bihar', district: 'Patna' },
  { state: 'Maharashtra', district: 'Nagpur' },
  { state: 'Maharashtra', district: 'Pune' },
  { state: 'Rajasthan', district: 'Jaipur' },
  { state: 'Rajasthan', district: 'Jodhpur' },
  { state: 'Tamil Nadu', district: 'Coimbatore' },
  { state: 'Andhra Pradesh', district: 'Kurnool' },
  { state: 'Assam', district: 'Barpeta' },
  { state: 'Odisha', district: 'Sundargarh' },
  { state: 'Jharkhand', district: 'Ranchi' },
  { state: 'Gujarat', district: 'Ahmedabad' }
];

const auditTypesPool = [
  'Statutory CAG Audit',
  'Technical & Quality Audit',
  'Financial Forensic Audit',
  'GIS & Geo-Tagging Audit',
  'PFMS Treasury Audit',
  'Compliance & Environmental Audit'
];

const auditorsPool = [
  'CAG Principal Auditor P. K. Sundaram',
  'State Vigilance Inspector V. R. Deshmukh',
  'MoSPI Technical Auditor S. N. Ray',
  'District Audit Officer M. K. Sinha',
  'CVC Vigilance Auditor R. S. Pandey'
];

for (let i = masterAuditRecords.length + 1; i <= 55; i++) {
  const pair = statesDistrictsPool[(i - 1) % statesDistrictsPool.length];
  const auditType = auditTypesPool[(i - 1) % auditTypesPool.length];
  const auditor = auditorsPool[(i - 1) % auditorsPool.length];
  const isCrit = i % 3 === 0;
  const score = isCrit ? 82 + (i % 12) : 58 + (i % 22);
  const status = isCrit ? 'Flagged for Vigilance' : i % 2 === 0 ? 'Audit Complete' : 'Under Review';
  const month = (i % 3) + 1;
  const day = (i % 27) + 1;
  const dateStr = `2025-0${month}-${day < 10 ? '0' + day : day}`;

  masterAuditRecords.push({
    auditId: `AUD-2025-0${i < 10 ? '0' + i : i}`,
    project: `${pair.district} Public Infrastructure Audit Unit Phase ${((i % 4) + 1)}`,
    state: pair.state,
    district: pair.district,
    auditType: auditType,
    auditor: auditor,
    auditDate: dateStr,
    status: status,
    riskLevel: isCrit ? 'CRITICAL' : score > 70 ? 'HIGH' : 'MODERATE',
    riskScore: score,
    findings: `Audit inspection identified ${score > 75 ? 'significant financial and technical deviations' : 'minor compliance documentation gaps'} in ${pair.district}, ${pair.state}.`,
    recommendation: isCrit
      ? 'Freeze payment disbursements and submit file to District Magistrate for vigilance inquiry.'
      : 'Regularize documentation and upload verified EXIF camera geo-tags.',
    summary: `Comprehensive ${auditType.toLowerCase()} conducted on ${dateStr} by ${auditor}. Evaluated compliance, expenditure velocity, and structural quality.`,
    financialFindings: [
      `Sanctioned Budget: ₹${(1.2 + (i * 0.15) % 3.0).toFixed(2)} Cr | Actual Disbursed: ₹${(1.1 + (i * 0.18) % 3.5).toFixed(2)} Cr.`,
      `Expenditure pacing registered ${score > 75 ? '2.4' : '1.1'} standard deviations outside regional benchmarks.`
    ],
    complianceFindings: [
      `Statutory compliance score evaluated at ${100 - Math.round(score * 0.3)}%.`,
      `Measurement Book (MB) entries certified by ${score > 75 ? 'officiating junior engineer' : 'executive engineer'}.`
    ],
    aiRiskAnalysis: `Neural risk composite score: ${score}/100. ${isCrit ? 'Critical risk threshold exceeded.' : 'Moderate risk trajectory.'}`,
    evidence: [
      `Audit verification sample #${i}-A confirms ${score > 75 ? 'cost markup over SoR' : 'satisfactory material grade'}.`,
      `GIS Bhuvan geotag verification status: ${score > 75 ? 'Missing EXIF Metadata' : 'Verified'}.`
    ],
    timeline: [
      { date: '2024-11-01', event: 'Audit Notice Issued' },
      { date: dateStr, event: 'Field Verification Completed & Report Logged' }
    ],
    auditorNotes: `Official note by ${auditor}: ${isCrit ? 'Recommend administrative freeze and detailed forensic review.' : 'Observations recorded; follow-up inspection scheduled in 60 days.'}`
  });
}
