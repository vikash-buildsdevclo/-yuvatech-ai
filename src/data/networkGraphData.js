// ==========================================================
// MPLADS INTELLIGENCE — Fraud Network Graph Dataset
// Entity Relational Nodes, Suspicious Links & AI Cluster Detections
// ==========================================================

export const NODE_TYPES = {
  PROJECT: { label: 'Project', color: '#6366f1', icon: 'Layers' },
  VENDOR: { label: 'Vendor / Contractor', color: '#ef4444', icon: 'HardHat' },
  AGENCY: { label: 'Implementing Agency', color: '#0ea5e9', icon: 'Building2' },
  PAYMENT: { label: 'Payment Voucher', color: '#f59e0b', icon: 'DollarSign' },
  DISTRICT: { label: 'District Admin', color: '#10b981', icon: 'MapPin' },
  OFFICER: { label: 'Inspecting Officer', color: '#8b5cf6', icon: 'UserCheck' }
};

export const networkGraphData = {
  aiScores: {
    networkRiskScore: 78,
    suspiciousConnectionScore: 84,
    repeatedVendorScore: 82,
    paymentPatternScore: 86,
    activeSuspiciousClusters: 2
  },

  nodes: [
    // --- CLUSTER A: Bhopal Road & Water Collusion ---
    {
      id: 'VND-APEX',
      label: 'Apex Infra Engineering Ltd',
      type: 'VENDOR',
      category: 'Civil & Road Works',
      riskScore: 84,
      isFlagged: true,
      x: 320,
      y: 220,
      details: {
        vendorType: 'Civil Contractor',
        biddingConcentration: '42% of district road tenders',
        costOverrun: '+18.4%',
        activeContractsCr: 38.5,
        anomalies: 'Duplicate billing voucher #INV-8834 / #INV-8839'
      }
    },
    {
      id: 'PRJ-MP-004',
      label: 'Bhopal Ring Feeder Road & Drainage',
      type: 'PROJECT',
      category: 'Road Infrastructure',
      riskScore: 88,
      isFlagged: true,
      x: 180,
      y: 120,
      details: {
        district: 'Bhopal',
        sanctionedAmountCr: 4.8,
        progress: 40,
        fundUtilization: 82,
        status: 'Delayed'
      }
    },
    {
      id: 'PRJ-MP-007',
      label: 'Kolar Road Bituminous Upgradation',
      type: 'PROJECT',
      category: 'Road Infrastructure',
      riskScore: 78,
      isFlagged: true,
      x: 460,
      y: 130,
      details: {
        district: 'Bhopal',
        sanctionedAmountCr: 3.2,
        progress: 55,
        fundUtilization: 75,
        status: 'In Progress'
      }
    },
    {
      id: 'PAY-INV-8834',
      label: 'PFMS Tranche Voucher #INV-8834',
      type: 'PAYMENT',
      category: 'Payment Tranche',
      riskScore: 92,
      isFlagged: true,
      x: 190,
      y: 330,
      details: {
        amountCr: 1.85,
        date: '14-Feb-2026',
        status: 'Cleared without MB Entry',
        bankRef: 'PFMS-MP-8834-ESCR'
      }
    },
    {
      id: 'PAY-INV-8839',
      label: 'PFMS Duplicate Voucher #INV-8839',
      type: 'PAYMENT',
      category: 'Payment Tranche',
      riskScore: 95,
      isFlagged: true,
      x: 430,
      y: 320,
      details: {
        amountCr: 1.85,
        date: '18-Feb-2026',
        status: 'Duplicate Bill Hash Mismatch',
        bankRef: 'PFMS-MP-8839-DUPL'
      }
    },
    {
      id: 'AGY-MPRRDA',
      label: 'MP Rural Road Dev Authority (Bhopal)',
      type: 'AGENCY',
      category: 'State Executing Agency',
      riskScore: 68,
      isFlagged: false,
      x: 320,
      y: 440,
      details: {
        nodalOfficer: 'EE Bhopal Division',
        assignedWorks: 18,
        pendingUCs: '3 Quarters'
      }
    },
    {
      id: 'DST-BHOPAL',
      label: 'District Collectorate Bhopal',
      type: 'DISTRICT',
      category: 'District Administration',
      riskScore: 45,
      isFlagged: false,
      x: 100,
      y: 260,
      details: {
        state: 'Madhya Pradesh',
        totalSchemes: 48,
        unspentEscrowCr: 14.2
      }
    },
    {
      id: 'OFF-SOLANKI',
      label: 'Er. R. S. Solanki (SDO PWD)',
      type: 'OFFICER',
      category: 'Field Inspection Officer',
      riskScore: 74,
      isFlagged: true,
      x: 320,
      y: 70,
      details: {
        designation: 'Sub-Divisional Officer',
        sanctionsInspected: 12,
        measurementLogDelays: '44 Days'
      }
    },

    // --- CLUSTER B: Patna & Darbhanga Water Channel Collusion ---
    {
      id: 'VND-NATJAL',
      label: 'National Jal Projects Ltd',
      type: 'VENDOR',
      category: 'Water & Sanitation',
      riskScore: 91,
      isFlagged: true,
      x: 750,
      y: 240,
      details: {
        vendorType: 'Sanitation Contractor',
        costOverrun: '+26.5%',
        delayAverage: '112 Days',
        anomalies: 'Recycled pump house geotags across 2 districts'
      }
    },
    {
      id: 'PRJ-BR-003',
      label: 'Patna Urban Storm Water Channel',
      type: 'PROJECT',
      category: 'Sanitation',
      riskScore: 92,
      isFlagged: true,
      x: 640,
      y: 110,
      details: {
        district: 'Patna',
        sanctionedAmountCr: 2.8,
        progress: 25,
        fundUtilization: 88,
        status: 'Delayed'
      }
    },
    {
      id: 'PRJ-BR-001',
      label: 'Darbhanga Rural Piped Water Grid',
      type: 'PROJECT',
      category: 'Drinking Water',
      riskScore: 89,
      isFlagged: true,
      x: 880,
      y: 120,
      details: {
        district: 'Darbhanga',
        sanctionedAmountCr: 3.6,
        progress: 30,
        fundUtilization: 85,
        status: 'Delayed'
      }
    },
    {
      id: 'PAY-PAT-ADV',
      label: 'Advance Drawdown #BR-8910 (Patna)',
      type: 'PAYMENT',
      category: 'Payment Tranche',
      riskScore: 88,
      isFlagged: true,
      x: 640,
      y: 360,
      details: {
        amountCr: 2.4,
        date: '22-Feb-2026',
        status: 'Advance Outpacing Progress',
        bankRef: 'PFMS-BR-8910'
      }
    },
    {
      id: 'DST-PATNA',
      label: 'District Collectorate Patna',
      type: 'DISTRICT',
      category: 'District Administration',
      riskScore: 65,
      isFlagged: false,
      x: 920,
      y: 270,
      details: {
        state: 'Bihar',
        totalSchemes: 58,
        riskClassification: 'High Surveillance'
      }
    },

    // --- CLUSTER C: Compliant Education Stem Network ---
    {
      id: 'VND-EDUTECH',
      label: 'Edutech Infraworks India Ltd',
      type: 'VENDOR',
      category: 'Education & IT',
      riskScore: 16,
      isFlagged: false,
      x: 550,
      y: 470,
      details: {
        complianceScore: '98.2%',
        costOverrun: '+1.8%',
        paymentAnomalies: 0
      }
    },
    {
      id: 'PRJ-MP-001',
      label: 'Sihora Smart Science & AI Labs',
      type: 'PROJECT',
      category: 'Education',
      riskScore: 24,
      isFlagged: false,
      x: 720,
      y: 470,
      details: {
        district: 'Jabalpur',
        sanctionedAmountCr: 1.85,
        progress: 85,
        fundUtilization: 80,
        status: 'In Progress'
      }
    }
  ],

  links: [
    // Cluster A Links (Apex Infra)
    { source: 'VND-APEX', target: 'PRJ-MP-004', type: 'CONTRACTOR_AWARD', isSuspicious: true, label: 'Tender Win (Sole Bidder)' },
    { source: 'VND-APEX', target: 'PRJ-MP-007', type: 'CONTRACTOR_AWARD', isSuspicious: true, label: 'Tender Win (Sole Bidder)' },
    { source: 'PRJ-MP-004', target: 'PAY-INV-8834', type: 'DISBURSEMENT', isSuspicious: true, label: '₹1.85 Cr Advance Claim' },
    { source: 'PRJ-MP-007', target: 'PAY-INV-8839', type: 'DISBURSEMENT', isSuspicious: true, label: 'Duplicate Billing Hash' },
    { source: 'PAY-INV-8834', target: 'VND-APEX', type: 'FUNDS_RECEIVED', isSuspicious: true, label: 'Paid to Escrow' },
    { source: 'PAY-INV-8839', target: 'VND-APEX', type: 'FUNDS_RECEIVED', isSuspicious: true, label: 'Duplicate Inflow' },
    { source: 'VND-APEX', target: 'AGY-MPRRDA', type: 'SUBMISSION', isSuspicious: false, label: 'MB Book Filing' },
    { source: 'AGY-MPRRDA', target: 'DST-BHOPAL', type: 'ESCALATION', isSuspicious: false, label: 'Statutory Report' },
    { source: 'OFF-SOLANKI', target: 'PRJ-MP-004', type: 'SUPERVISION', isSuspicious: true, label: 'Delayed Inspection' },
    { source: 'OFF-SOLANKI', target: 'PRJ-MP-007', type: 'SUPERVISION', isSuspicious: true, label: 'Single Inspector Signed' },

    // Cluster B Links (National Jal Projects)
    { source: 'VND-NATJAL', target: 'PRJ-BR-003', type: 'CONTRACTOR_AWARD', isSuspicious: true, label: 'Overrun Work (+26%)' },
    { source: 'VND-NATJAL', target: 'PRJ-BR-001', type: 'CONTRACTOR_AWARD', isSuspicious: true, label: 'Recycled Geotags' },
    { source: 'PRJ-BR-003', target: 'PAY-PAT-ADV', type: 'DISBURSEMENT', isSuspicious: true, label: '₹2.4 Cr Advance' },
    { source: 'PAY-PAT-ADV', target: 'VND-NATJAL', type: 'FUNDS_RECEIVED', isSuspicious: true, label: 'Paid Before Progress' },
    { source: 'PRJ-BR-001', target: 'DST-PATNA', type: 'ADMIN_SANCTION', isSuspicious: false, label: 'Collector Approval' },

    // Cluster C Links (Edutech Compliant)
    { source: 'VND-EDUTECH', target: 'PRJ-MP-001', type: 'CONTRACTOR_AWARD', isSuspicious: false, label: 'GeM Rate Contract' }
  ],

  suspiciousClusters: [
    {
      id: 'CLUSTER-BHOPAL-APEX',
      name: 'Bhopal Road & Drainage Collusive Bidding Cluster',
      riskLevel: 'CRITICAL',
      riskScore: 89,
      nodesCount: 6,
      summary: 'Apex Infra Engineering won 2 major road packages with duplicate billing hashes (#INV-8834 and #INV-8839) certified by same SDO without field MB entries.',
      actors: ['Apex Infra Engineering Ltd', 'Bhopal Ring Feeder Road', 'Er. R. S. Solanki', 'Voucher #INV-8839']
    },
    {
      id: 'CLUSTER-BIHAR-JAL',
      name: 'Bihar Cross-District Recycled Geotag Cluster',
      riskLevel: 'CRITICAL',
      riskScore: 92,
      nodesCount: 4,
      summary: 'National Jal Projects submitted identical pump house photographs across Patna and Darbhanga schemes with 88% fund advance against 25% progress.',
      actors: ['National Jal Projects Ltd', 'Patna Storm Channel', 'Darbhanga Water Grid', 'Advance #BR-8910']
    }
  ]
};
