// Case Management System - Data Definitions and Sample Cases

// Case Categories
export const caseCategories = [
  'Payment Fraud',
  'Cost Overrun',
  'Duplicate Work',
  'Project Delay',
  'Compliance Violation',
  'Vendor Risk',
  'Asset Verification'
];

// Case Status Definitions
export const caseStatuses = {
  OPEN: {
    label: 'Open',
    color: '#ef4444',
    backgroundColor: '#fee2e2',
    description: 'Case recently created, awaiting investigation'
  },
  UNDER_INVESTIGATION: {
    label: 'Under Investigation',
    color: '#f97316',
    backgroundColor: '#ffedd5',
    description: 'Officer actively investigating the case'
  },
  WAITING_FOR_DOCUMENTS: {
    label: 'Waiting for Documents',
    color: '#eab308',
    backgroundColor: '#fef3c7',
    description: 'Awaiting additional evidence or documents'
  },
  ACTION_TAKEN: {
    label: 'Action Taken',
    color: '#3b82f6',
    backgroundColor: '#dbeafe',
    description: 'Corrective action has been initiated'
  },
  ESCALATED: {
    label: 'Escalated',
    color: '#8b5cf6',
    backgroundColor: '#ede9fe',
    description: 'Case escalated to higher authority'
  },
  CLOSED: {
    label: 'Closed',
    color: '#10b981',
    backgroundColor: '#d1fae5',
    description: 'Case investigation completed and resolved'
  }
};

// Priority Levels
export const casePriorities = {
  CRITICAL: { label: 'Critical', color: '#ef4444', value: 1 },
  HIGH: { label: 'High', color: '#f97316', value: 2 },
  MEDIUM: { label: 'Medium', color: '#eab308', value: 3 },
  LOW: { label: 'Low', color: '#10b981', value: 4 }
};

// Authority Levels
export const authorityLevels = [
  { level: 1, label: 'District Officer', code: 'DO' },
  { level: 2, label: 'District Monitoring Officer', code: 'DMO' },
  { level: 3, label: 'State Nodal Authority', code: 'SNA' },
  { level: 4, label: 'Ministry Official', code: 'MO' }
];

// Evidence Types
export const evidenceTypes = [
  'Document',
  'Image',
  'Geo Evidence',
  'Payment Record',
  'Inspection Note',
  'Video',
  'Audio',
  'Survey Report',
  'Compliance Report',
  'Other'
];

// Generate Case ID
export const generateCaseId = () => {
  const timestamp = Date.now().toString().slice(-8);
  const random = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `CASE-${timestamp}-${random}`;
};

// Sample Cases for Demo
export const sampleCases = [
  {
    id: 1,
    caseId: 'CASE-20250901-A1B2C',
    projectId: 'MP-BPL-2025-001',
    projectName: 'Bhopal Peripheral Road Construction',
    state: 'Madhya Pradesh',
    district: 'Bhopal',
    riskScore: 85,
    category: 'Payment Fraud',
    priority: 'CRITICAL',
    assignedOfficer: 'Rajesh Kumar Mishra',
    authorityLevel: 1,
    createdDate: '2025-09-01',
    actionDeadline: '2025-09-08',
    status: 'UNDER_INVESTIGATION',
    description: 'Payment released before work completion. Evidence suggests 60% payment for 20% work completed.',
    evidence: [
      {
        id: 'EV-001',
        type: 'Payment Record',
        fileName: 'payment_schedule_Q2.pdf',
        uploadedDate: '2025-09-02',
        uploadedBy: 'Rajesh Kumar Mishra',
        description: 'Payment disbursement records'
      },
      {
        id: 'EV-002',
        type: 'Image',
        fileName: 'site_inspection_sep2.jpg',
        uploadedDate: '2025-09-02',
        uploadedBy: 'Field Inspector',
        description: 'Site inspection showing incomplete work'
      }
    ],
    notes: [
      {
        id: 'NOTE-001',
        author: 'Rajesh Kumar Mishra',
        date: '2025-09-02',
        time: '10:30 AM',
        content: 'Initial review completed. Evidence suggests payment mismatch. Requesting additional documents from contractor.'
      },
      {
        id: 'NOTE-002',
        author: 'Rajesh Kumar Mishra',
        date: '2025-09-03',
        time: '2:15 PM',
        content: 'Contractor has provided revised payment schedule. Discrepancy appears intentional. Escalating to DMO level.'
      }
    ],
    investigationTimeline: [
      { date: '2025-09-01', time: '09:00 AM', event: 'Case Created', actor: 'System', details: 'Alert triggered from Early Warning System' },
      { date: '2025-09-01', time: '10:30 AM', event: 'Officer Assigned', actor: 'District Authority', details: 'Assigned to Rajesh Kumar Mishra' },
      { date: '2025-09-02', time: '08:00 AM', event: 'Investigation Started', actor: 'Rajesh Kumar Mishra', details: 'Initial site inspection and document review' },
      { date: '2025-09-02', time: '10:30 AM', event: 'Evidence Uploaded', actor: 'Rajesh Kumar Mishra', details: 'Payment records and site photos uploaded' },
      { date: '2025-09-03', time: '02:15 PM', event: 'Note Added', actor: 'Rajesh Kumar Mishra', details: 'Escalation recommended to DMO' }
    ],
    actionsTaken: [
      {
        id: 'ACTION-001',
        date: '2025-09-03',
        action: 'Payment Hold',
        description: 'Further payment disbursement held pending investigation',
        status: 'In Progress'
      }
    ],
    resolutionTime: null,
    sourceAlert: 'ALR-1630743600000-A1B2C'
  },
  {
    id: 2,
    caseId: 'CASE-20250902-D4E5F',
    projectId: 'MP-JBP-2025-002',
    projectName: 'Jabalpur Science Innovation Lab',
    state: 'Madhya Pradesh',
    district: 'Jabalpur',
    riskScore: 68,
    category: 'Cost Overrun',
    priority: 'HIGH',
    assignedOfficer: 'Priya Sharma',
    authorityLevel: 1,
    createdDate: '2025-09-02',
    actionDeadline: '2025-09-09',
    status: 'UNDER_INVESTIGATION',
    description: 'Material cost has increased by 18% beyond sanctioned amount. Investigating cause and legitimacy.',
    evidence: [
      {
        id: 'EV-003',
        type: 'Document',
        fileName: 'quotation_comparison.xlsx',
        uploadedDate: '2025-09-02',
        uploadedBy: 'Priya Sharma',
        description: 'Original vs current quotations'
      }
    ],
    notes: [
      {
        id: 'NOTE-003',
        author: 'Priya Sharma',
        date: '2025-09-02',
        time: '11:00 AM',
        content: 'Market rate analysis shows 8% increase is justified. Investigating remaining 10% discrepancy.'
      }
    ],
    investigationTimeline: [
      { date: '2025-09-02', time: '09:30 AM', event: 'Case Created', actor: 'System', details: 'Cost overrun detected' },
      { date: '2025-09-02', time: '10:00 AM', event: 'Officer Assigned', actor: 'District Authority', details: 'Assigned to Priya Sharma' },
      { date: '2025-09-02', time: '11:00 AM', event: 'Investigation Started', actor: 'Priya Sharma', details: 'Market rate analysis initiated' }
    ],
    actionsTaken: [],
    resolutionTime: null,
    sourceAlert: 'ALR-1630830000000-D4E5F'
  },
  {
    id: 3,
    caseId: 'CASE-20250820-G6H7I',
    projectId: 'MP-PUN-2025-003',
    projectName: 'Pune Solar Microgrid Installation',
    state: 'Madhya Pradesh',
    district: 'Pune',
    riskScore: 92,
    category: 'Duplicate Work',
    priority: 'CRITICAL',
    assignedOfficer: 'Vikram Patel',
    authorityLevel: 2,
    createdDate: '2025-08-20',
    actionDeadline: '2025-08-27',
    status: 'ACTION_TAKEN',
    description: 'Duplicate solar installation detected within 0.8 KM radius. Same vendor involvement suspected.',
    evidence: [
      {
        id: 'EV-005',
        type: 'Geo Evidence',
        fileName: 'satellite_map_overlay.png',
        uploadedDate: '2025-08-21',
        uploadedBy: 'Vikram Patel',
        description: 'Satellite imagery showing both locations'
      },
      {
        id: 'EV-006',
        type: 'Document',
        fileName: 'vendor_contracts.pdf',
        uploadedDate: '2025-08-22',
        uploadedBy: 'Vikram Patel',
        description: 'Contracts for both projects'
      }
    ],
    notes: [
      {
        id: 'NOTE-005',
        author: 'Vikram Patel',
        date: '2025-08-21',
        time: '09:00 AM',
        content: 'Geo-analysis confirms duplicate work. Both locations within 800m. Same equipment model ordered.'
      },
      {
        id: 'NOTE-006',
        author: 'Vikram Patel',
        date: '2025-08-24',
        time: '03:30 PM',
        content: 'Vendor meeting completed. Confirmed intentional duplication for cost efficiency. Recommended consolidation to single location.'
      }
    ],
    investigationTimeline: [
      { date: '2025-08-20', time: '10:00 AM', event: 'Case Created', actor: 'System', details: 'Duplicate work alert triggered' },
      { date: '2025-08-20', time: '11:00 AM', event: 'Officer Assigned', actor: 'DMO', details: 'Escalated to Vikram Patel (DMO)' },
      { date: '2025-08-21', time: '09:00 AM', event: 'Investigation Started', actor: 'Vikram Patel', details: 'Geo-analysis and vendor review' },
      { date: '2025-08-24', time: '03:30 PM', event: 'Vendor Meeting', actor: 'Vikram Patel', details: 'Clarification meeting held' },
      { date: '2025-08-25', time: '10:00 AM', event: 'Action Taken', actor: 'Vikram Patel', details: 'Consolidation order issued' }
    ],
    actionsTaken: [
      {
        id: 'ACTION-002',
        date: '2025-08-25',
        action: 'Work Consolidation',
        description: 'Vendor instructed to consolidate work to single optimal location',
        status: 'Completed'
      }
    ],
    resolutionTime: 5,
    sourceAlert: 'ALR-1629379200000-G6H7I'
  },
  {
    id: 4,
    caseId: 'CASE-20250915-J8K9L',
    projectId: 'MP-IND-2025-004',
    projectName: 'Indore Industrial Park Development',
    state: 'Madhya Pradesh',
    district: 'Indore',
    riskScore: 55,
    category: 'Compliance Violation',
    priority: 'MEDIUM',
    assignedOfficer: 'Arjun Singh',
    authorityLevel: 1,
    createdDate: '2025-09-15',
    actionDeadline: '2025-09-22',
    status: 'OPEN',
    description: 'Missing required environmental clearance documentation. Project proceeding without proper compliance.',
    evidence: [],
    notes: [],
    investigationTimeline: [
      { date: '2025-09-15', time: '02:00 PM', event: 'Case Created', actor: 'System', details: 'Compliance violation detected' },
      { date: '2025-09-15', time: '03:30 PM', event: 'Officer Assigned', actor: 'District Authority', details: 'Assigned to Arjun Singh' }
    ],
    actionsTaken: [],
    resolutionTime: null,
    sourceAlert: 'ALR-1631702400000-J8K9L'
  },
  {
    id: 5,
    caseId: 'CASE-20250818-M1N2O',
    projectId: 'MP-NRL-2025-005',
    projectName: 'Nagpur Regional Library',
    state: 'Madhya Pradesh',
    district: 'Nagpur',
    riskScore: 42,
    category: 'Project Delay',
    priority: 'MEDIUM',
    assignedOfficer: 'Deepak Verma',
    authorityLevel: 1,
    createdDate: '2025-08-18',
    actionDeadline: '2025-08-25',
    status: 'CLOSED',
    description: '35-day delay predicted due to material shortage. Investigation found supply chain disruption.',
    evidence: [
      {
        id: 'EV-010',
        type: 'Document',
        fileName: 'supplier_letter.pdf',
        uploadedDate: '2025-08-19',
        uploadedBy: 'Deepak Verma',
        description: 'Supplier confirmation of delivery delay'
      }
    ],
    notes: [
      {
        id: 'NOTE-010',
        author: 'Deepak Verma',
        date: '2025-08-19',
        time: '10:00 AM',
        content: 'Supplier confirmed 2-week delay in material availability. Mitigation: expedited shipping arranged.'
      },
      {
        id: 'NOTE-011',
        author: 'Deepak Verma',
        date: '2025-08-25',
        time: '04:00 PM',
        content: 'Issue resolved. Expedited materials arrived. Project timeline adjusted accordingly. Case closed.'
      }
    ],
    investigationTimeline: [
      { date: '2025-08-18', time: '08:00 AM', event: 'Case Created', actor: 'System', details: 'Delay risk detected' },
      { date: '2025-08-18', time: '09:00 AM', event: 'Officer Assigned', actor: 'District Authority', details: 'Assigned to Deepak Verma' },
      { date: '2025-08-19', time: '10:00 AM', event: 'Investigation Started', actor: 'Deepak Verma', details: 'Supplier contacted' },
      { date: '2025-08-20', time: '02:00 PM', event: 'Action Taken', actor: 'Deepak Verma', details: 'Expedited shipping arranged' },
      { date: '2025-08-25', time: '04:00 PM', event: 'Case Closed', actor: 'Deepak Verma', details: 'Issue resolved successfully' }
    ],
    actionsTaken: [
      {
        id: 'ACTION-003',
        date: '2025-08-20',
        action: 'Expedited Shipping',
        description: 'Arranged expedited shipping of critical materials',
        status: 'Completed'
      }
    ],
    resolutionTime: 7,
    sourceAlert: 'ALR-1629288000000-M1N2O'
  }
];

// Helper functions
export const getCaseStatusColor = (status) => {
  const statusObj = caseStatuses[status];
  return statusObj ? statusObj.color : '#6b7280';
};

export const getCaseStatusLabel = (status) => {
  const statusObj = caseStatuses[status];
  return statusObj ? statusObj.label : status;
};

export const getCaseStatusBackground = (status) => {
  const statusObj = caseStatuses[status];
  return statusObj ? statusObj.backgroundColor : '#f3f4f6';
};

export const getPriorityColor = (priority) => {
  const priorityObj = casePriorities[priority];
  return priorityObj ? priorityObj.color : '#6b7280';
};

export const getAuthorityLabel = (level) => {
  const authority = authorityLevels.find(a => a.level === level);
  return authority ? authority.label : 'Unknown';
};
