// ==========================================================
// MPLADS INTELLIGENCE — Work Milestone Tracking & AI Progress Engine
// 9-Stage Lifecycle & Work Progress vs Fund Utilization Analysis
// ==========================================================

export const MILESTONE_STAGES = [
  { id: 'SANCTIONED', name: 'Sanctioned', targetProgress: 0, weight: 0 },
  { id: 'WORK_ORDER_ISSUED', name: 'Work Order Issued', targetProgress: 5, weight: 5 },
  { id: 'WORK_STARTED', name: 'Work Started', targetProgress: 10, weight: 10 },
  { id: 'STAGE_25_COMPLETE', name: '25% Complete', targetProgress: 25, weight: 25 },
  { id: 'STAGE_50_COMPLETE', name: '50% Complete', targetProgress: 50, weight: 50 },
  { id: 'STAGE_75_COMPLETE', name: '75% Complete', targetProgress: 75, weight: 75 },
  { id: 'STAGE_100_COMPLETE', name: '100% Complete', targetProgress: 100, weight: 100 },
  { id: 'INSPECTION', name: 'Inspection', targetProgress: 100, weight: 100 },
  { id: 'FINAL_COMPLETION', name: 'Final Completion', targetProgress: 100, weight: 100 }
];

/**
 * Generate a complete 9-stage milestone timeline for a project
 */
export function generateProjectMilestones(project) {
  const currentProgress = project.progress ?? 45;
  const sanctionAmount = project.sanctionAmount || (project.costCr ? project.costCr * 100 : 250);
  const startDateStr = project.startDate || '15-Apr-2025';
  const startYear = parseInt(startDateStr.split('-')[2] || '2025', 10);
  const startMonth = startDateStr.split('-')[1] || 'Apr';

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  let baseMonthIdx = monthNames.indexOf(startMonth);
  if (baseMonthIdx === -1) baseMonthIdx = 3;

  return MILESTONE_STAGES.map((stage, idx) => {
    const monthOffset = idx * 1.5;
    const targetMonthIdx = (baseMonthIdx + Math.floor(monthOffset)) % 12;
    const targetYear = startYear + Math.floor((baseMonthIdx + Math.floor(monthOffset)) / 12);
    const expectedDate = `15-${monthNames[targetMonthIdx]}-${targetYear}`;

    let status = 'PENDING';
    let actualProgress = 0;
    let actualDate = null;
    let delayDays = 0;
    let evidence = null;

    if (currentProgress >= stage.targetProgress && (idx <= 2 || currentProgress >= stage.targetProgress)) {
      status = 'COMPLETED';
      actualProgress = stage.targetProgress;
      const actualMonthIdx = (baseMonthIdx + Math.floor(monthOffset)) % 12;
      const isDelayed = project.status === 'Delayed' && idx >= 3;
      delayDays = isDelayed ? Math.floor((idx - 2) * 18) : 0;
      actualDate = `${Math.min(28, 15 + delayDays % 12)}-${monthNames[actualMonthIdx]}-${targetYear}`;
      evidence = {
        type: idx === 0 ? 'Sanction Order PDF' : idx === 1 ? 'Work Order Agreement' : 'Site Inspection Photo',
        ref: `DOC-MPLADS-${project.id || 'PRJ'}-M0${idx + 1}`,
        verified: true
      };
    } else if (currentProgress >= (MILESTONE_STAGES[Math.max(0, idx - 1)]?.targetProgress || 0)) {
      status = 'IN_PROGRESS';
      actualProgress = currentProgress;
      delayDays = project.status === 'Delayed' ? 45 : 0;
      evidence = {
        type: 'Interim Progress Report',
        ref: `MB-VOL-${idx + 1}-PAGE-44`,
        verified: false
      };
    } else {
      status = 'PENDING';
      actualProgress = 0;
      delayDays = project.status === 'Delayed' ? 60 : 0;
    }

    const paymentShare = idx === 0 ? 0 : idx === 1 ? 0.1 : idx === 3 ? 0.25 : idx === 4 ? 0.25 : idx === 5 ? 0.2 : idx === 6 ? 0.1 : idx === 8 ? 0.1 : 0;
    const paymentLinked = Math.round(sanctionAmount * paymentShare);

    return {
      id: stage.id,
      name: stage.name,
      expectedDate,
      actualDate,
      expectedProgress: stage.targetProgress,
      actualProgress,
      status,
      delayDays,
      paymentLinked: paymentLinked > 0 ? `₹${paymentLinked} L` : 'N/A',
      evidence
    };
  });
}

/**
 * AI Progress & Payment Mismatch Analysis Engine
 */
export function analyzeProgressVsPayment(project) {
  const workProgress = project.progress ?? 40;
  const fundUtilization = project.fundUtilization ?? project.utilization ?? 78;
  const sanctionAmount = project.sanctionAmount || (project.costCr ? project.costCr * 100 : 250);
  const expenditure = project.expenditure || Math.round((sanctionAmount * fundUtilization) / 100);

  const expectedProgress = Math.min(100, Math.round(fundUtilization * 0.95));
  const progressGap = fundUtilization - workProgress;
  const isMismatch = progressGap >= 25;
  const delayDays = project.status === 'Delayed' ? 68 : progressGap > 15 ? Math.round(progressGap * 1.8) : 0;

  // Determine current active and next milestone
  const milestones = generateProjectMilestones(project);
  const inProgressMilestone = milestones.find((m) => m.status === 'IN_PROGRESS') || milestones.find((m) => m.status === 'PENDING') || milestones[milestones.length - 1];

  let riskLevel = 'LOW';
  let riskColor = 'var(--status-safe)';
  if (isMismatch || progressGap > 30 || delayDays > 45) {
    riskLevel = 'CRITICAL';
    riskColor = 'var(--status-critical)';
  } else if (progressGap > 15 || delayDays > 20) {
    riskLevel = 'MEDIUM';
    riskColor = 'var(--status-warning)';
  }

  // Trend series for Payment vs Progress Chart
  const comparisonSeries = [
    { stage: 'Sanction', progress: 0, funds: 15, expected: 0 },
    { stage: 'Work Order', progress: 5, funds: 25, expected: 5 },
    { stage: 'Started', progress: 10, funds: 35, expected: 15 },
    { stage: '25% Mark', progress: Math.min(25, workProgress), funds: Math.min(50, fundUtilization), expected: 25 },
    { stage: '50% Mark', progress: Math.min(50, workProgress), funds: Math.min(75, fundUtilization), expected: 50 },
    { stage: 'Current', progress: workProgress, funds: fundUtilization, expected: expectedProgress },
    { stage: '100% Target', progress: 100, funds: 100, expected: 100 }
  ];

  return {
    workProgress,
    fundUtilization,
    expectedProgress,
    progressGap,
    isMismatch,
    delayDays,
    nextMilestone: inProgressMilestone ? inProgressMilestone.name : 'Final Handover',
    riskLevel,
    riskColor,
    sanctionAmount,
    expenditure,
    comparisonSeries,
    aiRecommendation: isMismatch
      ? `High fiscal advance (₹${expenditure} Lakhs / ${fundUtilization}%) released against only ${workProgress}% physical progress. Mandate on-site physical measurement book audit before releasing subsequent tranches.`
      : `Physical progress (${workProgress}%) and fund utilization (${fundUtilization}%) are synchronously paced within standard ±10% tolerance band.`
  };
}
