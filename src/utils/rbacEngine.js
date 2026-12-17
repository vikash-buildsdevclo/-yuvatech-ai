// ==========================================================
// MPLADS INTELLIGENCE — RBAC & Authority Hierarchy Engine
// 7 Government Roles, Visible Modules, Permissions & Data Scopes
// ==========================================================

export const ROLES = {
  MINISTRY: 'MINISTRY',
  STATE_NODAL_AUTHORITY: 'STATE_NODAL_AUTHORITY',
  DISTRICT_AUTHORITY: 'DISTRICT_AUTHORITY',
  MEMBER_OF_PARLIAMENT: 'MEMBER_OF_PARLIAMENT',
  AUDITOR: 'AUDITOR',
  IMPLEMENTING_AGENCY: 'IMPLEMENTING_AGENCY',
  SYSTEM_ADMIN: 'SYSTEM_ADMIN'
};

export const roleDefinitions = {
  [ROLES.MINISTRY]: {
    id: ROLES.MINISTRY,
    name: 'Ministry of Statistics & Programme Implementation',
    shortTitle: 'Ministry (MoSPI)',
    tier: 'Tier 1 • National Command Center',
    badge: 'National',
    badgeColor: '#6366f1',
    userInitials: 'MA',
    userName: 'Dr. Alok Verma, IAS',
    userRole: 'Ministry Administrator',
    department: 'MoSPI Central Monitoring Division',
    dataScope: 'All India (National)',
    description: 'National overview, central fund utilization, multi-state risk heatmaps, critical cases & national directives.',
    defaultRoute: '/',
    allowedRoutes: [
      '/',
      '/projects',
      '/geo-map',
      '/states',
      '/mp-intelligence',
      '/mp/:id',
      '/vendor-intelligence',
      '/vendors',
      '/fund-intelligence',
      '/funds',
      '/fraud-network',
      '/network',
      '/public-transparency',
      '/public',
      '/complaints',
      '/compare',
      '/risk-lab',
      '/fraud-radar',
      '/futurecast',
      '/compliance-center',
      '/asset-verification',
      '/early-warning',
      '/case-management',
      '/cases',
      '/audit-trail',
      '/audit',
      '/compliance',
      '/reports',
      '/data-hub',
      '/copilot',
      '/notifications'
    ],
    permissions: {
      canViewNational: true,
      canViewAllStates: true,
      canViewAllDistricts: true,
      canEscalateToMinistry: true,
      canCloseCase: true,
      canFreezeFunds: true,
      canExecuteAudit: true,
      canModifyGuidelines: true,
      canAccessXAI: true,
      canViewForensics: true
    }
  },

  [ROLES.STATE_NODAL_AUTHORITY]: {
    id: ROLES.STATE_NODAL_AUTHORITY,
    name: 'State Nodal Authority',
    shortTitle: 'State Authority (SNA)',
    tier: 'Tier 2 • State Secretariat',
    badge: 'State Nodal',
    badgeColor: '#3b82f6',
    userInitials: 'SA',
    userName: 'R. K. Meena, IAS',
    userRole: 'Principal Secretary (Planning)',
    department: 'State Planning & Nodal Cell (Madhya Pradesh)',
    dataScope: 'State of Madhya Pradesh (52 Districts)',
    stateScope: 'Madhya Pradesh',
    description: 'State-wide progress monitoring, inter-district comparison, escalated cases & statutory compliance.',
    defaultRoute: '/',
    allowedRoutes: [
      '/',
      '/projects',
      '/geo-map',
      '/states',
      '/mp-intelligence',
      '/mp/:id',
      '/vendor-intelligence',
      '/vendors',
      '/fund-intelligence',
      '/funds',
      '/fraud-network',
      '/network',
      '/public-transparency',
      '/public',
      '/compare',
      '/risk-lab',
      '/fraud-radar',
      '/futurecast',
      '/compliance-center',
      '/asset-verification',
      '/early-warning',
      '/case-management',
      '/cases',
      '/audit-trail',
      '/audit',
      '/compliance',
      '/reports',
      '/data-hub',
      '/copilot',
      '/notifications'
    ],
    permissions: {
      canViewNational: false,
      canViewAllStates: false,
      canViewAllDistricts: true, // within state
      canEscalateToMinistry: true,
      canCloseCase: true,
      canFreezeFunds: false,
      canExecuteAudit: true,
      canModifyGuidelines: false,
      canAccessXAI: true,
      canViewForensics: true
    }
  },

  [ROLES.DISTRICT_AUTHORITY]: {
    id: ROLES.DISTRICT_AUTHORITY,
    name: 'District Authority / District Magistrate',
    shortTitle: 'District Magistrate / Collector',
    tier: 'Tier 3 • District Administration',
    badge: 'District Magistrate',
    badgeColor: '#f97316',
    userInitials: 'DM',
    userName: 'Smt. Ananya Sen, IAS',
    userRole: 'District Magistrate & Collector',
    department: 'District Collectorate, Bhopal',
    dataScope: 'Bhopal District',
    stateScope: 'Madhya Pradesh',
    districtScope: 'Bhopal',
    description: 'Field inspection tracking, preliminary case investigation, local early warnings, officer task assignment & statutory sanctioning.',
    defaultRoute: '/',
    allowedRoutes: [
      '/',
      '/projects',
      '/geo-map',
      '/vendor-intelligence',
      '/vendors',
      '/fund-intelligence',
      '/funds',
      '/fraud-network',
      '/network',
      '/public-transparency',
      '/public',
      '/compliance-center',
      '/asset-verification',
      '/early-warning',
      '/case-management',
      '/cases',
      '/compliance',
      '/reports',
      '/copilot',
      '/notifications'
    ],
    permissions: {
      canViewNational: false,
      canViewAllStates: false,
      canViewAllDistricts: false,
      canEscalateToMinistry: false,
      canEscalateToState: true,
      canAssignOfficers: true,
      canUploadEvidence: true,
      canCloseCase: true,
      canFreezeFunds: false,
      canAccessXAI: true,
      canViewForensics: true
    }
  },

  [ROLES.MEMBER_OF_PARLIAMENT]: {
    id: ROLES.MEMBER_OF_PARLIAMENT,
    name: 'Member of Parliament (Lok Sabha / Rajya Sabha)',
    shortTitle: 'Member of Parliament (MP)',
    tier: 'Parliamentary Representative',
    badge: 'Member of Parliament',
    badgeColor: '#10b981',
    userInitials: 'MP',
    userName: 'Shri Ashish Dubey, MP',
    userRole: 'Lok Sabha Representative (Jabalpur)',
    department: 'Parliament of India (18th Lok Sabha)',
    dataScope: 'Jabalpur Parliamentary Constituency',
    stateScope: 'Madhya Pradesh',
    districtScope: 'Jabalpur',
    mpNameScope: 'Ashish Dubey',
    description: 'Constituency project tracker, fund utilization pacing, citizen benefit metrics, risk alerts & recommendation pipeline.',
    defaultRoute: '/',
    allowedRoutes: [
      '/',
      '/projects',
      '/geo-map',
      '/mp-intelligence',
      '/mp/:id',
      '/vendor-intelligence',
      '/vendors',
      '/fund-intelligence',
      '/funds',
      '/public-transparency',
      '/public',
      '/asset-verification',
      '/early-warning',
      '/reports',
      '/copilot',
      '/notifications'
    ],
    permissions: {
      canViewNational: false,
      canViewAllStates: false,
      canViewAllDistricts: false,
      canViewOwnConstituency: true,
      canRecommendWorks: true,
      canViewFundUtilization: true,
      canViewAlerts: true,
      canAccessXAI: false,
      canViewForensics: false
    }
  },

  [ROLES.AUDITOR]: {
    id: ROLES.AUDITOR,
    name: 'Comptroller & Auditor General / Senior Vigilance Auditor',
    shortTitle: 'Statutory & Forensic Auditor',
    tier: 'Statutory Oversight & Vigilance',
    badge: 'CAG Auditor',
    badgeColor: '#dc2626',
    userInitials: 'CA',
    userName: 'R. K. Varma, IA&AS',
    userRole: 'Principal Director of Audit (Central)',
    department: 'Office of the Comptroller & Auditor General of India',
    dataScope: 'All India Audit Sampling & Forensic Records',
    description: 'Independent forensic audit, tamper-evident audit trails, anomaly detection, price escalation investigation & compliance reporting.',
    defaultRoute: '/',
    allowedRoutes: [
      '/',
      '/projects',
      '/geo-map',
      '/vendor-intelligence',
      '/vendors',
      '/fund-intelligence',
      '/funds',
      '/fraud-network',
      '/network',
      '/public-transparency',
      '/public',
      '/fraud-radar',
      '/risk-lab',
      '/compliance-center',
      '/asset-verification',
      '/case-management',
      '/cases',
      '/audit-trail',
      '/audit',
      '/compliance',
      '/reports',
      '/data-hub',
      '/copilot',
      '/notifications'
    ],
    permissions: {
      canViewNational: true,
      canViewAllStates: true,
      canViewForensics: true,
      canViewAuditTrail: true,
      canUploadEvidence: true,
      canGenerateAuditReport: true,
      canAccessXAI: true,
      canFreezeFunds: false
    }
  },

  [ROLES.IMPLEMENTING_AGENCY]: {
    id: ROLES.IMPLEMENTING_AGENCY,
    name: 'Executing & Implementing Agency / Public Works Division',
    shortTitle: 'Implementing Agency',
    tier: 'Execution & Ground Contracting',
    badge: 'Executing Agency',
    badgeColor: '#0ea5e9',
    userInitials: 'IA',
    userName: 'Er. Sandeep Joshi',
    userRole: 'Executive Engineer (Civil & Works)',
    department: 'MP Rural Road Development Authority (MPRRDA)',
    dataScope: 'Assigned Works & Active Construction Packages',
    stateScope: 'Madhya Pradesh',
    description: 'Milestone progress reporting, site measurement book (MB) updates, physical inspection photo upload & voucher submissions.',
    defaultRoute: '/',
    allowedRoutes: [
      '/',
      '/projects',
      '/geo-map',
      '/vendor-intelligence',
      '/vendors',
      '/fund-intelligence',
      '/funds',
      '/public-transparency',
      '/public',
      '/asset-verification',
      '/reports',
      '/copilot',
      '/notifications'
    ],
    permissions: {
      canViewNational: false,
      canViewAllStates: false,
      canViewForensics: false,
      canViewSensitiveInvestigations: false,
      canUpdateMilestones: true,
      canUploadSitePhotos: true,
      canSubmitMeasurementBook: true
    }
  },

  [ROLES.SYSTEM_ADMIN]: {
    id: ROLES.SYSTEM_ADMIN,
    name: 'National Informatics Centre / Super Administrator',
    shortTitle: 'System Administrator (NIC)',
    tier: 'Tier 0 • Full Platform Architecture',
    badge: 'Super Admin',
    badgeColor: '#e11d48',
    userInitials: 'SA',
    userName: 'Chief Systems Architect',
    userRole: 'NIC MPLADS Technical Director',
    department: 'National Informatics Centre (NIC HQ, New Delhi)',
    dataScope: 'Unrestricted Global Superuser',
    description: 'Unrestricted global access, database telemetry, role authorization, security policy engine & AI model configuration.',
    defaultRoute: '/',
    allowedRoutes: [
      '/',
      '/projects',
      '/geo-map',
      '/states',
      '/mp-intelligence',
      '/mp/:id',
      '/vendor-intelligence',
      '/vendors',
      '/fund-intelligence',
      '/funds',
      '/fraud-network',
      '/network',
      '/public-transparency',
      '/public',
      '/complaints',
      '/compare',
      '/risk-lab',
      '/fraud-radar',
      '/futurecast',
      '/compliance-center',
      '/asset-verification',
      '/early-warning',
      '/case-management',
      '/cases',
      '/audit-trail',
      '/audit',
      '/compliance',
      '/reports',
      '/data-hub',
      '/copilot',
      '/notifications'
    ],
    permissions: {
      canViewNational: true,
      canViewAllStates: true,
      canViewAllDistricts: true,
      canEscalateToMinistry: true,
      canCloseCase: true,
      canFreezeFunds: true,
      canExecuteAudit: true,
      canModifyGuidelines: true,
      canAccessXAI: true,
      canViewForensics: true,
      isSuperAdmin: true
    }
  }
};

/**
 * Check whether a role has permission to access a specific path
 */
export function isRouteAllowedForRole(path, roleKey) {
  const role = roleDefinitions[roleKey] || roleDefinitions[ROLES.MINISTRY];
  if (role.permissions.isSuperAdmin) return true;

  // Normalize path
  const cleanPath = path.split('?')[0].replace(/\/$/, '') || '/';

  return role.allowedRoutes.some((allowed) => {
    if (allowed === cleanPath) return true;
    if (allowed.includes(':')) {
      const regexStr = '^' + allowed.replace(/:[a-zA-Z0-9_-]+/g, '[a-zA-Z0-9_-]+') + '$';
      return new RegExp(regexStr).test(cleanPath);
    }
    return false;
  });
}

/**
 * Filter project data based on the active role's jurisdiction
 */
export function filterProjectsForRole(projects, roleKey) {
  const role = roleDefinitions[roleKey] || roleDefinitions[ROLES.MINISTRY];

  if (roleKey === ROLES.MINISTRY || roleKey === ROLES.AUDITOR || roleKey === ROLES.SYSTEM_ADMIN) {
    return projects;
  }

  if (roleKey === ROLES.STATE_NODAL_AUTHORITY) {
    const st = role.stateScope || 'Madhya Pradesh';
    return projects.filter((p) => p.state === st);
  }

  if (roleKey === ROLES.DISTRICT_AUTHORITY) {
    const dist = role.districtScope || 'Bhopal';
    return projects.filter((p) => p.district === dist || (p.state === (role.stateScope || 'Madhya Pradesh') && p.district?.toLowerCase()?.includes('bhopal')));
  }

  if (roleKey === ROLES.MEMBER_OF_PARLIAMENT) {
    const mpName = role.mpNameScope || 'Ashish Dubey';
    const dist = role.districtScope || 'Jabalpur';
    return projects.filter((p) => p.mpName?.includes('Dubey') || p.district === dist);
  }

  if (roleKey === ROLES.IMPLEMENTING_AGENCY) {
    // Assigned vendor or regional civil projects
    return projects.filter((p) => p.district === 'Bhopal' || p.district === 'Jabalpur' || p.vendor?.includes('Infra') || p.vendor?.includes('Pvt'));
  }

  return projects;
}

/**
 * Filter cases based on the active role's jurisdiction
 */
export function filterCasesForRole(cases, roleKey) {
  const role = roleDefinitions[roleKey] || roleDefinitions[ROLES.MINISTRY];

  if (roleKey === ROLES.MINISTRY || roleKey === ROLES.SYSTEM_ADMIN || roleKey === ROLES.AUDITOR) {
    return cases;
  }

  if (roleKey === ROLES.STATE_NODAL_AUTHORITY) {
    return cases.filter((c) => c.state === (role.stateScope || 'Madhya Pradesh'));
  }

  if (roleKey === ROLES.DISTRICT_AUTHORITY) {
    return cases.filter((c) => c.district === (role.districtScope || 'Bhopal'));
  }

  if (roleKey === ROLES.MEMBER_OF_PARLIAMENT) {
    return cases.filter((c) => c.district === (role.districtScope || 'Jabalpur'));
  }

  if (roleKey === ROLES.IMPLEMENTING_AGENCY) {
    // Restricted from seeing confidential fraud inquiries
    return cases.filter((c) => c.category === 'Project Delay' || c.category === 'Asset Verification');
  }

  return cases;
}
