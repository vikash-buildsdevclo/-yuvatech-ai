// Case Management Engine - Business Logic

import { sampleCases, casePriorities, caseStatuses } from '../data/casesData';

// Get KPI Statistics
export const getCaseStats = (cases) => {
  const stats = {
    totalCases: cases.length,
    openCases: cases.filter(c => c.status === 'OPEN').length,
    criticalCases: cases.filter(c => c.priority === 'CRITICAL').length,
    underInvestigation: cases.filter(c => c.status === 'UNDER_INVESTIGATION').length,
    escalatedCases: cases.filter(c => c.status === 'ESCALATED').length,
    closedCases: cases.filter(c => c.status === 'CLOSED').length,
    averageResolutionTime: calculateAverageResolutionTime(cases)
  };
  return stats;
};

// Calculate Average Resolution Time
export const calculateAverageResolutionTime = (cases) => {
  const closedCases = cases.filter(c => c.status === 'CLOSED' && c.resolutionTime);
  if (closedCases.length === 0) return 0;
  const totalTime = closedCases.reduce((sum, c) => sum + (c.resolutionTime || 0), 0);
  return Math.round(totalTime / closedCases.length);
};

// Calculate Priority Score for Sorting
export const getCasePriority = (caseItem) => {
  const priorityValue = casePriorities[caseItem.priority]?.value || 5;
  const riskMultiplier = caseItem.riskScore / 100;
  const statusWeight = {
    OPEN: 1,
    UNDER_INVESTIGATION: 0.8,
    WAITING_FOR_DOCUMENTS: 0.6,
    ACTION_TAKEN: 0.4,
    ESCALATED: 2,
    CLOSED: 0
  };
  
  return priorityValue * riskMultiplier * (statusWeight[caseItem.status] || 1);
};

// Filter Cases
export const filterCases = (cases, criteria) => {
  let filtered = [...cases];

  // Category filter
  if (criteria.category && criteria.category !== 'all') {
    filtered = filtered.filter(c => c.category === criteria.category);
  }

  // Priority filter
  if (criteria.priority && criteria.priority !== 'all') {
    filtered = filtered.filter(c => c.priority === criteria.priority);
  }

  // Status filter
  if (criteria.status && criteria.status !== 'all') {
    filtered = filtered.filter(c => c.status === criteria.status);
  }

  // State filter
  if (criteria.state && criteria.state !== 'all') {
    filtered = filtered.filter(c => c.state === criteria.state);
  }

  // Officer filter
  if (criteria.officer && criteria.officer !== 'all') {
    filtered = filtered.filter(c => c.assignedOfficer === criteria.officer);
  }

  // Risk score range filter
  if (criteria.minRisk !== undefined) {
    filtered = filtered.filter(c => c.riskScore >= criteria.minRisk);
  }
  if (criteria.maxRisk !== undefined) {
    filtered = filtered.filter(c => c.riskScore <= criteria.maxRisk);
  }

  // Date range filter
  if (criteria.fromDate) {
    filtered = filtered.filter(c => new Date(c.createdDate) >= new Date(criteria.fromDate));
  }
  if (criteria.toDate) {
    filtered = filtered.filter(c => new Date(c.createdDate) <= new Date(criteria.toDate));
  }

  // Search term
  if (criteria.searchTerm && criteria.searchTerm.trim()) {
    const term = criteria.searchTerm.toLowerCase();
    filtered = filtered.filter(c =>
      c.caseId.toLowerCase().includes(term) ||
      c.projectName.toLowerCase().includes(term) ||
      c.projectId.toLowerCase().includes(term) ||
      c.assignedOfficer.toLowerCase().includes(term) ||
      c.category.toLowerCase().includes(term)
    );
  }

  return filtered;
};

// Group cases by category
export const groupCasesByCategory = (cases) => {
  const grouped = {};
  cases.forEach(c => {
    if (!grouped[c.category]) {
      grouped[c.category] = [];
    }
    grouped[c.category].push(c);
  });
  return grouped;
};

// Group cases by status
export const groupCasesByStatus = (cases) => {
  const grouped = {};
  Object.keys(caseStatuses).forEach(status => {
    grouped[status] = cases.filter(c => c.status === status);
  });
  return grouped;
};

// Get case trend data (days)
export const getCaseTrendData = (cases, days = 7) => {
  const trendData = {};
  const today = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    trendData[dateStr] = 0;
  }

  cases.forEach(c => {
    const createdDate = c.createdDate;
    if (trendData.hasOwnProperty(createdDate)) {
      trendData[createdDate]++;
    }
  });

  return Object.entries(trendData).map(([date, count]) => ({
    date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    cases: count
  }));
};

// Get category distribution
export const getCategoryDistribution = (cases) => {
  const distribution = {};
  cases.forEach(c => {
    distribution[c.category] = (distribution[c.category] || 0) + 1;
  });

  return Object.entries(distribution).map(([category, count]) => ({
    name: category,
    value: count,
    percentage: Math.round((count / cases.length) * 100)
  }));
};

// Get state-wise cases
export const getStateWiseCases = (cases) => {
  const stateData = {};
  cases.forEach(c => {
    stateData[c.state] = (stateData[c.state] || 0) + 1;
  });

  return Object.entries(stateData)
    .map(([state, count]) => ({
      state,
      count
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);
};

// Get days to deadline
export const getDaysToDeadline = (deadline) => {
  const deadlineDate = new Date(deadline);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  deadlineDate.setHours(0, 0, 0, 0);
  
  const diffTime = deadlineDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays;
};

// Check if deadline is approaching/missed
export const getDeadlineStatus = (deadline) => {
  const daysLeft = getDaysToDeadline(deadline);
  
  if (daysLeft < 0) {
    return { status: 'overdue', daysLeft: Math.abs(daysLeft), label: `${Math.abs(daysLeft)} days overdue` };
  } else if (daysLeft === 0) {
    return { status: 'today', daysLeft: 0, label: 'Due today' };
  } else if (daysLeft <= 2) {
    return { status: 'urgent', daysLeft, label: `${daysLeft} day${daysLeft > 1 ? 's' : ''} left` };
  } else {
    return { status: 'normal', daysLeft, label: `${daysLeft} days left` };
  }
};

// Change case status
export const updateCaseStatus = (caseItem, newStatus, reason = '') => {
  return {
    ...caseItem,
    status: newStatus,
    statusChangeReason: reason,
    lastModified: new Date().toISOString()
  };
};

// Add note to case
export const addNoteToCase = (caseItem, noteContent, authorName) => {
  const newNote = {
    id: `NOTE-${Date.now()}`,
    author: authorName,
    date: new Date().toISOString().split('T')[0],
    time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    content: noteContent
  };

  return {
    ...caseItem,
    notes: [...(caseItem.notes || []), newNote]
  };
};

// Add evidence to case
export const addEvidenceToCase = (caseItem, evidence, uploadedBy) => {
  const newEvidence = {
    id: `EV-${String(Date.now()).slice(-6)}`,
    ...evidence,
    uploadedDate: new Date().toISOString().split('T')[0],
    uploadedBy
  };

  return {
    ...caseItem,
    evidence: [...(caseItem.evidence || []), newEvidence]
  };
};

// Add action to case
export const addActionToCase = (caseItem, actionData) => {
  const newAction = {
    id: `ACTION-${String(Date.now()).slice(-6)}`,
    date: new Date().toISOString().split('T')[0],
    ...actionData
  };

  return {
    ...caseItem,
    actionsTaken: [...(caseItem.actionsTaken || []), newAction]
  };
};

// Add timeline event
export const addTimelineEvent = (caseItem, event, actor, details) => {
  const newEvent = {
    date: new Date().toISOString().split('T')[0],
    time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    event,
    actor,
    details
  };

  return {
    ...caseItem,
    investigationTimeline: [...(caseItem.investigationTimeline || []), newEvent]
  };
};

// Calculate case urgency score
export const getCaseUrgencyScore = (caseItem) => {
  let score = 0;

  // Priority score
  const priorityScores = { CRITICAL: 30, HIGH: 20, MEDIUM: 10, LOW: 5 };
  score += priorityScores[caseItem.priority] || 0;

  // Risk score contribution
  score += Math.round(caseItem.riskScore * 0.5);

  // Deadline urgency
  const daysLeft = getDaysToDeadline(caseItem.actionDeadline);
  if (daysLeft < 0) score += 30;
  else if (daysLeft === 0) score += 25;
  else if (daysLeft <= 2) score += 20;
  else if (daysLeft <= 5) score += 10;

  // Status factor
  const statusScores = { OPEN: 20, UNDER_INVESTIGATION: 10, WAITING_FOR_DOCUMENTS: 15, ACTION_TAKEN: 5, ESCALATED: 25, CLOSED: 0 };
  score += statusScores[caseItem.status] || 0;

  return Math.min(score, 100);
};

// Get cases by officer
export const getCasesByOfficer = (cases) => {
  const byOfficer = {};
  cases.forEach(c => {
    if (!byOfficer[c.assignedOfficer]) {
      byOfficer[c.assignedOfficer] = [];
    }
    byOfficer[c.assignedOfficer].push(c);
  });
  return byOfficer;
};

// Calculate officer workload
export const getOfficerWorkload = (cases) => {
  const workload = getCasesByOfficer(cases);
  return Object.entries(workload).map(([officer, cases]) => ({
    officer,
    totalCases: cases.length,
    openCases: cases.filter(c => c.status === 'OPEN').length,
    activeInvestigation: cases.filter(c => c.status === 'UNDER_INVESTIGATION').length,
    escalatedCases: cases.filter(c => c.status === 'ESCALATED').length,
    closedCases: cases.filter(c => c.status === 'CLOSED').length
  }));
};

// Export cases to CSV
export const exportCasesToCSV = (cases, filters = {}) => {
  const filteredCases = filterCases(cases, filters);
  
  const headers = ['Case ID', 'Project', 'Category', 'Risk Score', 'Priority', 'Officer', 'Deadline', 'Status'];
  const rows = filteredCases.map(c => [
    c.caseId,
    c.projectName,
    c.category,
    c.riskScore,
    c.priority,
    c.assignedOfficer,
    c.actionDeadline,
    caseStatuses[c.status].label
  ]);

  let csv = headers.join(',') + '\n';
  rows.forEach(row => {
    csv += row.map(cell => `"${cell}"`).join(',') + '\n';
  });

  return csv;
};

// Create CSV export function
export const downloadCasesCSV = (cases, filters = {}) => {
  const csv = exportCasesToCSV(cases, filters);
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `cases_export_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  window.URL.revokeObjectURL(url);
};
