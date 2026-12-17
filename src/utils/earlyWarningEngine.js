// ==========================================================
// EARLY WARNING ENGINE — Escalation & Alert Management Logic
// Manages alert escalation, deadline checking, and status updates
// ==========================================================

import {
  checkEscalationStatus,
  alertStatuses,
  authorities,
  alertSeverities
} from '../data/earlyWarningsData';

/**
 * Calculate days until deadline
 */
export function calculateDaysToDeadline(deadline) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const deadlineDate = new Date(deadline);
  deadlineDate.setHours(0, 0, 0, 0);
  const daysUntil = Math.ceil((deadlineDate - now) / (1000 * 60 * 60 * 24));
  return daysUntil;
}

/**
 * Get escalation info based on alert and current date
 */
export function getEscalationInfo(alert) {
  const daysToDeadline = calculateDaysToDeadline(alert.actionDeadline);
  
  let escalationStatus = {
    level: alert.escalationLevel || 0,
    nextLevel: null,
    isEscalated: false,
    daysOverdue: 0,
    shouldAutoEscalate: false
  };

  // Check if deadline passed
  if (daysToDeadline < 0) {
    const daysOverdue = Math.abs(daysToDeadline);
    
    // CRITICAL escalation if overdue by 0-2 days
    if (daysOverdue >= 0 && daysOverdue <= 2 && alert.escalationLevel === 0 && alert.status === 'ACTIVE') {
      escalationStatus = {
        level: alert.escalationLevel,
        nextLevel: authorities[1], // State level
        isEscalated: true,
        daysOverdue,
        shouldAutoEscalate: true,
        newStatus: 'ESCALATED',
        escalationReason: `Deadline missed by ${daysOverdue} days. Auto-escalating to State Authority.`
      };
    }

    // CRITICAL escalation if overdue by 3+ days
    if (daysOverdue > 2 && alert.escalationLevel <= 1 && alert.status === 'ESCALATED') {
      escalationStatus = {
        level: alert.escalationLevel,
        nextLevel: authorities[2], // Ministry level
        isEscalated: true,
        daysOverdue,
        shouldAutoEscalate: true,
        newStatus: 'ESCALATED',
        escalationReason: `Escalation unresolved for ${daysOverdue} days. Critical escalation to Ministry.`
      };
    }
  }

  return escalationStatus;
}

/**
 * Process escalation for an alert
 */
export function processAlertEscalation(alert) {
  const escalationInfo = getEscalationInfo(alert);

  if (escalationInfo.shouldAutoEscalate) {
    return {
      ...alert,
      status: escalationInfo.newStatus,
      escalationLevel: (alert.escalationLevel || 0) + 1,
      assignedAuthority: escalationInfo.nextLevel.label,
      assignedOfficer: 'Ministry - Awaiting Response',
      escalationHistory: [
        ...alert.escalationHistory,
        {
          timestamp: new Date().toISOString(),
          message: escalationInfo.escalationReason,
          authority: 'System Auto-Escalation'
        }
      ]
    };
  }

  return alert;
}

/**
 * Acknowledge an alert
 */
export function acknowledgeAlert(alert, officer) {
  return {
    ...alert,
    status: 'ACKNOWLEDGED',
    assignedOfficer: officer || alert.assignedOfficer,
    escalationHistory: [
      ...alert.escalationHistory,
      {
        timestamp: new Date().toISOString(),
        message: `Acknowledged by ${officer || 'Officer'}`,
        authority: officer || 'Officer'
      }
    ]
  };
}

/**
 * Mark alert as under review
 */
export function markAlertUnderReview(alert, officer) {
  return {
    ...alert,
    status: 'UNDER_REVIEW',
    assignedOfficer: officer || alert.assignedOfficer,
    escalationHistory: [
      ...alert.escalationHistory,
      {
        timestamp: new Date().toISOString(),
        message: `Review started by ${officer || 'Officer'}`,
        authority: officer || 'Officer'
      }
    ]
  };
}

/**
 * Resolve an alert
 */
export function resolveAlert(alert, resolution) {
  return {
    ...alert,
    status: 'RESOLVED',
    escalationHistory: [
      ...alert.escalationHistory,
      {
        timestamp: new Date().toISOString(),
        message: `Alert Resolved: ${resolution}`,
        authority: alert.assignedOfficer
      }
    ]
  };
}

/**
 * Close an alert
 */
export function closeAlert(alert, notes) {
  return {
    ...alert,
    status: 'CLOSED',
    escalationHistory: [
      ...alert.escalationHistory,
      {
        timestamp: new Date().toISOString(),
        message: `Alert Closed: ${notes}`,
        authority: 'System'
      }
    ]
  };
}

/**
 * Get priority score for alert sorting
 */
export function getAlertPriority(alert) {
  const severityScores = { CRITICAL: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
  const statusScores = { ACTIVE: 5, ESCALATED: 4, ACKNOWLEDGED: 3, UNDER_REVIEW: 2, RESOLVED: 1, CLOSED: 0 };
  
  const daysToDeadline = calculateDaysToDeadline(alert.actionDeadline);
  const urgencyScore = Math.max(0, 10 - Math.max(0, daysToDeadline));

  return (severityScores[alert.severity] || 0) * 100 + 
         (statusScores[alert.status] || 0) * 10 + 
         urgencyScore;
}

/**
 * Filter alerts by criteria
 */
export function filterAlerts(alerts, criteria = {}) {
  let filtered = [...alerts];

  if (criteria.severity) {
    filtered = filtered.filter(a => a.severity === criteria.severity);
  }

  if (criteria.status) {
    filtered = filtered.filter(a => a.status === criteria.status);
  }

  if (criteria.state) {
    filtered = filtered.filter(a => a.state === criteria.state);
  }

  if (criteria.district) {
    filtered = filtered.filter(a => a.district === criteria.district);
  }

  if (criteria.alertType) {
    filtered = filtered.filter(a => a.alertType === criteria.alertType);
  }

  if (criteria.searchTerm) {
    const term = criteria.searchTerm.toLowerCase();
    filtered = filtered.filter(a => 
      a.projectName.toLowerCase().includes(term) ||
      a.projectId.toLowerCase().includes(term) ||
      a.alertId.toLowerCase().includes(term)
    );
  }

  return filtered;
}

/**
 * Group alerts by severity
 */
export function groupAlertsBySeverity(alerts) {
  return {
    CRITICAL: alerts.filter(a => a.severity === 'CRITICAL'),
    HIGH: alerts.filter(a => a.severity === 'HIGH'),
    MEDIUM: alerts.filter(a => a.severity === 'MEDIUM'),
    LOW: alerts.filter(a => a.severity === 'LOW')
  };
}

/**
 * Group alerts by status
 */
export function groupAlertsByStatus(alerts) {
  return {
    ACTIVE: alerts.filter(a => a.status === 'ACTIVE'),
    ACKNOWLEDGED: alerts.filter(a => a.status === 'ACKNOWLEDGED'),
    UNDER_REVIEW: alerts.filter(a => a.status === 'UNDER_REVIEW'),
    ESCALATED: alerts.filter(a => a.status === 'ESCALATED'),
    RESOLVED: alerts.filter(a => a.status === 'RESOLVED'),
    CLOSED: alerts.filter(a => a.status === 'CLOSED')
  };
}

/**
 * Get dashboard KPI stats
 */
export function getAlertStats(alerts) {
  const byStatus = groupAlertsByStatus(alerts);
  const bySeverity = groupAlertsBySeverity(alerts);

  return {
    totalAlerts: alerts.length,
    activeAlerts: byStatus.ACTIVE.length,
    criticalAlerts: bySeverity.CRITICAL.length,
    highRiskAlerts: bySeverity.HIGH.length,
    escalatedAlerts: byStatus.ESCALATED.length,
    resolvedAlerts: byStatus.RESOLVED.length,
    averageDaysOverdue: calculateAverageDaysOverdue(alerts)
  };
}

/**
 * Calculate average days overdue
 */
export function calculateAverageDaysOverdue(alerts) {
  const overdueAlerts = alerts.filter(a => calculateDaysToDeadline(a.actionDeadline) < 0);
  if (overdueAlerts.length === 0) return 0;
  
  const totalDaysOverdue = overdueAlerts.reduce((sum, a) => {
    const daysOverdue = Math.abs(calculateDaysToDeadline(a.actionDeadline));
    return sum + daysOverdue;
  }, 0);

  return Math.round(totalDaysOverdue / overdueAlerts.length);
}

/**
 * Get chart data for alert trends
 */
export function getAlertTrendData(alerts) {
  // Group by creation date for last 7 days
  const last7Days = {};
  const now = new Date();

  for (let i = 6; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    last7Days[dateStr] = 0;
  }

  alerts.forEach(alert => {
    const dateStr = alert.createdDate;
    if (last7Days.hasOwnProperty(dateStr)) {
      last7Days[dateStr]++;
    }
  });

  return Object.entries(last7Days).map(([date, count]) => ({
    date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    alerts: count
  }));
}

/**
 * Get alert type distribution
 */
export function getAlertTypeDistribution(alerts) {
  const distribution = {};

  alerts.forEach(alert => {
    distribution[alert.alertType] = (distribution[alert.alertType] || 0) + 1;
  });

  return Object.entries(distribution).map(([type, count]) => ({
    name: type,
    value: count
  }));
}

/**
 * Get state-wise alert count
 */
export function getStateWiseAlerts(alerts) {
  const distribution = {};

  alerts.forEach(alert => {
    distribution[alert.state] = (distribution[alert.state] || 0) + 1;
  });

  return Object.entries(distribution)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([state, count]) => ({
      name: state,
      value: count
    }));
}
