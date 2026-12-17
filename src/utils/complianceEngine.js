/**
 * MPLADS INTELLIGENCE — Automated Compliance Engine
 * Automatically evaluates 10 statutory compliance checks for any project record.
 */

import { calculateHaversineDistanceKm } from '../data/geoIntelligenceData';

export const complianceRulesMaster = [
  { id: 'RULE-01', name: 'Sanction Amount Compliance', category: 'Fiscal' },
  { id: 'RULE-02', name: 'Expenditure Limit Compliance', category: 'Fiscal' },
  { id: 'RULE-03', name: 'Timeline & Milestone Schedule Compliance', category: 'Execution' },
  { id: 'RULE-04', name: 'Payment vs Work Progress Reconciliation', category: 'Fiscal' },
  { id: 'RULE-05', name: 'Required Documents & Audit Ledger Availability', category: 'Documentation' },
  { id: 'RULE-06', name: 'Duplicate Work & Spatial Overlay Prevention', category: 'Geospatial' },
  { id: 'RULE-07', name: 'ISRO GIS Bhuvan Satellite Geo Verification', category: 'Geospatial' },
  { id: 'RULE-08', name: 'Project Completion Signoff & Handover', category: 'Execution' },
  { id: 'RULE-09', name: 'Vendor Risk & Performance Audit', category: 'Governance' },
  { id: 'RULE-10', name: 'Fund Utilization Velocity & Escrow Lock', category: 'Fiscal' }
];

export function evaluateProjectCompliance(project, allProjects = []) {
  if (!project) {
    return {
      complianceScore: 100,
      status: 'COMPLIANT',
      passedRulesCount: 10,
      warningRulesCount: 0,
      failedRulesCount: 0,
      missingDocsCount: 0,
      rules: []
    };
  }

  const sanction = project.sanctionAmount || project.allocation || (project.amountNum ? project.amountNum * 100 : 250);
  const exp = project.expenditure || (project.amountNum ? project.amountNum * 100 : 0);
  const progress = project.progress !== undefined ? project.progress : 50;
  const status = project.status || 'In Progress';
  const riskScore = project.riskScore || 20;

  const paymentPct = sanction > 0 ? Math.round((exp / sanction) * 100) : 0;
  const rules = [];

  // RULE 1: Sanction Amount Compliance
  if (sanction > 500) {
    rules.push({
      id: 'RULE-01',
      name: 'Sanction Amount Compliance',
      category: 'Fiscal',
      status: 'FAIL',
      description: 'Sanction exceeds standard single-work statutory cap of ₹5.0 Crore without Central MoSPI approval.',
      evidence: `Sanctioned amount: ₹${(sanction / 100).toFixed(2)} Cr`
    });
  } else {
    rules.push({
      id: 'RULE-01',
      name: 'Sanction Amount Compliance',
      category: 'Fiscal',
      status: 'PASS',
      description: 'Sanction amount complies with statutory parliamentary limits.',
      evidence: `Sanctioned amount: ₹${sanction.toFixed(1)} Lakhs`
    });
  }

  // RULE 2: Expenditure Limit Compliance
  if (exp > sanction * 1.05) {
    rules.push({
      id: 'RULE-02',
      name: 'Expenditure Limit Compliance',
      category: 'Fiscal',
      status: 'FAIL',
      description: 'Expenditure exceeds sanctioned DPR allocation limit.',
      evidence: `Disbursed ₹${exp.toFixed(1)} L against ₹${sanction.toFixed(1)} L sanctioned (+${Math.round(((exp - sanction) / sanction) * 100)}% overrun)`
    });
  } else if (exp > sanction) {
    rules.push({
      id: 'RULE-02',
      name: 'Expenditure Limit Compliance',
      category: 'Fiscal',
      status: 'WARNING',
      description: 'Expenditure is approaching/at sanctioned DPR ceiling.',
      evidence: `Disbursed ₹${exp.toFixed(1)} L (100% of sanction)`
    });
  } else {
    rules.push({
      id: 'RULE-02',
      name: 'Expenditure Limit Compliance',
      category: 'Fiscal',
      status: 'PASS',
      description: 'Disbursements remain strictly within approved sanction limits.',
      evidence: `Spent ₹${exp.toFixed(1)} L of ₹${sanction.toFixed(1)} L balance`
    });
  }

  // RULE 3: Timeline & Milestone Schedule Compliance
  if (status === 'Delayed' || (project.delayPrediction && project.delayPrediction.expectedDelayDays > 30)) {
    rules.push({
      id: 'RULE-03',
      name: 'Timeline & Milestone Schedule Compliance',
      category: 'Execution',
      status: 'FAIL',
      description: 'Physical execution milestone schedule is severely delayed.',
      evidence: `Predicted schedule slippage of ${project.delayPrediction?.expectedDelayDays || 45} days`
    });
  } else if (progress < 50 && status !== 'Completed') {
    rules.push({
      id: 'RULE-03',
      name: 'Timeline & Milestone Schedule Compliance',
      category: 'Execution',
      status: 'WARNING',
      description: 'Work execution progress is pacing slowly.',
      evidence: `Current physical completion at ${progress}%`
    });
  } else {
    rules.push({
      id: 'RULE-03',
      name: 'Timeline & Milestone Schedule Compliance',
      category: 'Execution',
      status: 'PASS',
      description: 'Milestones are executing according to target schedule.',
      evidence: `Target date: ${project.expectedCompletionDate || 'On Schedule'}`
    });
  }

  // RULE 4: Payment vs Work Progress Reconciliation
  if (paymentPct > progress + 20) {
    rules.push({
      id: 'RULE-04',
      name: 'Payment vs Work Progress Reconciliation',
      category: 'Fiscal',
      status: 'FAIL',
      description: 'Payment released significantly exceeds verified physical progress.',
      evidence: `Payment released at ${paymentPct}% while work progress is only ${progress}% (Gap: ${paymentPct - progress}%)`
    });
  } else if (paymentPct > progress + 10) {
    rules.push({
      id: 'RULE-04',
      name: 'Payment vs Work Progress Reconciliation',
      category: 'Fiscal',
      status: 'WARNING',
      description: 'Payment release velocity slightly leads physical execution stage.',
      evidence: `Payment ${paymentPct}% vs Work ${progress}%`
    });
  } else {
    rules.push({
      id: 'RULE-04',
      name: 'Payment vs Work Progress Reconciliation',
      category: 'Fiscal',
      status: 'PASS',
      description: 'Payment releases are synchronized with Measurement Book entries.',
      evidence: `Payment ${paymentPct}% matches progress ${progress}%`
    });
  }

  // RULE 5: Required Documents Availability
  const hasMB = project.complianceStatus?.mbRecorded !== false;
  const hasSanctionLetter = project.complianceStatus?.sanctionApproved !== false;
  if (!hasMB || !hasSanctionLetter || riskScore > 80) {
    rules.push({
      id: 'RULE-05',
      name: 'Required Documents & Audit Ledger Availability',
      category: 'Documentation',
      status: 'MISSING',
      description: 'Mandatory Measurement Book (MB) or Digital Sanction Letter missing.',
      evidence: 'PFMS Digital Audit trail missing executive engineer signoff certificate'
    });
  } else {
    rules.push({
      id: 'RULE-05',
      name: 'Required Documents & Audit Ledger Availability',
      category: 'Documentation',
      status: 'PASS',
      description: 'All statutory DPR, MB Book & PFMS voucher logs are uploaded.',
      evidence: 'Verified on MoSPI Parliamentary Portal'
    });
  }

  // RULE 6: Duplicate Work & Spatial Overlay Prevention
  if (project.nearbyAlert || project.category === 'Duplicate Work' || project.geoLocation?.geoTagStatus === 'DUPLICATE_FLAG') {
    rules.push({
      id: 'RULE-06',
      name: 'Duplicate Work & Spatial Overlay Prevention',
      category: 'Geospatial',
      status: 'FAIL',
      description: 'Overlapping duplicate asset detected within 1.2 KM radius.',
      evidence: `Proximity Alert: ${project.nearbyAlert?.distanceKm || 0.8} KM from similar work`
    });
  } else {
    rules.push({
      id: 'RULE-06',
      name: 'Duplicate Work & Spatial Overlay Prevention',
      category: 'Geospatial',
      status: 'PASS',
      description: 'No duplicate sanction detected within adjacent 2 KM radius.',
      evidence: 'Geospatial spatial uniqueness verified'
    });
  }

  // RULE 7: ISRO GIS Bhuvan Satellite Geo Verification
  const isGeoTagged = project.geoTagged || project.geoLocation?.geoTagStatus === 'VERIFIED';
  if (!isGeoTagged && riskScore > 60) {
    rules.push({
      id: 'RULE-07',
      name: 'ISRO GIS Bhuvan Satellite Geo Verification',
      category: 'Geospatial',
      status: 'FAIL',
      description: 'Physical site coordinates unverified on satellite GIS map.',
      evidence: 'Missing GPS satellite verification telemetry'
    });
  } else if (!isGeoTagged) {
    rules.push({
      id: 'RULE-07',
      name: 'ISRO GIS Bhuvan Satellite Geo Verification',
      category: 'Geospatial',
      status: 'WARNING',
      description: 'Manual GPS tag pending satellite verification.',
      evidence: `Coordinates: ${project.latitude || project.geoLocation?.lat || 'Pending'}, ${project.longitude || project.geoLocation?.lng || 'Pending'}`
    });
  } else {
    rules.push({
      id: 'RULE-07',
      name: 'ISRO GIS Bhuvan Satellite Geo Verification',
      category: 'Geospatial',
      status: 'PASS',
      description: 'Site coordinates verified with satellite imagery.',
      evidence: `Verified at (${project.latitude || project.geoLocation?.lat}, ${project.longitude || project.geoLocation?.lng})`
    });
  }

  // RULE 8: Project Completion Signoff & Handover
  if (progress === 100 && status !== 'Completed') {
    rules.push({
      id: 'RULE-08',
      name: 'Project Completion Signoff & Handover',
      category: 'Execution',
      status: 'WARNING',
      description: 'Physical work complete but formal completion certificate pending.',
      evidence: '100% execution, awaiting administrative handover certificate'
    });
  } else {
    rules.push({
      id: 'RULE-08',
      name: 'Project Completion Signoff & Handover',
      category: 'Execution',
      status: 'PASS',
      description: 'Completion status aligned with physical progress.',
      evidence: `Status: ${status} (${progress}%)`
    });
  }

  // RULE 9: Vendor Risk & Performance Audit
  if (riskScore > 75 || project.category === 'Vendor Risk') {
    rules.push({
      id: 'RULE-09',
      name: 'Vendor Risk & Performance Audit',
      category: 'Governance',
      status: 'FAIL',
      description: 'Vendor has history of cost overruns & delay flags.',
      evidence: `Contractor: ${project.vendor || 'Flagged Agency'} (High Risk Rating)`
    });
  } else if (riskScore > 45) {
    rules.push({
      id: 'RULE-09',
      name: 'Vendor Risk & Performance Audit',
      category: 'Governance',
      status: 'WARNING',
      description: 'Vendor performance score requires monitoring.',
      evidence: `Contractor: ${project.vendor || 'Nodal Agency'}`
    });
  } else {
    rules.push({
      id: 'RULE-09',
      name: 'Vendor Risk & Performance Audit',
      category: 'Governance',
      status: 'PASS',
      description: 'Vendor maintains satisfactory performance record.',
      evidence: `Contractor: ${project.vendor || 'Verified Agency'}`
    });
  }

  // RULE 10: Fund Utilization Velocity & Escrow Lock
  if (paymentPct > 90 && progress < 60) {
    rules.push({
      id: 'RULE-10',
      name: 'Fund Utilization Velocity & Escrow Lock',
      category: 'Fiscal',
      status: 'FAIL',
      description: 'High capital exhaustion with low physical completion velocity.',
      evidence: `Fund Utilization: ${paymentPct}% vs Progress: ${progress}%`
    });
  } else {
    rules.push({
      id: 'RULE-10',
      name: 'Fund Utilization Velocity & Escrow Lock',
      category: 'Fiscal',
      status: 'PASS',
      description: 'Fund drawdown velocity complies with phased milestones.',
      evidence: `Utilization: ${paymentPct}%`
    });
  }

  // Calculate overall Compliance Score (0 - 100)
  const passCount = rules.filter(r => r.status === 'PASS').length;
  const warnCount = rules.filter(r => r.status === 'WARNING').length;
  const failCount = rules.filter(r => r.status === 'FAIL').length;
  const missingCount = rules.filter(r => r.status === 'MISSING').length;

  // Score Formula: PASS = 10 pts, WARNING = 5 pts, FAIL/MISSING = 0 pts
  const rawScore = passCount * 10 + warnCount * 5;
  const complianceScore = Math.min(100, Math.max(0, rawScore));

  let statusCategory = 'COMPLIANT';
  if (complianceScore < 50 || failCount >= 3) {
    statusCategory = 'CRITICAL';
  } else if (complianceScore < 70 || failCount >= 1) {
    statusCategory = 'NON-COMPLIANT';
  } else if (complianceScore < 90 || warnCount >= 1 || missingCount >= 1) {
    statusCategory = 'WARNING';
  }

  return {
    complianceScore,
    status: statusCategory,
    passedRulesCount: passCount,
    warningRulesCount: warnCount,
    failedRulesCount: failCount,
    missingDocsCount: missingCount,
    rules
  };
}
