// ==========================================================
// EARLY WARNING SYSTEM — Alert Data & Generator
// Auto-generates alerts based on risk detection
// ==========================================================

// Authority levels for escalation
export const authorities = [
  { id: 'officer', label: 'District Officer', level: 1 },
  { id: 'dmo', label: 'District Monitoring Officer', level: 2 },
  { id: 'state', label: 'State Nodal Authority', level: 3 },
  { id: 'ministry', label: 'Ministry Official', level: 4 }
];

// Alert severity levels with actions
export const alertSeverities = {
  LOW: { label: 'Low', color: '#10b981', action: 'Monitor', bgColor: '#ecfdf5', borderColor: '#6ee7b7' },
  MEDIUM: { label: 'Medium', color: '#eab308', action: 'Review Required', bgColor: '#fffbeb', borderColor: '#fcd34d' },
  HIGH: { label: 'High', color: '#f97316', action: 'Officer Action Required', bgColor: '#fff7ed', borderColor: '#fed7aa' },
  CRITICAL: { label: 'Critical', color: '#ef4444', action: 'Immediate Investigation', bgColor: '#fef2f2', borderColor: '#fca5a5' }
};

// Alert status progression
export const alertStatuses = {
  ACTIVE: { label: 'Active', color: '#ef4444' },
  ACKNOWLEDGED: { label: 'Acknowledged', color: '#f97316' },
  UNDER_REVIEW: { label: 'Under Review', color: '#eab308' },
  ESCALATED: { label: 'Escalated', color: '#3b82f6' },
  RESOLVED: { label: 'Resolved', color: '#10b981' },
  CLOSED: { label: 'Closed', color: '#6b7280' }
};

// Alert types
export const alertTypes = {
  HIGH_RISK_SCORE: 'High AI Risk Score',
  COMPLIANCE_FAILURE: 'Critical Compliance Failure',
  PAYMENT_ANOMALY: 'Payment Anomaly',
  COST_OVERRUN: 'Cost Overrun',
  DUPLICATE_WORK: 'Duplicate Work Detection',
  DELAY_RISK: 'High Delay Probability',
  PROGRESS_MISMATCH: 'Progress vs Payment Mismatch'
};

// Generate unique alert ID
export function generateAlertId() {
  return `ALR-${Date.now()}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;
}

// Sample alerts for demo (will be generated dynamically based on projects)
export const sampleEarlyWarnings = [
  {
    id: 'ALR-DEMO-001',
    alertId: 'ALR-20250904-K9X',
    projectId: 'MP-BPL-2025-003',
    projectName: 'Bhopal Peripheral Bituminous Ring Road',
    state: 'Madhya Pradesh',
    district: 'Bhopal',
    riskScore: 78,
    alertType: alertTypes.DELAY_RISK,
    reason: 'Monsoon waterlogging causing 75+ days delay. High probability of further delays.',
    severity: 'CRITICAL',
    createdDate: '2025-09-01',
    dueDate: '2025-09-03',
    assignedAuthority: 'District Officer',
    assignedOfficer: 'Rajesh Kumar Mishra',
    actionDeadline: '2025-09-03',
    status: 'ESCALATED',
    escalationLevel: 2,
    escalationHistory: [
      { timestamp: '2025-09-01', message: 'Alert Created', authority: 'System' },
      { timestamp: '2025-09-02', message: 'Acknowledged by District Officer', authority: 'Rajesh Kumar Mishra' },
      { timestamp: '2025-09-03', message: 'Escalated to State Authority - Deadline Passed', authority: 'System' }
    ],
    evidence: {
      meteorologicalData: 'Heavy monsoon rainfall in Bhopal district',
      fieldReports: '2.5 months waterlogging in low-lying areas',
      vendorCommunication: 'Apex Intercity requesting timeline extension',
      satelliteImagery: 'Confirmed flooded sites on 2025-09-02'
    },
    recommendations: [
      'Authorize alternative drainage contractors',
      'Review subcontractor performance',
      'Coordinate with local meteorological authority',
      'Process timeline amendment request'
    ]
  },
  {
    id: 'ALR-DEMO-002',
    alertId: 'ALR-20250904-M2P',
    projectId: 'MP-JBP-2025-001',
    projectName: 'Smart Science & AI Innovation Labs',
    state: 'Madhya Pradesh',
    district: 'Jabalpur',
    riskScore: 24,
    alertType: alertTypes.COST_OVERRUN,
    reason: 'Unit rate inflation detected: 12% above district benchmark for IT hardware procurement.',
    severity: 'MEDIUM',
    createdDate: '2025-08-28',
    dueDate: '2025-09-04',
    assignedAuthority: 'District Monitoring Officer',
    assignedOfficer: 'Priya Sinha',
    actionDeadline: '2025-09-04',
    status: 'UNDER_REVIEW',
    escalationLevel: 0,
    escalationHistory: [
      { timestamp: '2025-08-28', message: 'Alert Created', authority: 'System' },
      { timestamp: '2025-08-29', message: 'Acknowledged by DMO', authority: 'Priya Sinha' },
      { timestamp: '2025-09-02', message: 'Vendor quote verification initiated', authority: 'Priya Sinha' }
    ],
    evidence: {
      procurementAnalysis: 'Average unit rates 12% above ISSNIP benchmarks',
      vendorQuotes: '3 quotes compared - selected quote within justifiable range',
      marketRate: 'Current IT hardware prices show 8-14% variance by supplier'
    },
    recommendations: [
      'Request vendor cost breakdown justification',
      'Verify procurement compliance with e-procurement guidelines',
      'Check if rate variation is due to customization requirements',
      'Clear if within acceptable market variance'
    ]
  },
  {
    id: 'ALR-DEMO-003',
    alertId: 'ALR-20250904-N5L',
    projectId: 'MP-JBP-2025-002',
    projectName: 'Jabalpur District Trauma ICU Expansion',
    state: 'Madhya Pradesh',
    district: 'Jabalpur',
    riskScore: 32,
    alertType: alertTypes.PAYMENT_ANOMALY,
    reason: 'Payment timing mismatch: 92% work completed but only 90% payments released.',
    severity: 'MEDIUM',
    createdDate: '2025-09-02',
    dueDate: '2025-09-05',
    assignedAuthority: 'District Officer',
    assignedOfficer: 'Amit Sharma',
    actionDeadline: '2025-09-05',
    status: 'ACKNOWLEDGED',
    escalationLevel: 0,
    escalationHistory: [
      { timestamp: '2025-09-02', message: 'Alert Created', authority: 'System' },
      { timestamp: '2025-09-03', message: 'Acknowledged by District Officer', authority: 'Amit Sharma' }
    ],
    evidence: {
      workProgress: '92% physical progress reported by independent engineer',
      paymentCleared: '₹288 Lakhs released against ₹320 Lakhs sanctioned (90%)',
      paymentVsWorkGap: '2% gap in payment vs work completion',
      milestonePending: 'Final calibration milestone worth ₹32L in escrow'
    },
    recommendations: [
      'Verify final work completion against project drawings',
      'Release escrow payment upon independent inspection clearance',
      'Expedite final audit certificate issuance',
      'Coordinate with CA for compliance documentation'
    ]
  },
  {
    id: 'ALR-DEMO-004',
    alertId: 'ALR-20250904-P8R',
    projectId: 'MH-PUN-2025-089',
    projectName: 'Pune Solar Microgrid Phase-2',
    state: 'Maharashtra',
    district: 'Pune',
    riskScore: 88,
    alertType: alertTypes.DELAY_RISK,
    reason: 'Timeline exceeded 90-day critical buffer. 88/100 delay risk score indicates high probability of further delays.',
    severity: 'CRITICAL',
    createdDate: '2025-08-25',
    dueDate: '2025-09-02',
    assignedAuthority: 'District Officer',
    assignedOfficer: 'Vivek Chawla',
    actionDeadline: '2025-09-02',
    status: 'ACTIVE',
    escalationLevel: 0,
    escalationHistory: [
      { timestamp: '2025-08-25', message: 'Alert Created', authority: 'System' }
    ],
    evidence: {
      riskFactors: ['Material supply delays', 'Weather impacts on solar panel installation', 'Vendor resource constraints'],
      timelineBuffer: 'Original: 180 days, Current: 210+ days expected, Critical buffer: 90 days',
      vendorConfirmation: 'Contractor reports 35-day delay in panel procurement from China'
    },
    recommendations: [
      'Authorize fast-track local panel sourcing',
      'Implement daily monitoring reports',
      'Consider penalty clause review',
      'Engage state ministry for intervention'
    ]
  }
];

// Helper to get alert severity based on score
export function getAlertSeverityFromScore(riskScore, alertType) {
  if (riskScore >= 80) return 'CRITICAL';
  if (riskScore >= 60) return 'HIGH';
  if (riskScore >= 40) return 'MEDIUM';
  return 'LOW';
}

// Helper to calculate escalation status
export function checkEscalationStatus(alert) {
  const now = new Date();
  const deadline = new Date(alert.actionDeadline);
  const daysPassed = Math.floor((now - deadline) / (1000 * 60 * 60 * 24));

  if (daysPassed > 0 && alert.status === 'ACTIVE') {
    return {
      shouldEscalate: true,
      daysPassed,
      escalationLevel: 1,
      escalationTo: authorities[1] // State level
    };
  }

  if (daysPassed > 3 && alert.escalationLevel === 1) {
    return {
      shouldEscalate: true,
      daysPassed,
      escalationLevel: 2,
      escalationTo: authorities[2] // Ministry level
    };
  }

  return { shouldEscalate: false };
}

// Generate alerts from projects using compliance and XAI engines
export function generateAlertsFromProjects(projects, allProjects) {
  const alerts = [];
  const { evaluateProjectCompliance } = require('../utils/complianceEngine');
  const { generateXAIExplanation } = require('../utils/xaiEngine');

  projects.forEach((project, index) => {
    const compliance = evaluateProjectCompliance(project, allProjects);
    const xai = generateXAIExplanation(project, allProjects);

    // CRITICAL ALERTS - High risk score
    if (xai.overallRiskScore >= 80) {
      alerts.push({
        id: generateAlertId(),
        alertId: `ALR-AUTO-${String(index).padStart(4, '0')}`,
        projectId: project.id,
        projectName: project.name,
        state: project.state,
        district: project.district,
        riskScore: xai.overallRiskScore,
        alertType: alertTypes.HIGH_RISK_SCORE,
        reason: `AI Risk Score: ${xai.overallRiskScore}/100. ${xai.recommendation}`,
        severity: 'CRITICAL',
        createdDate: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        assignedAuthority: 'District Officer',
        assignedOfficer: 'TBD',
        actionDeadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'ACTIVE',
        escalationLevel: 0,
        escalationHistory: [{ timestamp: new Date().toISOString(), message: 'Alert Auto-Generated', authority: 'AI Engine' }]
      });
    }

    // CRITICAL ALERTS - Compliance failure
    if (compliance.status === 'CRITICAL') {
      alerts.push({
        id: generateAlertId(),
        alertId: `ALR-AUTO-${String(index + 1000).padStart(4, '0')}`,
        projectId: project.id,
        projectName: project.name,
        state: project.state,
        district: project.district,
        riskScore: (100 - compliance.complianceScore),
        alertType: alertTypes.COMPLIANCE_FAILURE,
        reason: `Critical Compliance Status. Score: ${compliance.complianceScore}/100. Failed Rules: ${compliance.failedRulesCount}`,
        severity: 'CRITICAL',
        createdDate: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        assignedAuthority: 'District Officer',
        assignedOfficer: 'TBD',
        actionDeadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'ACTIVE',
        escalationLevel: 0,
        escalationHistory: [{ timestamp: new Date().toISOString(), message: 'Alert Auto-Generated', authority: 'Compliance Engine' }]
      });
    }

    // DELAY RISKS - High delay probability
    if (project.delayPrediction && project.delayPrediction.expectedDelayDays > 40) {
      alerts.push({
        id: generateAlertId(),
        alertId: `ALR-AUTO-${String(index + 2000).padStart(4, '0')}`,
        projectId: project.id,
        projectName: project.name,
        state: project.state,
        district: project.district,
        riskScore: Math.min(95, project.delayPrediction.expectedDelayDays),
        alertType: alertTypes.DELAY_RISK,
        reason: `High delay risk: ${project.delayPrediction.expectedDelayDays} days expected. ${project.delayPrediction.summary}`,
        severity: project.delayPrediction.expectedDelayDays > 60 ? 'CRITICAL' : 'HIGH',
        createdDate: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        assignedAuthority: 'District Monitoring Officer',
        assignedOfficer: 'TBD',
        actionDeadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'ACTIVE',
        escalationLevel: 0,
        escalationHistory: [{ timestamp: new Date().toISOString(), message: 'Alert Auto-Generated', authority: 'Futurecast Engine' }]
      });
    }

    // COST OVERRUN - Expenditure approaching limit
    if (project.expenditure > project.sanctionAmount * 0.95) {
      const overrunPct = ((project.expenditure / project.sanctionAmount) - 1) * 100;
      alerts.push({
        id: generateAlertId(),
        alertId: `ALR-AUTO-${String(index + 3000).padStart(4, '0')}`,
        projectId: project.id,
        projectName: project.name,
        state: project.state,
        district: project.district,
        riskScore: Math.min(85, Math.abs(overrunPct) * 2),
        alertType: alertTypes.COST_OVERRUN,
        reason: `Cost overrun risk: ${Math.abs(overrunPct).toFixed(1)}% of sanctioned amount already expended.`,
        severity: overrunPct > 5 ? 'HIGH' : 'MEDIUM',
        createdDate: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        assignedAuthority: 'District Officer',
        assignedOfficer: 'TBD',
        actionDeadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'ACTIVE',
        escalationLevel: 0,
        escalationHistory: [{ timestamp: new Date().toISOString(), message: 'Alert Auto-Generated', authority: 'Financial Engine' }]
      });
    }
  });

  return alerts;
}
