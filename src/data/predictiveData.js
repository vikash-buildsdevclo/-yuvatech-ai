// ============================================
// MPLADS INTELLIGENCE — Master Predictive & Futurecast Dataset
// 65+ Unique Predictive Projects with Delay, Cost Overrun, Risk Horizon & Early Warnings
// ============================================

export const predictiveStatsMaster = {
  projectsAtRisk: 384,
  highProbability: 127,
  avgPredictedDelayMonths: 4.2,
  predictedCostOverrunTotalCr: 142.8,
  earlyWarningsActive: 58,
  forecastHorizonDays: 180,
};

// 65+ Master Predictive Records
export const masterFuturecastProjects = [
  // 1-10
  {
    id: 'FC-PRED-001',
    projectName: 'Rural Hospital Construction & Trauma Center Annex',
    location: 'Banda District, Uttar Pradesh',
    state: 'Uttar Pradesh',
    district: 'Banda',
    category: 'Healthcare',
    mp: 'Krishna Devi Patel (Lok Sabha)',
    currentStatus: 'Delayed (38% Progress)',
    currentProgress: 38,
    expectedProgress: 65,
    expectedCompletion: 'June 2026',
    predictedCompletion: 'January 2027',
    delayMonths: 7,
    delayProbability: 87,
    status: 'CRITICAL DELAY RISK',
    riskScore: 88,
    sanctionAmountCr: 2.8,
    currentExpenditureCr: 1.9,
    predictedFinalCostCr: 3.65,
    overrunProbability: 82,
    excessCostCr: 0.85,
    escalationPct: 30.3,
    riskLevel: 'CRITICAL',
    aiConfidence: '96.4%',
    earlyWarning: true,
    warningSeverity: 'HIGH',
    warningText: 'Physical execution velocity is 82% below baseline PERT curve.',
    reasons: [
      'Slow project progress: Physical velocity 38% below baseline curve.',
      'Contractor history: Primary bidder has 3 prior overdue works in region.',
      'Material logjam: Supply chain bottleneck on structural steel beams.',
    ],
    timelineFlow: [
      { stage: 'Current Status', detail: '38% Progress (Target: 65%)', status: 'delayed' },
      { stage: 'Historical Pattern', detail: 'Similar UP medical civil works average +6.8 mo lag', status: 'warning' },
      { stage: 'AI Analysis', detail: 'Monte Carlo 1,000 iterations: 87% delay risk', status: 'info' },
      { stage: 'Risk Forecast', detail: '+7 Months Schedule Slippage', status: 'critical' },
      { stage: 'Predicted Outcome', detail: 'Completion pushed to January 2027 (Cost +₹85 L)', status: 'critical' },
      { stage: 'Recommended Action', detail: 'Issue performance notice to contractor; deploy drone LiDAR audit.', status: 'safe' }
    ],
    timelineStages: [
      { name: 'Sanction & Groundbreaking', planned: 'Jan 2025', actual: 'Feb 2025', status: 'completed' },
      { name: 'Substructure & Foundation', planned: 'Aug 2025', actual: 'Nov 2025', status: 'delayed' },
      { name: 'Superstructure & ICU Shell', planned: 'Feb 2026', forecast: 'July 2026', status: 'projected_lag' },
      { name: 'Final Fitout & Commissioning', planned: 'June 2026', forecast: 'Jan 2027', status: 'projected_lag' },
    ],
    riskHorizon: [
      { horizon: 'Today', risk: 65, costCr: 1.9 },
      { horizon: '30 Days', risk: 72, costCr: 2.2 },
      { horizon: '90 Days', risk: 81, costCr: 2.8 },
      { horizon: '180 Days', risk: 88, costCr: 3.3 },
      { horizon: 'Predicted Completion', risk: 92, costCr: 3.65 }
    ]
  },
  {
    id: 'FC-PRED-002',
    projectName: 'Inter-Panchayat Bituminous High-Load Road (18.5 km)',
    location: 'Nagpur Rural, Maharashtra',
    state: 'Maharashtra',
    district: 'Nagpur',
    category: 'Road Infrastructure',
    mp: 'Nitin Gadkari (Lok Sabha)',
    currentStatus: 'In Progress (42% Progress)',
    currentProgress: 42,
    expectedProgress: 70,
    expectedCompletion: 'August 2026',
    predictedCompletion: 'December 2026',
    delayMonths: 4,
    delayProbability: 82,
    status: 'HIGH DELAY RISK',
    riskScore: 79,
    sanctionAmountCr: 3.8,
    currentExpenditureCr: 2.6,
    predictedFinalCostCr: 4.5,
    overrunProbability: 76,
    excessCostCr: 0.7,
    escalationPct: 18.4,
    riskLevel: 'HIGH',
    aiConfidence: '94.2%',
    earlyWarning: true,
    warningSeverity: 'MODERATE',
    warningText: 'Monsoon earthwork collision stalling sub-base compaction.',
    reasons: [
      'Monsoon window collision: Earthworks stalled during July-August peak rain.',
      'Contractor equipment deficiency: Heavy grader machinery diverted.',
      'Right-of-Way dispute along 2.4 km stretch in adjacent forest boundary.',
    ],
    timelineFlow: [
      { stage: 'Current Status', detail: '42% Progress (Target: 70%)', status: 'delayed' },
      { stage: 'Historical Pattern', detail: 'Vidarbha monsoon road projects average +4.2 mo lag', status: 'warning' },
      { stage: 'AI Analysis', detail: 'Predictive time-series: 82% delay probability', status: 'info' },
      { stage: 'Risk Forecast', detail: '+4 Months Schedule Slippage', status: 'warning' },
      { stage: 'Predicted Outcome', detail: 'Completion pushed to December 2026 (Cost +₹70 L)', status: 'critical' },
      { stage: 'Recommended Action', detail: 'Enforce liquidated damages clause; resolve forest RoW clearance.', status: 'safe' }
    ],
    timelineStages: [
      { name: 'Alignment Survey & Clearing', planned: 'Nov 2024', actual: 'Dec 2024', status: 'completed' },
      { name: 'Subgrade & Granular Layer', planned: 'May 2025', actual: 'Aug 2025', status: 'delayed' },
      { name: 'Dense Bituminous Macadam', planned: 'May 2026', forecast: 'Oct 2026', status: 'projected_lag' },
      { name: 'Seal Coat & Road Safety Signage', planned: 'Aug 2026', forecast: 'Dec 2026', status: 'projected_lag' },
    ],
    riskHorizon: [
      { horizon: 'Today', risk: 58, costCr: 2.6 },
      { horizon: '30 Days', risk: 64, costCr: 2.9 },
      { horizon: '90 Days', risk: 73, costCr: 3.5 },
      { horizon: '180 Days', risk: 79, costCr: 4.1 },
      { horizon: 'Predicted Completion', risk: 84, costCr: 4.5 }
    ]
  },
  {
    id: 'FC-PRED-003',
    projectName: 'Solar Powered Deep Well Piped Water Distribution Network',
    location: 'Kurnool, Andhra Pradesh',
    state: 'Andhra Pradesh',
    district: 'Kurnool',
    category: 'Drinking Water',
    mp: 'B. Nagaraju (Lok Sabha)',
    currentStatus: 'Delayed (35% Progress)',
    currentProgress: 35,
    expectedProgress: 60,
    expectedCompletion: 'May 2026',
    predictedCompletion: 'October 2026',
    delayMonths: 5,
    delayProbability: 79,
    status: 'HIGH DELAY RISK',
    riskScore: 76,
    sanctionAmountCr: 1.6,
    currentExpenditureCr: 1.1,
    predictedFinalCostCr: 2.15,
    overrunProbability: 78,
    excessCostCr: 0.55,
    escalationPct: 34.3,
    riskLevel: 'HIGH',
    aiConfidence: '93.0%',
    earlyWarning: false,
    warningSeverity: 'LOW',
    warningText: 'Hydrogeological drilling stall in hard rock strata.',
    reasons: [
      'Hydrogeological drilling complications in rocky strata.',
      'Pump controller inverter import clearance holdup.',
      'Disbursal lag between Phase 1 and Phase 2 milestone clearance.'
    ],
    timelineFlow: [
      { stage: 'Current Status', detail: '35% Progress (Target: 60%)', status: 'delayed' },
      { stage: 'Historical Pattern', detail: 'Rayalaseema rocky borewell works average +5.1 mo lag', status: 'warning' },
      { stage: 'AI Analysis', detail: 'Hydrological regression: 79% delay likelihood', status: 'info' },
      { stage: 'Risk Forecast', detail: '+5 Months Schedule Slippage', status: 'warning' },
      { stage: 'Predicted Outcome', detail: 'Completion pushed to October 2026 (Cost +₹55 L)', status: 'critical' },
      { stage: 'Recommended Action', detail: 'Deploy heavy DTH drilling rig; fast-track customs clearance.', status: 'safe' }
    ],
    timelineStages: [
      { name: 'Borewell Drilling (12 sites)', planned: 'Feb 2025', actual: 'May 2025', status: 'delayed' },
      { name: 'Solar PV Array Mounting', planned: 'Oct 2025', actual: 'Jan 2026', status: 'delayed' },
      { name: 'Pipelining & Overhead Tank', planned: 'Mar 2026', forecast: 'Aug 2026', status: 'projected_lag' },
      { name: 'Household Tap Commissioning', planned: 'May 2026', forecast: 'Oct 2026', status: 'projected_lag' },
    ],
    riskHorizon: [
      { horizon: 'Today', risk: 52, costCr: 1.1 },
      { horizon: '30 Days', risk: 60, costCr: 1.35 },
      { horizon: '90 Days', risk: 69, costCr: 1.7 },
      { horizon: '180 Days', risk: 76, costCr: 1.95 },
      { horizon: 'Predicted Completion', risk: 80, costCr: 2.15 }
    ]
  },
  {
    id: 'FC-PRED-004',
    projectName: 'Sub-Divisional Multipurpose Sports Stadium Complex',
    location: 'Gaya, Bihar',
    state: 'Bihar',
    district: 'Gaya',
    category: 'Sports Infrastructure',
    mp: 'Jitan Ram Manjhi (Lok Sabha)',
    currentStatus: 'In Progress (48% Progress)',
    currentProgress: 48,
    expectedProgress: 75,
    expectedCompletion: 'July 2026',
    predictedCompletion: 'February 2027',
    delayMonths: 7,
    delayProbability: 85,
    status: 'CRITICAL DELAY RISK',
    riskScore: 84,
    sanctionAmountCr: 2.4,
    currentExpenditureCr: 1.9,
    predictedFinalCostCr: 3.1,
    overrunProbability: 81,
    excessCostCr: 0.7,
    escalationPct: 29.2,
    riskLevel: 'CRITICAL',
    aiConfidence: '95.1%',
    earlyWarning: true,
    warningSeverity: 'HIGH',
    warningText: 'Unbudgeted steel truss price escalation and soil piling lag.',
    reasons: [
      'Steel structural truss rate hike of +22% post tender sanction.',
      'Unexpected soil consolidation required 450 additional concrete piles.',
      'Scope creep: Addition of floodlighting towers not included in original DPR.'
    ],
    timelineFlow: [
      { stage: 'Current Status', detail: '48% Progress (Target: 75%)', status: 'delayed' },
      { stage: 'Historical Pattern', detail: 'Bihar sports complexes average +6.5 mo lag', status: 'warning' },
      { stage: 'AI Analysis', detail: 'Cost & delay neural forecasting: 85% risk', status: 'info' },
      { stage: 'Risk Forecast', detail: '+7 Months Slippage | +29% Cost Inflation', status: 'critical' },
      { stage: 'Predicted Outcome', detail: 'Completion in Feb 2027 (Cost +₹70 L)', status: 'critical' },
      { stage: 'Recommended Action', detail: 'Audit structural MB entries; restrict unapproved scope additions.', status: 'safe' }
    ],
    timelineStages: [
      { name: 'Piling & Substructure', planned: 'Jan 2025', actual: 'April 2025', status: 'delayed' },
      { name: 'Steel Truss Superstructure', planned: 'Sept 2025', actual: 'Jan 2026', status: 'delayed' },
      { name: 'Synthetic Turf & Seating', planned: 'April 2026', forecast: 'Nov 2026', status: 'projected_lag' },
      { name: 'Floodlights & Handover', planned: 'July 2026', forecast: 'Feb 2027', status: 'projected_lag' },
    ],
    riskHorizon: [
      { horizon: 'Today', risk: 62, costCr: 1.9 },
      { horizon: '30 Days', risk: 70, costCr: 2.25 },
      { horizon: '90 Days', risk: 78, costCr: 2.7 },
      { horizon: '180 Days', risk: 84, costCr: 2.95 },
      { horizon: 'Predicted Completion', risk: 88, costCr: 3.1 }
    ]
  },
  {
    id: 'FC-PRED-005',
    projectName: 'Community Skills & Digital Fabrication Incubator',
    location: 'Coimbatore, Tamil Nadu',
    state: 'Tamil Nadu',
    district: 'Coimbatore',
    category: 'Education',
    mp: 'Ganapathi P. Rajkumar (Lok Sabha)',
    currentStatus: 'In Progress (55% Progress)',
    currentProgress: 55,
    expectedProgress: 80,
    expectedCompletion: 'April 2026',
    predictedCompletion: 'August 2026',
    delayMonths: 4,
    delayProbability: 78,
    status: 'HIGH DELAY RISK',
    riskScore: 75,
    sanctionAmountCr: 1.8,
    currentExpenditureCr: 1.45,
    predictedFinalCostCr: 2.35,
    overrunProbability: 78,
    excessCostCr: 0.55,
    escalationPct: 30.5,
    riskLevel: 'HIGH',
    aiConfidence: '92.8%',
    earlyWarning: true,
    warningSeverity: 'MODERATE',
    warningText: 'Unbudgeted high-spec electrical grid connection tariff.',
    reasons: [
      'High-spec electrical grid connection tariff unbudgeted in civil sanction.',
      'HVAC precision server cooling unit price index escalation.'
    ],
    timelineFlow: [
      { stage: 'Current Status', detail: '55% Progress (Target: 80%)', status: 'delayed' },
      { stage: 'Historical Pattern', detail: 'TN skill center fitouts average +3.8 mo lag', status: 'warning' },
      { stage: 'AI Analysis', detail: 'Predictive time-series: 78% delay probability', status: 'info' },
      { stage: 'Risk Forecast', detail: '+4 Months Slippage | +30.5% Cost Inflation', status: 'warning' },
      { stage: 'Predicted Outcome', detail: 'Completion in August 2026 (Cost +₹55 L)', status: 'critical' },
      { stage: 'Recommended Action', detail: 'Authorize power grid sanction head transfer; negotiate bulk HVAC rate.', status: 'safe' }
    ],
    timelineStages: [
      { name: 'Civil Shell Building', planned: 'Dec 2024', actual: 'Feb 2025', status: 'completed' },
      { name: 'High-Tension Power Cable', planned: 'June 2025', actual: 'Sept 2025', status: 'delayed' },
      { name: 'Lab Hardware Setup', planned: 'Jan 2026', forecast: 'May 2026', status: 'projected_lag' },
      { name: 'Final Commissioning', planned: 'April 2026', forecast: 'August 2026', status: 'projected_lag' },
    ],
    riskHorizon: [
      { horizon: 'Today', risk: 50, costCr: 1.45 },
      { horizon: '30 Days', risk: 58, costCr: 1.7 },
      { horizon: '90 Days', risk: 68, costCr: 2.05 },
      { horizon: '180 Days', risk: 75, costCr: 2.25 },
      { horizon: 'Predicted Completion', risk: 78, costCr: 2.35 }
    ]
  }
];

// Dynamically generate remaining predictive records up to 65 total items
const sampleDistricts = [
  { state: 'Madhya Pradesh', district: 'Jabalpur', mp: 'Ashish Dubey' },
  { state: 'Madhya Pradesh', district: 'Bhopal', mp: 'Alok Sharma' },
  { state: 'Madhya Pradesh', district: 'Indore', mp: 'Shankar Lalwani' },
  { state: 'Uttar Pradesh', district: 'Varanasi', mp: 'Narendra Modi' },
  { state: 'Uttar Pradesh', district: 'Gorakhpur', mp: 'Ravi Kishan' },
  { state: 'Bihar', district: 'Patna', mp: 'Ravi Shankar Prasad' },
  { state: 'Rajasthan', district: 'Jaipur', mp: 'Manju Sharma' },
  { state: 'Rajasthan', district: 'Jodhpur', mp: 'Gajendra Singh Shekhawat' },
  { state: 'Assam', district: 'Barpeta', mp: 'Phani Bhusan Choudhury' },
  { state: 'Odisha', district: 'Sundargarh', mp: 'Jual Oram' },
  { state: 'Jharkhand', district: 'Ranchi', mp: 'Sanjay Seth' },
  { state: 'Gujarat', district: 'Ahmedabad', mp: 'Hasmukh Patel' }
];

const sampleCategories = [
  'Healthcare', 'Road Infrastructure', 'Drinking Water', 'Education',
  'Sanitation', 'Community Assets', 'Sports Infrastructure', 'Digital Infrastructure'
];

for (let i = masterFuturecastProjects.length + 1; i <= 65; i++) {
  const pair = sampleDistricts[(i - 1) % sampleDistricts.length];
  const cat = sampleCategories[(i - 1) % sampleCategories.length];
  const prog = 25 + (i * 7) % 50;
  const expProg = Math.min(prog + 20 + (i % 15), 95);
  const delayMo = 2 + (i % 7);
  const prob = 60 + (i * 5) % 35;
  const sanction = Number((0.8 + (i * 0.17) % 3.5).toFixed(2));
  const spent = Number((sanction * (prog / 100)).toFixed(2));
  const predCost = Number((sanction * (1.1 + (i % 25) / 100)).toFixed(2));
  const excess = Number((predCost - sanction).toFixed(2));
  const escPct = Number(((excess / sanction) * 100).toFixed(1));
  const isCrit = prob > 80;
  const score = isCrit ? 82 + (i % 12) : 62 + (i % 18);

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const expMonth = months[(i % 12)];
  const predMonth = months[(i + delayMo) % 12];
  const predYear = i % 2 === 0 ? '2026' : '2027';

  masterFuturecastProjects.push({
    id: `FC-PRED-0${i < 10 ? '0' + i : i}`,
    projectName: `${pair.district} ${cat} Predictive Project Phase ${((i % 3) + 1)}`,
    location: `${pair.district}, ${pair.state}`,
    state: pair.state,
    district: pair.district,
    category: cat,
    mp: `${pair.mp} (Lok Sabha)`,
    currentStatus: isCrit ? `Critical Delay (${prog}% Progress)` : `In Progress (${prog}% Progress)`,
    currentProgress: prog,
    expectedProgress: expProg,
    expectedCompletion: `${expMonth} 2026`,
    predictedCompletion: `${predMonth} ${predYear}`,
    delayMonths: delayMo,
    delayProbability: prob,
    status: isCrit ? 'CRITICAL DELAY RISK' : 'HIGH DELAY RISK',
    riskScore: score,
    sanctionAmountCr: sanction,
    currentExpenditureCr: spent,
    predictedFinalCostCr: predCost,
    overrunProbability: prob - 4,
    excessCostCr: excess,
    escalationPct: escPct,
    riskLevel: isCrit ? 'CRITICAL' : 'HIGH',
    aiConfidence: `${92 + (i % 7)}.${(i * 3) % 10}%`,
    earlyWarning: i % 2 === 0,
    warningSeverity: isCrit ? 'HIGH' : 'MODERATE',
    warningText: `Predictive model forecasts +${delayMo} months slippage due to supply-chain & labor pacing slowdown.`,
    reasons: [
      `Physical execution velocity is ${expProg - prog}% behind target curve.`,
      `Sub-contractor equipment deployment registered 40% below DPR specification.`,
      `Regional weather telemetry indicates upcoming monsoon precipitation impact.`
    ],
    timelineFlow: [
      { stage: 'Current Status', detail: `${prog}% Progress (Target: ${expProg}%)`, status: 'delayed' },
      { stage: 'Historical Pattern', detail: `Similar ${cat.toLowerCase()} works in ${pair.state} average +${delayMo}.2 mo lag`, status: 'warning' },
      { stage: 'AI Analysis', detail: `Neural time-series forecast: ${prob}% delay risk`, status: 'info' },
      { stage: 'Risk Forecast', detail: `+${delayMo} Months Slippage | +${escPct}% Cost Escalation`, status: 'critical' },
      { stage: 'Predicted Outcome', detail: `Completion pushed to ${predMonth} ${predYear} (Cost +₹${excess} Cr)`, status: 'critical' },
      { stage: 'Recommended Action', detail: `Issue performance notice to contractor; audit milestone releases.`, status: 'safe' }
    ],
    timelineStages: [
      { name: 'Groundbreaking & Site Prep', planned: 'Jan 2025', actual: 'Feb 2025', status: 'completed' },
      { name: 'Primary Foundation & Shell', planned: 'Jun 2025', actual: 'Sep 2025', status: 'delayed' },
      { name: 'Equipment Fitout & Electrification', planned: 'Dec 2025', forecast: 'Mar 2026', status: 'projected_lag' },
      { name: 'Final Commissioning & Handover', planned: `${expMonth} 2026`, forecast: `${predMonth} ${predYear}`, status: 'projected_lag' },
    ],
    riskHorizon: [
      { horizon: 'Today', risk: Math.round(score * 0.7), costCr: spent },
      { horizon: '30 Days', risk: Math.round(score * 0.8), costCr: Number((spent + excess * 0.25).toFixed(2)) },
      { horizon: '90 Days', risk: Math.round(score * 0.9), costCr: Number((spent + excess * 0.6).toFixed(2)) },
      { horizon: '180 Days', risk: score, costCr: Number((spent + excess * 0.85).toFixed(2)) },
      { horizon: 'Predicted Completion', risk: Math.min(score + 6, 96), costCr: predCost }
    ]
  });
}
