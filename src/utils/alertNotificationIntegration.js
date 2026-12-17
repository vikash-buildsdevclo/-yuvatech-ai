// ==========================================================
// ALERT-TO-NOTIFICATION INTEGRATION
// Automatically creates notifications when alerts are generated or escalated
// ==========================================================

/**
 * Convert an alert to a notification
 */
export function alertToNotification(alert) {
  const severityToType = {
    CRITICAL: 'critical',
    HIGH: 'warning',
    MEDIUM: 'warning',
    LOW: 'info'
  };

  return {
    type: severityToType[alert.severity] || 'info',
    title: `${alert.alertType}: ${alert.projectName}`,
    description: alert.reason,
    time: 'just now',
    read: false,
    category: alert.alertType,
    link: '/early-warning',
    metadata: {
      alertId: alert.alertId,
      projectId: alert.projectId,
      severity: alert.severity,
      status: alert.status
    }
  };
}

/**
 * Create escalation notification
 */
export function createEscalationNotification(alert, escalationLevel) {
  const levelNames = ['Officer', 'State Authority', 'Ministry'];
  const name = levelNames[escalationLevel] || 'Authority';

  return {
    type: 'critical',
    title: `Alert Escalated to ${name}`,
    description: `${alert.projectName} - Alert ${alert.alertId} has been escalated due to deadline miss.`,
    time: 'just now',
    read: false,
    category: 'Escalation Notice',
    link: '/early-warning',
    metadata: {
      alertId: alert.alertId,
      escalationLevel,
      previousStatus: alert.status
    }
  };
}

/**
 * Create alert acknowledgement notification
 */
export function createAcknowledgementNotification(alert, officer) {
  return {
    type: 'info',
    title: `Alert Acknowledged`,
    description: `${alert.projectName} - Alert acknowledged by ${officer}`,
    time: 'just now',
    read: false,
    category: 'Alert Update',
    link: '/early-warning',
    metadata: {
      alertId: alert.alertId,
      officer
    }
  };
}

/**
 * Create resolution notification
 */
export function createResolutionNotification(alert) {
  return {
    type: 'success',
    title: `Alert Resolved`,
    description: `${alert.projectName} - Alert ${alert.alertId} has been successfully resolved.`,
    time: 'just now',
    read: false,
    category: 'Project Verified',
    link: '/early-warning',
    metadata: {
      alertId: alert.alertId,
      timestamp: new Date().toISOString()
    }
  };
}

/**
 * Map alert type to notification category
 */
export function getNotificationCategory(alertType) {
  const categoryMap = {
    'High AI Risk Score': 'AI Risk Alert',
    'Critical Compliance Failure': 'Compliance Warning',
    'Payment Anomaly': 'Payment Anomaly',
    'Cost Overrun': 'Financial Alert',
    'Duplicate Work Detection': 'Fraud Detection',
    'High Delay Probability': 'Futurecast Alert',
    'Progress vs Payment Mismatch': 'Execution Alert'
  };
  return categoryMap[alertType] || 'Alert';
}

/**
 * Create a notification batch from multiple alerts
 */
export function createNotificationBatch(alerts) {
  return alerts.map(alert => {
    const notification = alertToNotification(alert);
    return {
      ...notification,
      category: getNotificationCategory(alert.alertType)
    };
  });
}
