// ==========================================================
// MPLADS INTELLIGENCE — Asset Verification System Data
// Comprehensive Asset Registry with GPS, Multi-Check Verification & AI Scores
// ==========================================================

export const assetVerificationStatuses = {
  VERIFIED: { label: 'Verified', color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)' },
  PENDING: { label: 'Pending Verification', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.15)' },
  SUSPICIOUS: { label: 'Suspicious', color: '#ef4444', bg: 'rgba(239, 68, 68, 0.15)' },
  FAILED: { label: 'Failed Verification', color: '#dc2626', bg: 'rgba(220, 38, 38, 0.2)' }
};

export const sampleAssetsData = [
  {
    id: 'AST-MP-JBP-001',
    assetName: 'Solar-Powered Multi-Utility Community Center',
    projectId: 'PRJ-MP-001',
    projectName: 'Sihora Rural Community Complex',
    category: 'Community Infrastructure',
    state: 'Madhya Pradesh',
    district: 'Jabalpur',
    projectLocation: 'Gram Panchayat Sihora, Tehsil Sihora, Jabalpur',
    gpsCoordinates: {
      lat: 23.4862,
      lng: 80.1124,
      accuracyMeters: 3.4,
      sanctionedLat: 23.4860,
      sanctionedLng: 80.1126
    },
    beforeImage: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?w=600&auto=format&fit=crop&q=60',
    afterImage: 'https://images.unsplash.com/photo-1541888946425-d0fbb180c5f5?w=600&auto=format&fit=crop&q=60',
    uploadDate: '01-Mar-2026',
    sanctionedAmountCr: 1.85,
    verificationScore: 98.5,
    verificationStatus: 'VERIFIED',
    assignedInspector: 'Er. R. S. Solanki (SDO, PWD)',
    checks: {
      gpsVerification: { passed: true, score: 99, details: 'Actual GPS location is 2.8m from sanctioned coordinates (tolerance: 50m).' },
      timestampVerification: { passed: true, score: 98, details: 'EXIF metadata confirms photo captured on 28-Feb-2026 during daylight inspection.' },
      documentVerification: { passed: true, score: 97, details: 'Utilization Certificate & Measurement Book MB-448 verified.' },
      photoAvailability: { passed: true, score: 100, details: '4 high-resolution multi-angle photos with verified compass direction.' },
      projectCompletionCheck: { passed: true, score: 98, details: '100% physical execution certified by Executive Engineer.' },
      aiVerificationScore: 98.5
    },
    aiFindings: 'AI Computer Vision model confirms completed civil roof structure, solar panels, and painted civic boundary with 98.5% confidence.'
  },

  {
    id: 'AST-MP-BPL-002',
    assetName: 'Overhead RCC Water Reservoir & Pumping Station',
    projectId: 'PRJ-MP-004',
    projectName: 'Kolar Ward-14 Drinking Water Supply Scheme',
    category: 'Drinking Water',
    state: 'Madhya Pradesh',
    district: 'Bhopal',
    projectLocation: 'Ward 14, Kolar Road, Bhopal',
    gpsCoordinates: {
      lat: 23.1685,
      lng: 77.4120,
      accuracyMeters: 148.0,
      sanctionedLat: 23.1950,
      sanctionedLng: 77.4420
    },
    beforeImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&auto=format&fit=crop&q=60',
    afterImage: 'https://images.unsplash.com/photo-1584467735815-f778f274e296?w=600&auto=format&fit=crop&q=60',
    uploadDate: '26-Feb-2026',
    sanctionedAmountCr: 2.10,
    verificationScore: 42.0,
    verificationStatus: 'SUSPICIOUS',
    assignedInspector: 'Shri Manoj Sharma (Bhopal Field Auditor)',
    checks: {
      gpsVerification: { passed: false, score: 35, details: 'GPS mismatch: uploaded image captured 3.4 km away from sanctioned Ward-14 site!' },
      timestampVerification: { passed: false, score: 45, details: 'EXIF timestamp indicates image was taken 8 months prior to contract award.' },
      documentVerification: { passed: true, score: 70, details: 'Provisional measurement sheet uploaded, but final sign-off missing.' },
      photoAvailability: { passed: true, score: 80, details: 'Single angle photo uploaded; missing reverse elevation view.' },
      projectCompletionCheck: { passed: false, score: 30, details: 'Physical work incomplete on ground despite 100% billing.' },
      aiVerificationScore: 42.0
    },
    aiFindings: 'CRITICAL ANOMALY: Image matches water reservoir from adjacent district (Indore Municipal Corp). High probability of recycled image submission.'
  },

  {
    id: 'AST-MP-JBP-003',
    assetName: 'Model Secondary School Smart Laboratory & Library Block',
    projectId: 'PRJ-MP-002',
    projectName: 'Patan Govt Higher Secondary School Upgradation',
    category: 'Education',
    state: 'Madhya Pradesh',
    district: 'Jabalpur',
    projectLocation: 'Govt School Campus, Patan, Jabalpur',
    gpsCoordinates: {
      lat: 23.2840,
      lng: 79.7421,
      accuracyMeters: 4.8,
      sanctionedLat: 23.2841,
      sanctionedLng: 79.7420
    },
    beforeImage: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&auto=format&fit=crop&q=60',
    afterImage: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600&auto=format&fit=crop&q=60',
    uploadDate: '03-Mar-2026',
    sanctionedAmountCr: 1.20,
    verificationScore: 88.0,
    verificationStatus: 'PENDING',
    assignedInspector: 'Smt. Kavita Verma (BDO Patan)',
    checks: {
      gpsVerification: { passed: true, score: 96, details: 'GPS matches school campus boundary within 5m.' },
      timestampVerification: { passed: true, score: 92, details: 'Timestamp within valid execution range.' },
      documentVerification: { passed: false, score: 65, details: 'Awaiting School Principal handover counter-signature.' },
      photoAvailability: { passed: true, score: 90, details: 'Internal lab benches & exterior photos verified.' },
      projectCompletionCheck: { passed: true, score: 90, details: 'Civil work completed, computer installation pending.' },
      aiVerificationScore: 88.0
    },
    aiFindings: 'Physical structure verified. Pending final utility connection and electrical load certificate before full sign-off.'
  },

  {
    id: 'AST-BR-PAT-004',
    assetName: 'High-Density Concrete Drainage System - Sector 9',
    projectId: 'PRJ-BR-003',
    projectName: 'Patna Urban Storm Water Channel',
    category: 'Sanitation',
    state: 'Bihar',
    district: 'Patna',
    projectLocation: 'Sector 9 Bypass, Patna',
    gpsCoordinates: {
      lat: 25.5941,
      lng: 85.1376,
      accuracyMeters: 620.0,
      sanctionedLat: 25.6120,
      sanctionedLng: 85.1850
    },
    beforeImage: 'https://images.unsplash.com/photo-1541888946425-d0fbb180c5f5?w=600&auto=format&fit=crop&q=60',
    afterImage: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?w=600&auto=format&fit=crop&q=60',
    uploadDate: '18-Feb-2026',
    sanctionedAmountCr: 2.80,
    verificationScore: 18.5,
    verificationStatus: 'FAILED',
    assignedInspector: 'Vigilance Inspection Cell',
    checks: {
      gpsVerification: { passed: false, score: 10, details: 'Geotag points to a dry agricultural field with no drainage channel.' },
      timestampVerification: { passed: false, score: 20, details: 'Exif metadata stripped / missing camera serial hash.' },
      documentVerification: { passed: false, score: 15, details: 'No physical measurement book entry recorded by municipal engineer.' },
      photoAvailability: { passed: false, score: 25, details: 'Stock internet photo submitted as proof of execution.' },
      projectCompletionCheck: { passed: false, score: 10, details: 'Field audit confirmed zero construction on designated alignment.' },
      aiVerificationScore: 18.5
    },
    aiFindings: 'FRAUD ALERT: AI reverse image search identified stock construction image. Case escalated to State Vigilance Bureau.'
  },

  {
    id: 'AST-UP-VAR-005',
    assetName: 'Rural High-Mast Solar Illumination Grid (12 Poles)',
    projectId: 'PRJ-UP-005',
    projectName: 'Varanasi Rural Night Safety Illumination',
    category: 'Rural Electrification',
    state: 'Uttar Pradesh',
    district: 'Varanasi',
    projectLocation: 'Sevapuri Block, Varanasi',
    gpsCoordinates: {
      lat: 25.3176,
      lng: 82.9739,
      accuracyMeters: 5.2,
      sanctionedLat: 25.3175,
      sanctionedLng: 82.9740
    },
    beforeImage: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=600&auto=format&fit=crop&q=60',
    afterImage: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&auto=format&fit=crop&q=60',
    uploadDate: '24-Feb-2026',
    sanctionedAmountCr: 0.95,
    verificationScore: 96.2,
    verificationStatus: 'VERIFIED',
    assignedInspector: 'District Project Officer (Varanasi)',
    checks: {
      gpsVerification: { passed: true, score: 98, details: 'All 12 pole GPS coordinates logged and verified within 4m of sanctioned map.' },
      timestampVerification: { passed: true, score: 95, details: 'Night illumination functional test photos certified with timestamp.' },
      documentVerification: { passed: true, score: 94, details: 'Vendor warranty agreement & Gram Pradhan certificate attached.' },
      photoAvailability: { passed: true, score: 98, details: 'Day and night operational photos available.' },
      projectCompletionCheck: { passed: true, score: 96, details: '100% poles energized and connected to battery bank.' },
      aiVerificationScore: 96.2
    },
    aiFindings: 'Verified complete physical installation. Luminosity and solar charging telemetry verified against local irradiance models.'
  },

  {
    id: 'AST-MH-NAG-006',
    assetName: 'Primary Health Care Sub-Center & Diagnostic Wing',
    projectId: 'PRJ-MH-006',
    projectName: 'Nagpur Rural Health Infrastructure',
    category: 'Healthcare',
    state: 'Maharashtra',
    district: 'Nagpur',
    projectLocation: 'Gram Panchayat Saoner, Nagpur',
    gpsCoordinates: {
      lat: 21.3850,
      lng: 78.9180,
      accuracyMeters: 6.0,
      sanctionedLat: 21.3852,
      sanctionedLng: 78.9178
    },
    beforeImage: 'https://images.unsplash.com/photo-1584467735815-f778f274e296?w=600&auto=format&fit=crop&q=60',
    afterImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&auto=format&fit=crop&q=60',
    uploadDate: '27-Feb-2026',
    sanctionedAmountCr: 2.40,
    verificationScore: 97.4,
    verificationStatus: 'VERIFIED',
    assignedInspector: 'District Health Officer (Nagpur)',
    checks: {
      gpsVerification: { passed: true, score: 99, details: 'Exact GPS match on designated public health parcel.' },
      timestampVerification: { passed: true, score: 96, details: 'Verified timeline matching contractor construction phases.' },
      documentVerification: { passed: true, score: 98, details: 'Biomedical waste clearance and occupancy certificate verified.' },
      photoAvailability: { passed: true, score: 97, details: 'Exterior building, examination room, and pharmacy geotags present.' },
      projectCompletionCheck: { passed: true, score: 97, details: 'Full civil and medical fixture handover completed.' },
      aiVerificationScore: 97.4
    },
    aiFindings: 'Full compliance verified. Medical facility ready for public outpatient services.'
  }
];

export function calculateAssetStats(assets = sampleAssetsData) {
  const total = assets.length;
  const verified = assets.filter((a) => a.verificationStatus === 'VERIFIED').length;
  const pending = assets.filter((a) => a.verificationStatus === 'PENDING').length;
  const suspicious = assets.filter((a) => a.verificationStatus === 'SUSPICIOUS').length;
  const failed = assets.filter((a) => a.verificationStatus === 'FAILED').length;

  return { total, verified, pending, suspicious, failed };
}
