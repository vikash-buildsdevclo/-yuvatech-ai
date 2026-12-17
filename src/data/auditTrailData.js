// Audit Trail System - Data Definitions and Sample Logs

// Audit Log Action Types
export const auditActionTypes = {
  LOGIN: 'User Login',
  LOGOUT: 'User Logout',
  DATA_UPLOAD: 'Data Upload',
  PROJECT_MODIFY: 'Project Modification',
  RISK_STATUS_CHANGE: 'Risk Status Change',
  ALERT_CREATE: 'Alert Created',
  ALERT_ASSIGN: 'Alert Assigned',
  CASE_CREATE: 'Case Created',
  CASE_ASSIGN: 'Officer Assignment',
  CASE_STATUS_CHANGE: 'Case Status Changed',
  EVIDENCE_UPLOAD: 'Evidence Uploaded',
  COMPLIANCE_CHANGE: 'Compliance Status Changed',
  REPORT_EXPORT: 'Report Exported',
  CASE_CLOSE: 'Case Closed',
  NOTE_ADD: 'Note Added',
  ACTION_TAKE: 'Action Taken'
};

// User Roles
export const userRoles = [
  'District Officer',
  'District Monitoring Officer',
  'State Nodal Authority',
  'Ministry Official',
  'Field Inspector',
  'System Administrator'
];

// Generate Audit Log ID
export const generateAuditLogId = () => {
  const timestamp = Date.now().toString().slice(-8);
  const random = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `AUDIT-${timestamp}-${random}`;
};

// Sample Audit Logs
export const sampleAuditLogs = [
  {
    id: 1,
    auditId: 'AUDIT-20250903-A1B2C',
    timestamp: '2025-09-03T10:30:00Z',
    date: '2025-09-03',
    time: '10:30 AM',
    action: 'CASE_STATUS_CHANGE',
    actionLabel: 'Case Status Changed',
    user: 'Rajesh Kumar Mishra',
    userRole: 'District Officer',
    authority: 'Bhopal District',
    projectId: 'MP-BPL-2025-001',
    projectName: 'Bhopal Peripheral Road Construction',
    caseId: 'CASE-20250901-A1B2C',
    details: {
      changeFrom: 'OPEN',
      changeTo: 'UNDER_INVESTIGATION',
      reason: 'Initial assessment complete, starting detailed investigation'
    },
    ipAddress: '192.168.1.105',
    sessionId: 'SESSION-20250903-001'
  },
  {
    id: 2,
    auditId: 'AUDIT-20250902-D4E5F',
    timestamp: '2025-09-02T14:15:00Z',
    date: '2025-09-02',
    time: '2:15 PM',
    action: 'EVIDENCE_UPLOAD',
    actionLabel: 'Evidence Uploaded',
    user: 'Rajesh Kumar Mishra',
    userRole: 'District Officer',
    authority: 'Bhopal District',
    projectId: 'MP-BPL-2025-001',
    projectName: 'Bhopal Peripheral Road Construction',
    caseId: 'CASE-20250901-A1B2C',
    details: {
      evidenceType: 'Payment Record',
      fileName: 'payment_schedule_Q2.pdf',
      description: 'Payment disbursement records for Q2',
      fileSize: '2.4 MB'
    },
    ipAddress: '192.168.1.105',
    sessionId: 'SESSION-20250902-001'
  },
  {
    id: 3,
    auditId: 'AUDIT-20250902-G6H7I',
    timestamp: '2025-09-02T11:00:00Z',
    date: '2025-09-02',
    time: '11:00 AM',
    action: 'NOTE_ADD',
    actionLabel: 'Note Added',
    user: 'Rajesh Kumar Mishra',
    userRole: 'District Officer',
    authority: 'Bhopal District',
    projectId: 'MP-BPL-2025-001',
    projectName: 'Bhopal Peripheral Road Construction',
    caseId: 'CASE-20250901-A1B2C',
    details: {
      noteContent: 'Initial review completed. Evidence suggests payment mismatch. Requesting additional documents from contractor.',
      noteLength: '132 characters'
    },
    ipAddress: '192.168.1.105',
    sessionId: 'SESSION-20250902-001'
  },
  {
    id: 4,
    auditId: 'AUDIT-20250903-J8K9L',
    timestamp: '2025-09-03T02:00:00Z',
    date: '2025-09-03',
    time: '2:00 AM',
    action: 'ALERT_CREATE',
    actionLabel: 'Alert Created',
    user: 'System',
    userRole: 'System Administrator',
    authority: 'Central System',
    projectId: 'MP-BPL-2025-001',
    projectName: 'Bhopal Peripheral Road Construction',
    caseId: null,
    details: {
      alertId: 'ALR-1630743600000-A1B2C',
      alertType: 'Payment Anomaly',
      riskScore: 85,
      severity: 'CRITICAL'
    },
    ipAddress: '10.0.0.1',
    sessionId: 'SYSTEM-AUTO'
  },
  {
    id: 5,
    auditId: 'AUDIT-20250903-M1N2O',
    timestamp: '2025-09-03T10:00:00Z',
    date: '2025-09-03',
    time: '10:00 AM',
    action: 'CASE_CREATE',
    actionLabel: 'Case Created',
    user: 'System',
    userRole: 'System Administrator',
    authority: 'Central System',
    projectId: 'MP-BPL-2025-001',
    projectName: 'Bhopal Peripheral Road Construction',
    caseId: 'CASE-20250901-A1B2C',
    details: {
      caseCategory: 'Payment Fraud',
      priority: 'CRITICAL',
      sourceAlert: 'ALR-1630743600000-A1B2C',
      automatedCreation: true
    },
    ipAddress: '10.0.0.1',
    sessionId: 'SYSTEM-AUTO'
  },
  {
    id: 6,
    auditId: 'AUDIT-20250903-P2Q3R',
    timestamp: '2025-09-03T10:30:00Z',
    date: '2025-09-03',
    time: '10:30 AM',
    action: 'CASE_ASSIGN',
    actionLabel: 'Officer Assignment',
    user: 'District Authority',
    userRole: 'District Officer',
    authority: 'Bhopal District',
    projectId: 'MP-BPL-2025-001',
    projectName: 'Bhopal Peripheral Road Construction',
    caseId: 'CASE-20250901-A1B2C',
    details: {
      assignedOfficer: 'Rajesh Kumar Mishra',
      authorityLevel: 1,
      reason: 'Skilled investigator for fraud cases'
    },
    ipAddress: '192.168.1.100',
    sessionId: 'SESSION-20250903-000'
  },
  {
    id: 7,
    auditId: 'AUDIT-20250825-S4T5U',
    timestamp: '2025-08-25T10:00:00Z',
    date: '2025-08-25',
    time: '10:00 AM',
    action: 'CASE_CLOSE',
    actionLabel: 'Case Closed',
    user: 'Deepak Verma',
    userRole: 'District Officer',
    authority: 'Nagpur District',
    projectId: 'MP-NRL-2025-005',
    projectName: 'Nagpur Regional Library',
    caseId: 'CASE-20250818-M1N2O',
    details: {
      closureReason: 'Issue resolved. Expedited materials arrived. Project timeline adjusted.',
      resolutionDays: 7,
      status: 'CLOSED'
    },
    ipAddress: '192.168.1.108',
    sessionId: 'SESSION-20250825-002'
  },
  {
    id: 8,
    auditId: 'AUDIT-20250820-V6W7X',
    timestamp: '2025-08-20T09:00:00Z',
    date: '2025-08-20',
    time: '9:00 AM',
    action: 'ALERT_ASSIGN',
    actionLabel: 'Alert Assigned',
    user: 'District Monitoring Officer',
    userRole: 'District Monitoring Officer',
    authority: 'Pune District',
    projectId: 'MP-PUN-2025-003',
    projectName: 'Pune Solar Microgrid Installation',
    caseId: null,
    details: {
      alertId: 'ALR-1629379200000-G6H7I',
      assignedOfficer: 'Vikram Patel',
      authorityLevel: 2,
      alertType: 'Duplicate Work Detection'
    },
    ipAddress: '192.168.1.110',
    sessionId: 'SESSION-20250820-001'
  },
  {
    id: 9,
    auditId: 'AUDIT-20250903-Y8Z9A',
    timestamp: '2025-09-03T03:30:00Z',
    date: '2025-09-03',
    time: '3:30 AM',
    action: 'REPORT_EXPORT',
    actionLabel: 'Report Exported',
    user: 'Priya Sharma',
    userRole: 'District Officer',
    authority: 'Jabalpur District',
    projectId: null,
    projectName: null,
    caseId: null,
    details: {
      reportType: 'Case Investigation Summary',
      exportFormat: 'PDF',
      recordsIncluded: 12,
      fileName: 'case_investigation_summary_2025_09_03.pdf'
    },
    ipAddress: '192.168.1.106',
    sessionId: 'SESSION-20250903-002'
  },
  {
    id: 10,
    auditId: 'AUDIT-20250903-B1C2D',
    timestamp: '2025-09-03T12:00:00Z',
    date: '2025-09-03',
    time: '12:00 PM',
    action: 'ACTION_TAKE',
    actionLabel: 'Action Taken',
    user: 'Vikram Patel',
    userRole: 'District Monitoring Officer',
    authority: 'Pune District',
    projectId: 'MP-PUN-2025-003',
    projectName: 'Pune Solar Microgrid Installation',
    caseId: 'CASE-20250820-G6H7I',
    details: {
      actionType: 'Work Consolidation',
      description: 'Vendor instructed to consolidate work to single optimal location',
      status: 'Completed'
    },
    ipAddress: '192.168.1.110',
    sessionId: 'SESSION-20250825-001'
  },
  {
    id: 11,
    auditId: 'AUDIT-20250902-E3F4G',
    timestamp: '2025-09-02T09:30:00Z',
    date: '2025-09-02',
    time: '9:30 AM',
    action: 'CASE_CREATE',
    actionLabel: 'Case Created',
    user: 'System',
    userRole: 'System Administrator',
    authority: 'Central System',
    projectId: 'MP-JBP-2025-002',
    projectName: 'Jabalpur Science Innovation Lab',
    caseId: 'CASE-20250902-D4E5F',
    details: {
      caseCategory: 'Cost Overrun',
      priority: 'HIGH',
      sourceAlert: 'ALR-1630830000000-D4E5F',
      automatedCreation: true
    },
    ipAddress: '10.0.0.1',
    sessionId: 'SYSTEM-AUTO'
  },
  {
    id: 12,
    auditId: 'AUDIT-20250902-H5I6J',
    timestamp: '2025-09-02T10:00:00Z',
    date: '2025-09-02',
    time: '10:00 AM',
    action: 'CASE_ASSIGN',
    actionLabel: 'Officer Assignment',
    user: 'District Authority',
    userRole: 'District Officer',
    authority: 'Jabalpur District',
    projectId: 'MP-JBP-2025-002',
    projectName: 'Jabalpur Science Innovation Lab',
    caseId: 'CASE-20250902-D4E5F',
    details: {
      assignedOfficer: 'Priya Sharma',
      authorityLevel: 1,
      reason: 'Cost analysis expert'
    },
    ipAddress: '192.168.1.107',
    sessionId: 'SESSION-20250902-002'
  }
];

// Helper functions for audit trail
export const getActionLabel = (action) => {
  return auditActionTypes[action] || action;
};

export const getActionColor = (action) => {
  const colors = {
    LOGIN: '#10b981',
    LOGOUT: '#6b7280',
    DATA_UPLOAD: '#3b82f6',
    PROJECT_MODIFY: '#f97316',
    RISK_STATUS_CHANGE: '#ef4444',
    ALERT_CREATE: '#ef4444',
    ALERT_ASSIGN: '#f97316',
    CASE_CREATE: '#7c3aed',
    CASE_ASSIGN: '#7c3aed',
    CASE_STATUS_CHANGE: '#8b5cf6',
    EVIDENCE_UPLOAD: '#06b6d4',
    COMPLIANCE_CHANGE: '#f97316',
    REPORT_EXPORT: '#3b82f6',
    CASE_CLOSE: '#10b981',
    NOTE_ADD: '#0ea5e9',
    ACTION_TAKE: '#7c3aed'
  };
  return colors[action] || '#6b7280';
};

export const getActionIcon = (action) => {
  const icons = {
    LOGIN: '👤',
    LOGOUT: '👤',
    DATA_UPLOAD: '📤',
    PROJECT_MODIFY: '✏️',
    RISK_STATUS_CHANGE: '⚠️',
    ALERT_CREATE: '🔔',
    ALERT_ASSIGN: '📋',
    CASE_CREATE: '📂',
    CASE_ASSIGN: '👥',
    CASE_STATUS_CHANGE: '🔄',
    EVIDENCE_UPLOAD: '📸',
    COMPLIANCE_CHANGE: '✅',
    REPORT_EXPORT: '📊',
    CASE_CLOSE: '🏁',
    NOTE_ADD: '📝',
    ACTION_TAKE: '⚙️'
  };
  return icons[action] || '📌';
};
