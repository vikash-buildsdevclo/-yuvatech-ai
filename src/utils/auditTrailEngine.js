// ==========================================================
// MPLADS INTELLIGENCE — Central Audit Trail Logging Engine
// Tracks Who, What, When, Why, Entity Type, and Status Transitions
// ==========================================================

export const auditActions = [
  'LOGIN',
  'DATA_UPLOAD',
  'PROJECT_MODIFICATION',
  'RISK_STATUS_CHANGE',
  'ALERT_CREATION',
  'ALERT_ASSIGNMENT',
  'ALERT_RESOLVED',
  'CASE_CREATION',
  'OFFICER_ASSIGNMENT',
  'EVIDENCE_UPLOAD',
  'COMPLIANCE_STATUS_CHANGE',
  'REPORT_EXPORT',
  'CASE_CLOSURE',
  'INVESTIGATION_NOTE_ADDED',
  'STATUS_CHANGE'
];

export const auditRoles = [
  'District Authority',
  'District Officer',
  'District Monitoring Officer',
  'State Nodal Authority',
  'Ministry Official',
  'CAG Senior Auditor',
  'System AI Engine',
  'Field Vigilance Officer'
];

// Initial realistic audit log dataset
export const initialAuditLogs = [
  {
    id: 'AUD-LOG-1001',
    timestamp: '2026-09-05T10:30:00.000Z',
    timeFormatted: '10:30 AM',
    dateFormatted: '05 Sep 2026',
    actor: 'District Authority',
    actorRole: 'District Monitoring Officer',
    action: 'STATUS_CHANGE',
    actionTitle: 'Changed Project Status',
    entityType: 'Project',
    entityId: 'MP-BPL-2025-003',
    entityName: 'Bhopal Peripheral Bituminous Ring Road',
    previousValue: 'UNDER REVIEW',
    newValue: 'APPROVED',
    reason: 'Documents Verified & Geo-tag EXIF confirmed',
    details: 'Milestone physical progress report vetted and cleared by technical inspection board.',
    ipAddress: '10.24.88.19',
    severity: 'MEDIUM'
  },
  {
    id: 'AUD-LOG-1002',
    timestamp: '2026-09-05T09:15:00.000Z',
    timeFormatted: '09:15 AM',
    dateFormatted: '05 Sep 2026',
    actor: 'System AI Engine',
    actorRole: 'Automated Risk Engine',
    action: 'ALERT_CREATION',
    actionTitle: 'Generated Early Warning Alert',
    entityType: 'Alert',
    entityId: 'ALR-20250904-K9X',
    entityName: 'Bhopal Peripheral Bituminous Ring Road',
    previousValue: 'NORMAL',
    newValue: 'CRITICAL',
    reason: 'Monsoon waterlogging causing 75+ days delay and cost overrun risk',
    details: 'AI Neural Risk Model detected delay probability spike to 78/100.',
    ipAddress: '127.0.0.1 (Internal System)',
    severity: 'CRITICAL'
  },
  {
    id: 'AUD-LOG-1003',
    timestamp: '2026-09-04T16:45:00.000Z',
    timeFormatted: '04:45 PM',
    dateFormatted: '04 Sep 2026',
    actor: 'Rajesh Kumar Mishra',
    actorRole: 'District Officer',
    action: 'CASE_CREATION',
    actionTitle: 'Created Investigation Case',
    entityType: 'Case',
    entityId: 'CASE-20250901-A1B2C',
    entityName: 'Bhopal Peripheral Road Construction',
    previousValue: 'ALERT',
    newValue: 'CASE_OPENED',
    reason: 'Discrepancy between 60% payment and 20% physical progress',
    details: 'Formal inquiry initiated with priority CRITICAL and 7-day action deadline.',
    ipAddress: '10.24.89.44',
    severity: 'CRITICAL'
  },
  {
    id: 'AUD-LOG-1004',
    timestamp: '2026-09-04T14:20:00.000Z',
    timeFormatted: '02:20 PM',
    dateFormatted: '04 Sep 2026',
    actor: 'Priya Sharma',
    actorRole: 'District Officer',
    action: 'EVIDENCE_UPLOAD',
    actionTitle: 'Uploaded Forensic Evidence',
    entityType: 'Case',
    entityId: 'CASE-20250902-D4E5F',
    entityName: 'Jabalpur Science Innovation Lab',
    previousValue: '0 Files',
    newValue: 'quotation_comparison.xlsx',
    reason: 'Market rate discrepancy audit',
    details: 'Uploaded procurement bid analysis identifying 18% unit price deviation over GeM schedule.',
    ipAddress: '10.24.91.12',
    severity: 'HIGH'
  },
  {
    id: 'AUD-LOG-1005',
    timestamp: '2026-09-04T11:00:00.000Z',
    timeFormatted: '11:00 AM',
    dateFormatted: '04 Sep 2026',
    actor: 'Vikram Patel',
    actorRole: 'District Monitoring Officer',
    action: 'OFFICER_ASSIGNMENT',
    actionTitle: 'Assigned Lead Investigator',
    entityType: 'Case',
    entityId: 'CASE-20250820-G6H7I',
    entityName: 'Pune Solar Microgrid Installation',
    previousValue: 'UNASSIGNED',
    newValue: 'Vikram Patel (DMO)',
    reason: 'Duplicate work detection within 0.8 KM radius requires senior officer purview',
    details: 'Assigned lead investigator with immediate site visit mandate.',
    ipAddress: '10.24.90.31',
    severity: 'HIGH'
  },
  {
    id: 'AUD-LOG-1006',
    timestamp: '2026-09-03T17:30:00.000Z',
    timeFormatted: '05:30 PM',
    dateFormatted: '03 Sep 2026',
    actor: 'State Nodal Authority',
    actorRole: 'State Nodal Authority',
    action: 'COMPLIANCE_STATUS_CHANGE',
    actionTitle: 'Updated Statutory Compliance Flag',
    entityType: 'Compliance',
    entityId: 'MP-IND-2025-004',
    entityName: 'Indore Industrial Park Development',
    previousValue: 'COMPLIANT',
    newValue: 'NON_COMPLIANT',
    reason: 'Missing Environmental Clearance statutory certificate',
    details: 'Sanction disbursement locked until mandatory State Pollution Control Board clearance provided.',
    ipAddress: '10.12.0.4',
    severity: 'HIGH'
  },
  {
    id: 'AUD-LOG-1007',
    timestamp: '2026-09-03T15:10:00.000Z',
    timeFormatted: '03:10 PM',
    dateFormatted: '03 Sep 2026',
    actor: 'Ministry Official',
    actorRole: 'Ministry Administrator',
    action: 'REPORT_EXPORT',
    actionTitle: 'Exported Executive Audit Report',
    entityType: 'Report',
    entityId: 'REP-FY2526-Q2',
    entityName: 'National MPLADS Anomaly & Risk Dossier',
    previousValue: 'N/A',
    newValue: 'PDF/CSV Exported',
    reason: 'Parliamentary Committee Review Briefing',
    details: 'Generated and cryptographically downloaded full national compliance synthesis.',
    ipAddress: '10.10.1.20',
    severity: 'LOW'
  },
  {
    id: 'AUD-LOG-1008',
    timestamp: '2026-09-02T16:00:00.000Z',
    timeFormatted: '04:00 PM',
    dateFormatted: '02 Sep 2026',
    actor: 'Deepak Verma',
    actorRole: 'District Officer',
    action: 'CASE_CLOSURE',
    actionTitle: 'Closed Investigation Case',
    entityType: 'Case',
    entityId: 'CASE-20250818-M1N2O',
    entityName: 'Nagpur Regional Library',
    previousValue: 'UNDER_INVESTIGATION',
    newValue: 'CLOSED',
    reason: 'Expedited material delivery confirmed and schedule adjusted',
    details: 'All supplier milestones verified; resolution documented in 7 days.',
    ipAddress: '10.24.95.8',
    severity: 'LOW'
  },
  {
    id: 'AUD-LOG-1009',
    timestamp: '2026-09-02T10:00:00.000Z',
    timeFormatted: '10:00 AM',
    dateFormatted: '02 Sep 2026',
    actor: 'Ministry Administrator',
    actorRole: 'Ministry Administrator',
    action: 'LOGIN',
    actionTitle: 'Secure Portal Authentication',
    entityType: 'Session',
    entityId: 'AUTH-20260902-881',
    entityName: 'Executive Portal Session',
    previousValue: 'LOGGED_OUT',
    newValue: 'AUTHENTICATED_2FA',
    reason: 'Routine Administrative Session',
    details: 'Two-factor OTP authentication succeeded via NIC Government Gateway.',
    ipAddress: '10.10.1.20',
    severity: 'LOW'
  },
  {
    id: 'AUD-LOG-1010',
    timestamp: '2026-09-01T14:30:00.000Z',
    timeFormatted: '02:30 PM',
    dateFormatted: '01 Sep 2026',
    actor: 'MoSPI Central Division',
    actorRole: 'Data Hub Administrator',
    action: 'DATA_UPLOAD',
    actionTitle: 'Synchronized PFMS Central Ledger',
    entityType: 'Data Hub',
    entityId: 'PFMS-BATCH-2026-Q3',
    entityName: 'Public Financial Management System Feed',
    previousValue: '12,400 Records',
    newValue: '14,280 Records',
    reason: 'Quarterly Disbursement Reconciliation',
    details: 'Ingested 1,880 new project disbursement transactions across 28 states.',
    ipAddress: '10.10.2.14',
    severity: 'LOW'
  }
];

/**
 * Helper to generate a new structured audit entry
 */
export function createAuditLogEntry({
  actor = 'Ministry Administrator',
  actorRole = 'MPLADS Authority',
  action = 'STATUS_CHANGE',
  actionTitle = 'Action Performed',
  entityType = 'Case',
  entityId = '',
  entityName = '',
  previousValue = '',
  newValue = '',
  reason = 'User initiated action',
  details = '',
  severity = 'MEDIUM',
  ipAddress = '10.10.1.20 (User Session)'
}) {
  const now = new Date();
  const id = `AUD-LOG-${Date.now().toString().slice(-6)}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;
  
  return {
    id,
    timestamp: now.toISOString(),
    timeFormatted: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    dateFormatted: now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    actor,
    actorRole,
    action,
    actionTitle,
    entityType,
    entityId,
    entityName,
    previousValue,
    newValue,
    reason,
    details,
    severity,
    ipAddress
  };
}

/**
 * Filter audit logs based on search criteria
 */
export function filterAuditLogs(logs, {
  actor = 'ALL',
  action = 'ALL',
  entityType = 'ALL',
  severity = 'ALL',
  fromDate = null,
  toDate = null,
  searchTerm = ''
} = {}) {
  return logs.filter(log => {
    if (actor && actor !== 'ALL' && log.actor !== actor && log.actorRole !== actor) {
      return false;
    }
    if (action && action !== 'ALL' && log.action !== action) {
      return false;
    }
    if (entityType && entityType !== 'ALL' && log.entityType !== entityType) {
      return false;
    }
    if (severity && severity !== 'ALL' && log.severity !== severity) {
      return false;
    }
    if (fromDate) {
      const logDate = new Date(log.timestamp);
      const from = new Date(fromDate);
      if (logDate < from) return false;
    }
    if (toDate) {
      const logDate = new Date(log.timestamp);
      const to = new Date(toDate);
      to.setHours(23, 59, 59, 999);
      if (logDate > to) return false;
    }
    if (searchTerm && searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      const match = (
        (log.id && log.id.toLowerCase().includes(term)) ||
        (log.actor && log.actor.toLowerCase().includes(term)) ||
        (log.actionTitle && log.actionTitle.toLowerCase().includes(term)) ||
        (log.entityName && log.entityName.toLowerCase().includes(term)) ||
        (log.entityId && log.entityId.toLowerCase().includes(term)) ||
        (log.reason && log.reason.toLowerCase().includes(term)) ||
        (log.details && log.details.toLowerCase().includes(term))
      );
      if (!match) return false;
    }
    return true;
  });
}

/**
 * Download Audit Logs as CSV
 */
export function downloadAuditLogsCSV(logs) {
  const headers = ['Log ID', 'Date & Time', 'Actor', 'Role', 'Action', 'Entity Type', 'Entity ID', 'Entity Name', 'From', 'To', 'Reason', 'Details', 'Severity', 'IP Address'];
  const rows = logs.map(l => [
    l.id,
    `${l.dateFormatted} ${l.timeFormatted}`,
    l.actor,
    l.actorRole,
    l.actionTitle || l.action,
    l.entityType,
    l.entityId,
    l.entityName,
    l.previousValue,
    l.newValue,
    l.reason,
    l.details,
    l.severity,
    l.ipAddress
  ]);

  let csv = headers.map(h => `"${h}"`).join(',') + '\n';
  rows.forEach(r => {
    csv += r.map(c => `"${String(c || '').replace(/"/g, '""')}"`).join(',') + '\n';
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `MPLADS_Audit_Trail_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
