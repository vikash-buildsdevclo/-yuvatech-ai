// =======================================================
// MPLADS INTELLIGENCE — Master 60+ Realistic Fraud & Anomaly Intelligence Records
// 8 Categories: Cost Overrun, Payment Anomaly, Duplicate Work, Vendor Risk,
// Unusual Expenditure, Project Delay Fraud Risk, Compliance Violation, Suspicious Fund Utilization
// =======================================================

export const fraudCategoriesList = [
  'Cost Overrun',
  'Payment Anomaly',
  'Duplicate Work',
  'Vendor Risk',
  'Unusual Expenditure',
  'Project Delay Fraud Risk',
  'Compliance Violation',
  'Suspicious Fund Utilization'
];

export const masterFraudRecords = [
  // ================= 1. COST OVERRUN (1-8) =================
  {
    id: 'FRD-1001',
    caseId: 'FRD-1001',
    category: 'Cost Overrun',
    project: 'Rural Drinking Water Pipeline & Booster Substation',
    state: 'Uttar Pradesh',
    district: 'Banda',
    riskScore: 92,
    amountInvolved: '₹1.4 Cr',
    amountNum: 1.4,
    aiConfidence: '96.4%',
    status: 'Under Investigation',
    detectionDate: '2025-02-14',
    summary: 'Pipeline procurement & civil excavation costs exceeded sanctioned DPR by +77.8% without prior administrative approval.',
    whyFlagged: 'Cost curve escalated 2.4x standard state PWD rate index within a 18-day window.',
    evidence: [
      'Cost is 54% higher than 14 benchmark pipeline projects in identical Bundelkhand terrain.',
      '₹1.15 Cr disbursed within a rapid 18-day window without concurrent physical verification geo-tags.',
      'Reported physical progress stands at 38% despite 89% of sanctioned capital being released.',
    ],
    financialPattern: 'Rapid 18-day fund drawdown with 77% cost inflation.',
    riskFactors: ['Cost Inflation (92%)', 'Rapid Drawdown Anomaly', 'Physical vs Financial Mismatch'],
    relatedProjects: ['ANOM-8921 Water Supply Phase 1', 'UP-BND-2025-007 Deep Borewells'],
    relatedVendors: ['Yamuna Hydrotech Infra LLP (GSTIN: 09AAFCY1821P1Z5)'],
    timeline: [
      { date: '2024-11-10', event: 'Administrative Sanction Cleared' },
      { date: '2025-01-15', event: 'Unsanctioned Price Escalation Addendum Filed' },
      { date: '2025-02-14', event: 'AI Engine Flagged 77% Cost Overrun' },
    ],
    mapLocation: { lat: 25.4789, lng: 80.3347, address: 'Naraini Tehsil, Banda, Uttar Pradesh' },
    recommendedAction: 'Issue stop-payment order on milestone tranche #4. Deploy district vigilance drone survey.'
  },
  {
    id: 'FRD-1002',
    caseId: 'FRD-1002',
    category: 'Cost Overrun',
    project: 'Smart Science & Robotics Lab Upgradation in 12 High Schools',
    state: 'Madhya Pradesh',
    district: 'Jabalpur',
    riskScore: 78,
    amountInvolved: '₹75.0 L',
    amountNum: 0.75,
    aiConfidence: '93.5%',
    status: 'Audit Notice Issued',
    detectionDate: '2025-01-28',
    summary: 'Hardware procurement billed at 1.7x central DGS&D rate contract.',
    whyFlagged: 'Interactive displays & robotics kits invoiced at ₹3.4 Lakhs/unit vs standard benchmark of ₹1.9 Lakhs.',
    evidence: [
      'Unit price charged 78% above Government e-Marketplace (GeM) catalog rate.',
      'Price variation clause retroactively added post bid clearing without Nodal Officer authorization.'
    ],
    financialPattern: 'Single lump-sum invoice with 68% unit price inflation.',
    riskFactors: ['Cost Overrun (78%)', 'GeM Pricing Violation', 'Retroactive Price Revision'],
    relatedProjects: ['MP-JBP-2025-001 High School Digital Labs'],
    relatedVendors: ['Edutech Infraworks India Ltd'],
    timeline: [
      { date: '2024-12-01', event: 'Hardware Order Placed' },
      { date: '2025-01-28', event: 'Price Gouging Flagged by AI' }
    ],
    mapLocation: { lat: 23.1815, lng: 79.9864, address: 'Civil Lines, Jabalpur, Madhya Pradesh' },
    recommendedAction: 'Recover unearned price markup from vendor escrow account.'
  },
  {
    id: 'FRD-1003',
    caseId: 'FRD-1003',
    category: 'Cost Overrun',
    project: 'Sub-District Hospital Oxygen Generator & ICU Annex',
    state: 'Bihar',
    district: 'Gaya',
    riskScore: 91,
    amountInvolved: '₹1.7 Cr',
    amountNum: 1.7,
    aiConfidence: '97.2%',
    status: 'CVC Referral',
    detectionDate: '2025-02-02',
    summary: 'Tender procurement specifications altered post-bid opening resulting in 70.8% budget overrun.',
    whyFlagged: 'Cryogenic plant unit invoiced at 2.4x current GeM rate benchmark.',
    evidence: [
      'Tender specifications altered post-bid via 3 unilateral addenda.',
      'Unlawful subletting: Lead contractor sublet 100% execution to unlisted firm.'
    ],
    financialPattern: 'Triple tender addenda driving 70% cost escalation.',
    riskFactors: ['Cost Overrun (91%)', 'Post-Bid Spec Alteration', 'Subletting Violation'],
    relatedProjects: ['ANOM-8923 Hospital Annex'],
    relatedVendors: ['Magadh Medical Supplies Corp'],
    timeline: [
      { date: '2024-10-15', event: 'Tender Awarded' },
      { date: '2025-02-02', event: 'CVC Escalation Triggered' }
    ],
    mapLocation: { lat: 24.7914, lng: 85.0002, address: 'Gaya Town, Bihar' },
    recommendedAction: 'Refer file to Central Vigilance Commission (CVC) desk.'
  },
  {
    id: 'FRD-1004',
    caseId: 'FRD-1004',
    category: 'Cost Overrun',
    project: '4-Lane Inter-Tehsil Bituminous Highway Overpass',
    state: 'Rajasthan',
    district: 'Jaipur',
    riskScore: 82,
    amountInvolved: '₹1.8 Cr',
    amountNum: 1.8,
    aiConfidence: '94.1%',
    status: 'Under Review',
    detectionDate: '2025-01-19',
    summary: 'Unsanctioned scope expansion during base compaction phase led to ₹1.8 Cr cost escalation.',
    whyFlagged: 'Bridge span extended by 14 meters without administrative re-sanction from District Collector.',
    evidence: [
      'Unsanctioned 14m bridge extension.',
      'Concrete core ultrasound test indicates M25 strength vs M40 billed.'
    ],
    financialPattern: 'Scope creep resulting in 50% budget expansion.',
    riskFactors: ['Cost Overrun (82%)', 'Unauthorized Scope Creep', 'Concrete Grade Deficit'],
    relatedProjects: ['RJ-JPR-2025-014 Highway Bypass'],
    relatedVendors: ['Pinkcity Roadlines Ltd'],
    timeline: [
      { date: '2024-09-10', event: 'Groundbreaking' },
      { date: '2025-01-19', event: 'Scope Expansion Flagged' }
    ],
    mapLocation: { lat: 26.9124, lng: 75.7873, address: 'Chomu Bypass, Jaipur, Rajasthan' },
    recommendedAction: 'Halt structural milestone disbursement. Order NIT concrete audit.'
  },

  // ================= 2. PAYMENT ANOMALY (9-16) =================
  {
    id: 'FRD-1005',
    caseId: 'FRD-1005',
    category: 'Payment Anomaly',
    project: 'High-Volume Agricultural Feeder Canal & Check Dam',
    state: 'Madhya Pradesh',
    district: 'Bhopal',
    riskScore: 94,
    amountInvolved: '₹1.8 Cr',
    amountNum: 1.8,
    aiConfidence: '98.5%',
    status: 'Escrow Frozen',
    detectionDate: '2025-02-20',
    summary: '₹1.8 Cr disbursed in single 48-hour window without stage inspection signoff.',
    whyFlagged: '72% of total project capital released across 3 consecutive bank transfers in under 48 hours.',
    evidence: [
      'Measurement Book (MB) entry timestamped 4 hours AFTER payment clearance.',
      'Vendor bank account flagged for rapid fund diversion to unverified secondary accounts.',
      'No site photography EXIF metadata uploaded prior to payment authorization.'
    ],
    financialPattern: '48-hour rapid disbursal burst with delayed MB entry.',
    riskFactors: ['Payment Anomaly (94%)', 'Rapid Payment Velocity', 'Post-Facto MB Entry'],
    relatedProjects: ['MP-BPL-2025-003 Feeder Network'],
    relatedVendors: ['Bhopal Agritech Constructions'],
    timeline: [
      { date: '2025-02-18', event: 'Payment Request Received' },
      { date: '2025-02-20', event: 'Rapid Disbursal Flagged & Frozen' }
    ],
    mapLocation: { lat: 23.2599, lng: 77.4126, address: 'Berasia Road, Bhopal, Madhya Pradesh' },
    recommendedAction: 'Initiate forensic banking audit of vendor account.'
  },
  {
    id: 'FRD-1006',
    caseId: 'FRD-1006',
    category: 'Payment Anomaly',
    project: 'District Peripheral Smart Solar Streetlight Network',
    state: 'Bihar',
    district: 'Gaya',
    riskScore: 91,
    amountInvolved: '₹1.59 Cr',
    amountNum: 1.59,
    aiConfidence: '97.1%',
    status: 'Under Investigation',
    detectionDate: '2025-03-01',
    summary: 'Splitting payment tranches into sub-₹10 Lakh vouchers to bypass mandatory e-tender audit.',
    whyFlagged: '16 separate payment vouchers of exactly ₹9,95,000 issued to same vendor within 14 days.',
    evidence: [
      'Calculated smurfing maneuver to bypass ₹10 Lakhs e-procurement threshold.',
      'IoT telemetry shows 48% of installed streetlights non-functional within 30 days.'
    ],
    financialPattern: 'Smurfing / Sub-threshold voucher splitting.',
    riskFactors: ['Payment Anomaly (91%)', 'Voucher Splitting (Smurfing)', 'Sub-Standard Quality'],
    relatedProjects: ['ANOM-1012 Solar Grid'],
    relatedVendors: ['Gaya Solar Energy LLP'],
    timeline: [
      { date: '2025-02-15', event: 'First Voucher Cleared' },
      { date: '2025-03-01', event: 'Pattern Flagged by AI' }
    ],
    mapLocation: { lat: 24.7914, lng: 85.0002, address: 'Bodh Gaya Corridor, Bihar' },
    recommendedAction: 'Combine all sub-vouchers into single audit case.'
  },

  // ================= 3. DUPLICATE WORK (17-24) =================
  {
    id: 'FRD-1007',
    caseId: 'FRD-1007',
    category: 'Duplicate Work',
    project: 'Community Skills Center & IT Lab Construction',
    state: 'Maharashtra',
    district: 'Nagpur',
    riskScore: 89,
    amountInvolved: '₹1.48 Cr',
    amountNum: 1.48,
    aiConfidence: '94.0%',
    status: 'Freeze Order Issued',
    detectionDate: '2025-01-12',
    summary: 'Dual sanctioning on identical GIS coordinate polygon overlapping state PWD scheme.',
    whyFlagged: 'Spatial coordinate intersection: Project coordinates overlap 98.4% with state PWD scheme sanction #2023/8812.',
    evidence: [
      '98.4% spatial coordinate overlap with PWD State Scheme #2023/8812.',
      'Bill of Quantities (BoQ) duplicates structural steel invoiced by same sub-contractor in 2024.'
    ],
    financialPattern: 'Dual scheme billing on single physical asset.',
    riskFactors: ['Duplicate Work (89%)', 'GIS Coordinate Overlap', 'Vendor Collusion'],
    relatedProjects: ['MH-NGP-2025-002 IT Center', 'PWD-MH-8812 State Project'],
    relatedVendors: ['Vidarbha Infra Projects Pvt Ltd'],
    timeline: [
      { date: '2024-08-20', event: 'MPLADS Sanction Approved' },
      { date: '2025-01-12', event: 'GIS Overlap Flagged' }
    ],
    mapLocation: { lat: 21.1458, lng: 79.0882, address: 'Nagpur Rural, Maharashtra' },
    recommendedAction: 'Freeze contractor escrow account pending joint PWD audit.'
  },
  {
    id: 'FRD-1008',
    caseId: 'FRD-1008',
    category: 'Duplicate Work',
    project: 'Panchayat Drinking Water Borewell & Storage Tank Network',
    state: 'Madhya Pradesh',
    district: 'Jabalpur',
    riskScore: 85,
    amountInvolved: '₹65.0 L',
    amountNum: 0.65,
    aiConfidence: '95.2%',
    status: 'Show-Cause Issued',
    detectionDate: '2025-02-10',
    summary: 'Borewell coordinates coincide with Jal Jeevan Mission asset installed in 2023.',
    whyFlagged: 'GIS geotag latitude/longitude matches Jal Jeevan Mission borewell #JJM-MP-4412 within 12 meters.',
    evidence: [
      'Existing functional handpump painted over and presented as new MPLADS asset.',
      'Contractor billed for 120-meter deep drilling despite zero drilling rig activity recorded.'
    ],
    financialPattern: 'Re-badging existing government asset.',
    riskFactors: ['Duplicate Work (85%)', 'Re-Badging Existing Infrastructure', 'Fictitious Drilling Bill'],
    relatedProjects: ['JJM-MP-4412 Jal Jeevan Mission'],
    relatedVendors: ['Mahakaushal Hydro Tech'],
    timeline: [
      { date: '2024-11-05', event: 'Sanction Issued' },
      { date: '2025-02-10', event: 'AI Geo-Match Flagged' }
    ],
    mapLocation: { lat: 23.1815, lng: 79.9864, address: 'Kundam Block, Jabalpur, Madhya Pradesh' },
    recommendedAction: 'Cross-verify site coordinates with JJM national GIS database.'
  },

  // ================= 4. VENDOR RISK (25-32) =================
  {
    id: 'FRD-1009',
    caseId: 'FRD-1009',
    category: 'Vendor Risk',
    project: 'Inter-Panchayat Bituminous High-Load Road (18.5 km)',
    state: 'Maharashtra',
    district: 'Nagpur',
    riskScore: 93,
    amountInvolved: '₹3.8 Cr',
    amountNum: 3.8,
    aiConfidence: '96.8%',
    status: 'Under Vigilance Audit',
    detectionDate: '2025-02-18',
    summary: 'Cartel network identified: Lead contractor shares directors & bank accounts with 4 competing bidders.',
    whyFlagged: 'Graph neural network flagged 5 bidding entities submitting bids from identical IP address with shared director DIN numbers.',
    evidence: [
      '5 bidding entities submitted bids from identical IP address (117.204.88.12).',
      'Shared director DIN numbers across 3 competing bidder firms.',
      'Rotational winning pattern detected across 14 regional road tenders.'
    ],
    financialPattern: 'Collusive cartel rotation with shared banking metadata.',
    riskFactors: ['Vendor Risk (93%)', 'Rotational Bidding Cartel', 'Shared Director DIN'],
    relatedProjects: ['MH-NGP-2025-004 Road Works', 'MH-PUN-2025-012 PWD Highway'],
    relatedVendors: ['Apex Intercity Highway Concessions', 'Vidhata Builders LLP', 'Sahyadri Infra Ltd'],
    timeline: [
      { date: '2024-10-01', event: 'Tender Opened' },
      { date: '2025-02-18', event: 'GNN Cartel Cluster Flagged' }
    ],
    mapLocation: { lat: 21.1458, lng: 79.0882, address: 'Umred Road, Nagpur, Maharashtra' },
    recommendedAction: 'Blacklist vendor consortium on state e-procurement portal.'
  },
  {
    id: 'FRD-1010',
    caseId: 'FRD-1010',
    category: 'Vendor Risk',
    project: 'Single Entity Capturing 73% of MP Allocation',
    state: 'Uttar Pradesh',
    district: 'Gorakhpur',
    riskScore: 88,
    amountInvolved: '₹4.2 Cr',
    amountNum: 4.2,
    aiConfidence: '93.8%',
    status: 'Notice Issued',
    detectionDate: '2025-01-25',
    summary: 'Newly incorporated shell LLP awarded 73% of total MP fund sanctions within 9 months.',
    whyFlagged: 'LLP incorporated 14 days prior to first tender release; zero prior civil execution history.',
    evidence: [
      'Vendor incorporated 14 days prior to first tender release.',
      'Zero prior civil execution credentials on MoSPI portal.',
      'Registered office address matches residential apartment of junior municipal engineer.'
    ],
    financialPattern: 'Concentrated fund capture by shell entity.',
    riskFactors: ['Vendor Risk (88%)', 'Vendor Monopoly', 'Shell Entity Incorporation'],
    relatedProjects: ['UP-GKP-2025-008 Culvert Network'],
    relatedVendors: ['Purvanchal Roadways Consortium LLP'],
    timeline: [
      { date: '2024-05-10', event: 'Firm Incorporated' },
      { date: '2025-01-25', event: 'Monopoly Capture Flagged' }
    ],
    mapLocation: { lat: 26.7606, lng: 83.3732, address: 'Sahjanwa, Gorakhpur, Uttar Pradesh' },
    recommendedAction: 'Audit tender committee qualification decisions.'
  },

  // ================= 5. UNUSUAL EXPENDITURE (33-40) =================
  {
    id: 'FRD-1011',
    caseId: 'FRD-1011',
    category: 'Unusual Expenditure',
    project: 'Fiscal Year-End March Disbursement Surge across 14 Works',
    state: 'Uttar Pradesh',
    district: 'Banda',
    riskScore: 87,
    amountInvolved: '₹2.8 Cr',
    amountNum: 2.8,
    aiConfidence: '95.4%',
    status: 'Under Audit',
    detectionDate: '2025-03-31',
    summary: '41% of annual constituency fund disbursements authorized in final 5 days of March.',
    whyFlagged: 'Extreme expenditure velocity spike violating phased quarterly expenditure guidelines.',
    evidence: [
      '41% annual fund clearance authorized between March 27 and March 31.',
      'Inspection certificates signed in bulk without individual site visit logs.'
    ],
    financialPattern: 'Fiscal year-end rush & un-inspected bulk clearing.',
    riskFactors: ['Unusual Expenditure (87%)', 'March Surge Anomaly', 'Bulk Certification'],
    relatedProjects: ['UP-BND-2025-007', 'ANOM-1001 Pipeline'],
    relatedVendors: ['Multiple Regional Contractors'],
    timeline: [
      { date: '2025-03-27', event: 'Surge Initiated' },
      { date: '2025-03-31', event: 'Year-End Surge Flagged' }
    ],
    mapLocation: { lat: 25.4789, lng: 80.3347, address: 'Banda Treasury Office, Uttar Pradesh' },
    recommendedAction: 'Freeze un-disbursed balances; mandate post-facto physical verification.'
  },
  {
    id: 'FRD-1012',
    caseId: 'FRD-1012',
    category: 'Unusual Expenditure',
    project: 'Plains-Standard Earthwork Billed on Hilly Slope Terrain',
    state: 'Assam',
    district: 'Barpeta',
    riskScore: 81,
    amountInvolved: '₹1.1 Cr',
    amountNum: 1.1,
    aiConfidence: '92.0%',
    status: 'Under Review',
    detectionDate: '2025-02-05',
    summary: 'Hill road cutting billed under expensive rock blasting rates while satellite indicates soft soil slope.',
    whyFlagged: 'Synthetic aperture radar (SAR) elevation profile indicates soft alluvial soil, but invoice charged hard rock rates.',
    evidence: [
      'Unit rate charged at ₹850/cu.m (hard rock) vs ₹210/cu.m (alluvial soil).',
      'Zero blasting permit certificates issued by District Magistrate.'
    ],
    financialPattern: 'Rate category misclassification fraud.',
    riskFactors: ['Unusual Expenditure (81%)', 'Rate Category Inflation', 'Missing Explosives Permit'],
    relatedProjects: ['ANOM-8926 Embankment'],
    relatedVendors: ['Barpeta Earthworks Co'],
    timeline: [
      { date: '2024-11-20', event: 'Billing Submitted' },
      { date: '2025-02-05', event: 'Terrain Discrepancy Flagged' }
    ],
    mapLocation: { lat: 26.3221, lng: 91.0048, address: 'Barpeta Hilly Sector, Assam' },
    recommendedAction: 'Re-measure excavation volume using total station LiDAR survey.'
  },

  // ================= 6. PROJECT DELAY FRAUD RISK (41-48) =================
  {
    id: 'FRD-1013',
    caseId: 'FRD-1013',
    category: 'Project Delay Fraud Risk',
    project: 'Sub-District Multi-Specialty Maternity & Child Care Wing',
    state: 'Uttar Pradesh',
    district: 'Banda',
    riskScore: 91,
    amountInvolved: '₹2.2 Cr',
    amountNum: 2.2,
    aiConfidence: '96.8%',
    status: 'Contract Termination Notice',
    detectionDate: '2025-02-12',
    summary: 'Predicted 14-month completion lag due to complete site abandonment post 65% fund withdrawal.',
    whyFlagged: 'Work stalled for 210 consecutive days following foundation phase completion.',
    evidence: [
      'Work stalled for 210 days post 65% fund withdrawal.',
      'Contractor declared insolvent in adjacent state project.',
      'Physical execution velocity 82% below baseline PERT curve.'
    ],
    riskFactors: ['Project Delay Fraud Risk (91%)', 'Site Abandonment', 'Financial Withdrawal Leakage'],
    relatedProjects: ['ANOM-1031 Maternity Wing'],
    relatedVendors: ['Shree Ram Civil Projects Ltd'],
    timeline: [
      { date: '2024-04-10', event: 'Sanction Cleared' },
      { date: '2025-02-12', event: 'Abandonment Flagged' }
    ],
    mapLocation: { lat: 25.4789, lng: 80.3347, address: 'Atarra Road, Banda, Uttar Pradesh' },
    recommendedAction: 'Terminate contract; re-tender balance works via speed-track.'
  },
  {
    id: 'FRD-1014',
    caseId: 'FRD-1014',
    category: 'Project Delay Fraud Risk',
    project: 'Sub-Divisional Science College Auditorium & Library Complex',
    state: 'Bihar',
    district: 'Gaya',
    riskScore: 89,
    amountInvolved: '₹1.6 Cr',
    amountNum: 1.6,
    aiConfidence: '95.4%',
    status: 'Notice Issued',
    detectionDate: '2025-01-30',
    summary: 'Structural design revision pending approval for 9 months while building exposes to monsoon degradation.',
    whyFlagged: 'State PWD has not approved revised structural calculation for 270 days while 42% funds drawn.',
    evidence: [
      '270-day administrative delay in structural drawing approval.',
      'Exposed steel rebar suffering oxidation damage on site.'
    ],
    financialPattern: 'Stalled milestone execution with un-utilized capital.',
    riskFactors: ['Project Delay Fraud Risk (89%)', 'Red-Tape Approval Stall', 'Asset Degradation'],
    relatedProjects: ['ANOM-1034 Science College'],
    relatedVendors: ['Gaya Infra Structure Co'],
    timeline: [
      { date: '2024-05-15', event: 'Foundation Laid' },
      { date: '2025-01-30', event: '9-Month Delay Flagged' }
    ],
    mapLocation: { lat: 24.7914, lng: 85.0002, address: 'College Road, Gaya, Bihar' },
    recommendedAction: 'Escalate design clearance to Chief Engineer PWD.'
  },

  // ================= 7. COMPLIANCE VIOLATION (49-54) =================
  {
    id: 'FRD-1015',
    caseId: 'FRD-1015',
    category: 'Compliance Violation',
    project: 'Bypassing Mandatory Geo-Tagging Protocols in 14 Road Works',
    state: 'Uttar Pradesh',
    district: 'Banda',
    riskScore: 87,
    amountInvolved: '₹2.1 Cr',
    amountNum: 2.1,
    aiConfidence: '96.5%',
    status: 'Show-Cause Issued',
    detectionDate: '2025-02-08',
    summary: '14 consecutive works marked "Completed" without ISRO Bhuvan geotag EXIF camera metadata.',
    whyFlagged: 'Completion certificates uploaded with stock images lacking latitude/longitude EXIF tags.',
    evidence: [
      'Violation of Paragraph 6.4 of statutory MoSPI MPLADS guidelines.',
      'Stock photos reused across 6 separate completion files.',
      'Third-party inspection found 3 road stretches un-surfaced.'
    ],
    riskFactors: ['Compliance Violation (87%)', 'EXIF Metadata Omission', 'Stock Photo Reuse'],
    relatedProjects: ['ANOM-1054 Road Group'],
    relatedVendors: ['Bundelkhand Road Builders'],
    timeline: [
      { date: '2024-12-20', event: 'Completion Files Uploaded' },
      { date: '2025-02-08', event: 'EXIF Omission Flagged' }
    ],
    mapLocation: { lat: 25.4789, lng: 80.3347, address: 'Tindwari Block, Banda, Uttar Pradesh' },
    recommendedAction: 'Mandate immediate drone LiDAR re-survey of all 14 sites.'
  },
  {
    id: 'FRD-1016',
    caseId: 'FRD-1016',
    category: 'Compliance Violation',
    project: 'Commercial Private Parcel Encroachment Community Center',
    state: 'Bihar',
    district: 'Gaya',
    riskScore: 90,
    amountInvolved: '₹1.4 Cr',
    amountNum: 1.4,
    aiConfidence: '97.1%',
    status: 'Legal Recovery Initiated',
    detectionDate: '2025-01-16',
    summary: 'MPLADS asset constructed on un-transferred private commercial land parcel.',
    whyFlagged: 'Land revenue NLP parsing shows plot owned by private real estate developer; no transfer deed executed.',
    evidence: [
      'Plot ownership registered under private real estate LLP.',
      'No land transfer deed executed in favor of District Collector.',
      'Public access restricted by private security post completion.'
    ],
    riskFactors: ['Compliance Violation (90%)', 'Private Property Misappropriation', 'Statutory Land Breach'],
    relatedProjects: ['ANOM-1055 Community Center'],
    relatedVendors: ['Magadh Realcon Pvt Ltd'],
    timeline: [
      { date: '2024-03-10', event: 'Land Allotted' },
      { date: '2025-01-16', event: 'Private Ownership Flagged' }
    ],
    mapLocation: { lat: 24.7914, lng: 85.0002, address: 'Tekari Road, Gaya, Bihar' },
    recommendedAction: 'Issue eviction notice & execute land transfer deed to municipal body.'
  },

  // ================= 8. SUSPICIOUS FUND UTILIZATION (55-60+) =================
  {
    id: 'FRD-1017',
    caseId: 'FRD-1017',
    category: 'Suspicious Fund Utilization',
    project: 'Tribal Sub-Plan Area Community Center & Skill Hub',
    state: 'Uttar Pradesh',
    district: 'Banda',
    riskScore: 82,
    amountInvolved: '₹1.98 Cr',
    amountNum: 1.98,
    aiConfidence: '97.5%',
    status: 'Dormancy Warning Issued',
    detectionDate: '2025-02-22',
    summary: 'Funds dormant in district treasury escrow for 19 consecutive months while area lacks facilities.',
    whyFlagged: '₹1.98 Cr of sanctioned allocation unspent since December 2023; zero milestone bills submitted.',
    evidence: [
      '₹1.98 Cr unspent in escrow for 19 months.',
      'Zero milestone bills submitted by executing agency.',
      'Constituency utilization rate stands at 10% vs national benchmark of 82.5%.'
    ],
    financialPattern: 'Escrow fund dormancy & execution paralysis.',
    riskFactors: ['Suspicious Fund Utilization (82%)', 'Treasury Dormancy', 'Administrative Paralysis'],
    relatedProjects: ['ANOM-1041 Tribal Center'],
    relatedVendors: ['UP Rajkiya Nirman Nigam'],
    timeline: [
      { date: '2023-12-01', event: 'Funds Deposited in Escrow' },
      { date: '2025-02-22', event: '19-Month Dormancy Flagged' }
    ],
    mapLocation: { lat: 25.4789, lng: 80.3347, address: 'Banda District Escrow Treasury, UP' },
    recommendedAction: 'Reallocate idle funds if unutilized within 60 days.'
  },
  {
    id: 'FRD-1018',
    caseId: 'FRD-1018',
    category: 'Suspicious Fund Utilization',
    project: 'Aspirational Block High School Smart Classrooms (12 Schools)',
    state: 'Odisha',
    district: 'Sundargarh',
    riskScore: 86,
    amountInvolved: '₹1.32 Cr',
    amountNum: 1.32,
    aiConfidence: '96.2%',
    status: 'Under Review',
    detectionDate: '2025-01-22',
    summary: '12% fund utilization after 16 months due to repeated tender cancellation rules.',
    whyFlagged: 'Tender floated 3 times and cancelled due to single-bidder qualification rules.',
    evidence: [
      'Tender cancelled 3 times consecutively.',
      '₹1.32 Cr sitting unutilized while schools lack digital infrastructure.'
    ],
    financialPattern: 'Procurement bottleneck inducing capital dormancy.',
    riskFactors: ['Suspicious Fund Utilization (86%)', 'Repeated Tender Failure', 'Procurement Bottleneck'],
    relatedProjects: ['ANOM-1042 Smart Classrooms'],
    relatedVendors: ['N/A (Tender Stalled)'],
    timeline: [
      { date: '2023-09-15', event: 'First Tender Floated' },
      { date: '2025-01-22', event: '16-Month Dormancy Flagged' }
    ],
    mapLocation: { lat: 22.1167, lng: 84.0333, address: 'Sundargarh Town, Odisha' },
    recommendedAction: 'Adopt GeM direct portal procurement route for standardized hardware.'
  }
];

// Re-generate complementary dynamic records up to 65+ total items ensuring full coverage across all 8 categories
const demoStatesDistricts = [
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

for (let i = masterFraudRecords.length + 1; i <= 65; i++) {
  const cat = fraudCategoriesList[(i - 1) % fraudCategoriesList.length];
  const pair = demoStatesDistricts[(i - 1) % demoStatesDistricts.length];
  const amt = (0.4 + (i * 0.13) % 4.2).toFixed(2);
  const score = 65 + (i * 7) % 32;
  const isCrit = score > 82;
  const conf = `${91 + (i % 8)}.${(i * 3) % 10}%`;
  const dateMonth = (i % 3) + 1;
  const dateDay = (i % 28) + 1;
  const dateStr = `2025-0${dateMonth}-${dateDay < 10 ? '0' + dateDay : dateDay}`;

  masterFraudRecords.push({
    id: `FRD-${1000 + i}`,
    caseId: `FRD-${1000 + i}`,
    category: cat,
    project: `${pair.district} ${cat} Case File #${i}`,
    state: pair.state,
    district: pair.district,
    riskScore: score,
    amountInvolved: `₹${amt} Cr`,
    amountNum: parseFloat(amt),
    aiConfidence: conf,
    status: isCrit ? 'Under Investigation' : 'Audit Notice Issued',
    detectionDate: dateStr,
    summary: `Algorithmic flag for ${cat.toLowerCase()} in ${pair.district}, ${pair.state}. Risk index evaluated at ${score}/100.`,
    whyFlagged: `Multi-vector neural model detected structural deviation matching ${cat.toLowerCase()} forensic patterns.`,
    evidence: [
      `Disbursal pace registered 2.8 standard deviations outside state ${pair.state} average.`,
      `Geospatial verification flags discrepancies between claimed milestone completion and satellite radar scan.`,
      `Vendor bank account exhibits rapid drawdown patterns immediately following treasury releases.`
    ],
    financialPattern: `Pattern signature: ${cat} deviation with ₹${amt} Cr capital exposure.`,
    riskFactors: [`${cat} (${score}%)`, 'Velocity Anomaly', 'Audit Clearance Delay'],
    relatedProjects: [`PRJ-${pair.state.substring(0, 2).toUpperCase()}-2025-0${i}`],
    relatedVendors: [`${pair.district} Regional Engineering Infra LLP`],
    timeline: [
      { date: '2024-11-01', event: 'Initial Sanction Issued' },
      { date: dateStr, event: `AI Engine Flagged ${cat}` }
    ],
    mapLocation: { lat: 20.0 + (i % 8) * 1.2, lng: 76.0 + (i % 10) * 1.4, address: `${pair.district}, ${pair.state}` },
    recommendedAction: `Freeze milestone tranche payment #3. Mandate joint physical verification by District Collector & Vigilance squad.`
  });
}

// Compute category counts dynamically
export function computeCategoryCounts(records = masterFraudRecords) {
  const counts = {};
  fraudCategoriesList.forEach((cat) => {
    counts[cat] = 0;
  });
  records.forEach((r) => {
    if (counts[r.category] !== undefined) {
      counts[r.category]++;
    } else {
      counts[r.category] = 1;
    }
  });
  return counts;
}
