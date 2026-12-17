// ==========================================================
// Master Complaints Dataset & LocalStorage Persistence Manager
// Minimum 20 Realistic Domain Complaints
// ==========================================================

export const initialComplaintsList = [
  {
    id: 'CMP-2026-00101',
    title: 'Varanasi Ward 12 Unit Cost Escalation & Unsanctioned Variations',
    category: 'Fund Misuse',
    state: 'Uttar Pradesh',
    district: 'Varanasi',
    project: 'Varanasi Ghats Comprehensive Heritage Illumination',
    priority: 'Critical',
    status: 'Investigation',
    date: '2026-02-28',
    isAnonymous: false,
    complainantName: 'Rameshwar Jha (RTI Activist)',
    description: 'Electrical cabling rates billed at 34% premium over standard district schedule of rates (DSR) without nodal engineer pre-approval.',
    evidenceFiles: ['audit_variation_memo.pdf', 'gem_price_comparison.png'],
    investigationNotes: 'State Vigilance Cell dispatched notice to municipal contractor. Escrow payout of ₹37 L held in escrow.',
    timeline: [
      { date: '2026-02-28', action: 'Complaint Submitted by Citizen' },
      { date: '2026-03-01', action: 'AI Heuristic Scored 94/100 Anomaly' },
      { date: '2026-03-02', action: 'Transferred to State Vigilance Officer' }
    ]
  },
  {
    id: 'CMP-2026-00102',
    title: 'Pune Rural Cold Storage Pack-House 6-Month Execution Standstill',
    category: 'Delay',
    state: 'Maharashtra',
    district: 'Pune',
    project: 'Pune Agrarian Belt Solar Cold Storage',
    priority: 'High',
    status: 'Under Review',
    date: '2026-03-01',
    isAnonymous: true,
    complainantName: 'Anonymous Citizen',
    description: 'Contractor abandoned structural erection 5 months ago after taking 40% advance payment. Farmers facing produce decay.',
    evidenceFiles: ['site_stoppage_photo.jpg'],
    investigationNotes: 'Site inspection scheduled by District Planning Officer for next Tuesday.',
    timeline: [
      { date: '2026-03-01', action: 'Complaint Submitted via Web Portal' },
      { date: '2026-03-02', action: 'Under Administrative Review by DPO' }
    ]
  },
  {
    id: 'CMP-2026-00103',
    title: 'Duplicate Resurfacing Tender Sanction in Bengaluru South Ward 88',
    category: 'Duplicate Work',
    state: 'Karnataka',
    district: 'Bengaluru Urban',
    project: 'Asphalt Concrete Ring Road Linking Tribal Hamlets',
    priority: 'Critical',
    status: 'Investigation',
    date: '2026-02-24',
    isAnonymous: false,
    complainantName: 'K. Venkatesh (Civic Watch)',
    description: 'Same 2.4 km stretch resurfaced under state PWD grant in Nov 2025 is now double-billed under MPLADS work order #KA-2025-88.',
    evidenceFiles: ['pwd_sanction_copy.pdf', 'mplads_geo_overlap_map.png'],
    investigationNotes: 'CVC vigilance portal registered cross-scheme duplicate alert.',
    timeline: [
      { date: '2026-02-24', action: 'Complaint Registered' },
      { date: '2026-02-26', action: 'Geospatial Overlap Confirmed (82% Match)' }
    ]
  },
  {
    id: 'CMP-2026-00104',
    title: 'Substandard Concrete Mix in Banda Naraini Check Dam Construction',
    category: 'Quality Issue',
    state: 'Uttar Pradesh',
    district: 'Banda',
    project: 'Bundelkhand Drought-Proof Deep Tube-Well Pipeline',
    priority: 'High',
    status: 'Under Review',
    date: '2026-02-18',
    isAnonymous: false,
    complainantName: 'Gram Panchayat Sarpanch',
    description: 'Plinth concrete crumbled after first rain. Rebar gauge used is 8mm instead of mandatory 12mm structural specification.',
    evidenceFiles: ['cracked_concrete_evidence.jpg', 'lab_core_test.pdf'],
    investigationNotes: 'Third-party quality core sample dispatched to IIT Kanpur engineering lab.',
    timeline: [
      { date: '2026-02-18', action: 'Complaint Logged' },
      { date: '2026-02-20', action: 'Core Samples Extracted for Testing' }
    ]
  },
  {
    id: 'CMP-2026-00105',
    title: 'Bhopal Hospital ICU Medical Gas Pipeline Tender Bribery Suspicion',
    category: 'Corruption Suspicion',
    state: 'Madhya Pradesh',
    district: 'Bhopal',
    project: 'Bhopal Peripheral Bituminous Ring Road',
    priority: 'Critical',
    status: 'Investigation',
    date: '2026-02-12',
    isAnonymous: true,
    complainantName: 'Whistleblower Officer',
    description: 'Single-vendor cartelization. Tender terms modified 48 hours before closing to eliminate all competitors except favored firm.',
    evidenceFiles: ['corrigendum_timeline_proof.pdf'],
    investigationNotes: 'Anti-Corruption Bureau preliminary enquiry initiated under Prevention of Corruption Act.',
    timeline: [
      { date: '2026-02-12', action: 'Encrypted Whistleblower Report Received' },
      { date: '2026-02-15', action: 'Sent to MoSPI Chief Vigilance Officer' }
    ]
  },
  {
    id: 'CMP-2026-00106',
    title: 'Indore RO Drinking Water Kiosk Offline & Power Disconnected',
    category: 'Project Related',
    state: 'Madhya Pradesh',
    district: 'Indore',
    project: 'Indore Municipal Automated Solar RO Piped Water',
    priority: 'Medium',
    status: 'Resolved',
    date: '2026-01-20',
    isAnonymous: false,
    complainantName: 'Sunita Chouhan',
    description: 'RFID water dispensing unit inactive in Depalpur ward due to inverter battery failure.',
    evidenceFiles: ['kiosk_error_screen.jpg'],
    investigationNotes: 'Vendor replaced solar inverter batteries. Kiosk back online and dispensing 8,000 L/day.',
    timeline: [
      { date: '2026-01-20', action: 'Complaint Logged' },
      { date: '2026-01-22', action: 'Battery Replacement Authorized' },
      { date: '2026-01-24', action: 'Resolved and Verified by Municipal Engineer' }
    ]
  },
  {
    id: 'CMP-2026-00107',
    title: 'Jabalpur High School Robotics Lab Locked Without Student Access',
    category: 'Quality Issue',
    state: 'Madhya Pradesh',
    district: 'Jabalpur',
    project: 'Smart Science & AI Innovation Labs in 8 Schools',
    priority: 'Medium',
    status: 'Resolved',
    date: '2026-01-15',
    isAnonymous: false,
    complainantName: 'Parent Teacher Association',
    description: 'Hardware installed 3 months ago but school principal refused student entry citing lack of certified instructor.',
    evidenceFiles: ['lab_gate_notice.jpg'],
    investigationNotes: 'District Education Officer deputed 2 STEM trainers. Labs now running 4 periods daily.',
    timeline: [
      { date: '2026-01-15', action: 'Complaint Received' },
      { date: '2026-01-18', action: 'DEO Inspection Order' },
      { date: '2026-01-21', action: 'Trainers Deputed & Case Closed' }
    ]
  },
  {
    id: 'CMP-2026-00108',
    title: 'Gwalior Bio-Toilet Effluent Overflowing into Heritage Drain',
    category: 'Quality Issue',
    state: 'Madhya Pradesh',
    district: 'Gwalior',
    project: 'Gwalior Fort Heritage Zone Public Sanitation',
    priority: 'High',
    status: 'Under Review',
    date: '2026-02-22',
    isAnonymous: false,
    complainantName: 'Heritage Walk Guild',
    description: 'Bio-digester microbial inoculum not charged, leading to foul odor and wastewater leakage.',
    evidenceFiles: ['effluent_spill.jpg'],
    investigationNotes: 'Contractor ordered to evacuate tank and re-inoculate bio-culture within 48 hours.',
    timeline: [
      { date: '2026-02-22', action: 'Complaint Lodged' },
      { date: '2026-02-23', action: 'Notice Issued to GreenClean BioSolutions' }
    ]
  },
  {
    id: 'CMP-2026-00109',
    title: 'Coimbatore Dialysis Center Charging Unauthorized Registration Fees',
    category: 'Payment Issue',
    state: 'Tamil Nadu',
    district: 'Coimbatore',
    project: 'Coimbatore South Dialysis Center',
    priority: 'Critical',
    status: 'Investigation',
    date: '2026-02-14',
    isAnonymous: false,
    complainantName: 'M. Selvaraj (Patient Beneficiary)',
    description: 'Hospital reception demanded ₹500 per session despite MPLADS charter declaring service 100% free for BPL cardholders.',
    evidenceFiles: ['illegal_fee_receipt.jpg'],
    investigationNotes: 'Hospital superintendent suspended registration clerk; show cause notice served to trust.',
    timeline: [
      { date: '2026-02-14', action: 'Complaint Submitted' },
      { date: '2026-02-16', action: 'Hospital Inquiry Initiated' }
    ]
  },
  {
    id: 'CMP-2026-00110',
    title: 'Nagpur High School Smart Board Displays Not Installed Despite Full Payment',
    category: 'Fund Misuse',
    state: 'Maharashtra',
    district: 'Nagpur',
    project: 'Nagpur Rural Model High School Wing',
    priority: 'High',
    status: 'Under Review',
    date: '2026-02-08',
    isAnonymous: false,
    complainantName: 'School Headmaster',
    description: 'Vendor received 100% payment clearance but 4 interactive touchscreens remain uninstalled in warehouse.',
    evidenceFiles: ['payment_vs_delivery_challan.pdf'],
    investigationNotes: 'Vendor promised on-site installation by end of week under threat of bank guarantee forfeiture.',
    timeline: [
      { date: '2026-02-08', action: 'Complaint Lodged' },
      { date: '2026-02-11', action: 'Notice to Vendor' }
    ]
  },
  {
    id: 'CMP-2026-00111',
    title: 'Ahmedabad East Drone Training Lab Closed During Working Hours',
    category: 'Project Related',
    state: 'Gujarat',
    district: 'Ahmedabad',
    project: 'Ahmedabad East Technical Training & Drone Center',
    priority: 'Low',
    status: 'Closed',
    date: '2026-01-10',
    isAnonymous: false,
    complainantName: 'Student Union Rep',
    description: 'Lab locked on two consecutive Saturdays during scheduled practical exam window.',
    evidenceFiles: ['logbook_photo.jpg'],
    investigationNotes: 'Class schedule rescheduled. Principal issued warning to lab assistant.',
    timeline: [
      { date: '2026-01-10', action: 'Complaint Registered' },
      { date: '2026-01-12', action: 'Resolved and Closed' }
    ]
  },
  {
    id: 'CMP-2026-00112',
    title: 'Gaya Buddhist Tourist Walkway Granite Tiles Cracking Under Light Load',
    category: 'Quality Issue',
    state: 'Bihar',
    district: 'Gaya',
    project: 'Bodh Gaya Buddhist Heritage Circuit Pedestrian Plazas',
    priority: 'Medium',
    status: 'Under Review',
    date: '2026-02-19',
    isAnonymous: false,
    complainantName: 'Local Traders Association',
    description: 'Granite thickness delivered was 15mm instead of 30mm heavy-traffic rated paving stones.',
    evidenceFiles: ['caliper_measurement_photo.jpg'],
    investigationNotes: 'PWD engineering team inspecting pavement thickness.',
    timeline: [
      { date: '2026-02-19', action: 'Complaint Received' },
      { date: '2026-02-22', action: 'Inspection Underway' }
    ]
  },
  {
    id: 'CMP-2026-00113',
    title: 'Shimla Apple Cableway Tower 2 Foundation Landslide Vulnerability',
    category: 'Quality Issue',
    state: 'Himachal Pradesh',
    district: 'Shimla',
    project: 'Shimla Hill Apple Orchard Solar Ropeway',
    priority: 'Critical',
    status: 'Under Review',
    date: '2026-02-27',
    isAnonymous: false,
    complainantName: 'Geological Society Member',
    description: 'Tower 2 erected on active loose shale slope without reinforced concrete retaining breast-wall.',
    evidenceFiles: ['slope_fissure_geotag.jpg'],
    investigationNotes: 'Structural engineer ordered temporary halt of cable tensioning until retaining wall is cast.',
    timeline: [
      { date: '2026-02-27', action: 'Complaint Submitted' },
      { date: '2026-02-28', action: 'Emergency Stop-Work Order Dispatched' }
    ]
  },
  {
    id: 'CMP-2026-00114',
    title: 'Ranchi Tribal Science Lab Chemicals Past Expiry Date',
    category: 'Quality Issue',
    state: 'Jharkhand',
    district: 'Ranchi',
    project: 'Ranchi Tribal High School Science Laboratories',
    priority: 'High',
    status: 'Submitted',
    date: '2026-03-02',
    isAnonymous: false,
    complainantName: 'Chemistry Teacher',
    description: 'Delivered laboratory reagent bottles had 2023 manufacturing dates with crystallized sediments.',
    evidenceFiles: ['expired_bottles_batch.jpg'],
    investigationNotes: 'Awaiting review by District Nodal Officer.',
    timeline: [
      { date: '2026-03-02', action: 'Complaint Submitted' }
    ]
  },
  {
    id: 'CMP-2026-00115',
    title: 'Kochi Solar Boat Battery Pack Smurfing & Sub-Contractor Fraud',
    category: 'Corruption Suspicion',
    state: 'Kerala',
    district: 'Ernakulam',
    project: 'Kochi Backwaters Solar Electric Passenger Ferries',
    priority: 'High',
    status: 'Submitted',
    date: '2026-03-03',
    isAnonymous: true,
    complainantName: 'Anonymous Citizen',
    description: 'Sub-contractor supplied refurbished second-life lithium cells instead of Grade-A prismatic LFP cells.',
    evidenceFiles: ['battery_serial_audit.pdf'],
    investigationNotes: 'Automated AI battery diagnostic report requested.',
    timeline: [
      { date: '2026-03-03', action: 'Complaint Lodged' }
    ]
  },
  {
    id: 'CMP-2026-00116',
    title: 'Gurugram Women Skill Center Delayed Stipend Payments',
    category: 'Payment Issue',
    state: 'Haryana',
    district: 'Gurugram',
    project: 'Gurugram Rural Model Women Skill Development',
    priority: 'Medium',
    status: 'Resolved',
    date: '2026-01-28',
    isAnonymous: false,
    complainantName: 'Pooja Yadav',
    description: 'Trainee transport allowance of ₹1,500/month not credited for December cohort.',
    evidenceFiles: ['bank_passbook_statement.pdf'],
    investigationNotes: 'Direct Benefit Transfer (DBT) batch cleared through PFMS nodal portal.',
    timeline: [
      { date: '2026-01-28', action: 'Complaint Registered' },
      { date: '2026-02-02', action: 'DBT Payment Disbursed & Resolved' }
    ]
  },
  {
    id: 'CMP-2026-00117',
    title: 'Kurnool Agricultural Borewell Submersible Motor Burnt Out',
    category: 'Quality Issue',
    state: 'Andhra Pradesh',
    district: 'Kurnool',
    project: 'Kurnool Rayalaseema Deep Solar Borewell',
    priority: 'Medium',
    status: 'Under Review',
    date: '2026-02-25',
    isAnonymous: false,
    complainantName: 'Farmer Cooperative Group',
    description: '5 HP motor burned out within 14 days of commissioning due to substandard copper coil winding.',
    evidenceFiles: ['motor_burnt_coil.jpg'],
    investigationNotes: 'Vendor contacted for warranty replacement under 3-year AMC terms.',
    timeline: [
      { date: '2026-02-25', action: 'Complaint Received' }
    ]
  },
  {
    id: 'CMP-2026-00118',
    title: 'Sangrur Straw Baler Machine Delivered Without Tractor Hitch Adapter',
    category: 'Project Related',
    state: 'Punjab',
    district: 'Sangrur',
    project: 'Sangrur Rural Anti-Stubble Burning Biomass',
    priority: 'Low',
    status: 'Resolved',
    date: '2026-01-18',
    isAnonymous: false,
    complainantName: 'Sunam Farmer Union',
    description: 'Baler machinery missing PTO shaft and hydraulic hitch pins.',
    evidenceFiles: ['missing_parts_checklist.pdf'],
    investigationNotes: 'Manufacturer dispatched technician with missing components.',
    timeline: [
      { date: '2026-01-18', action: 'Complaint Logged' },
      { date: '2026-01-22', action: 'Parts Installed & Tested' }
    ]
  },
  {
    id: 'CMP-2026-00119',
    title: 'Sambalpur Handloom Solar Shed Roof Sheeting Leaks During Rains',
    category: 'Quality Issue',
    state: 'Odisha',
    district: 'Sambalpur',
    project: 'Sambalpur Handloom Weavers Solar Common Facility',
    priority: 'Medium',
    status: 'Resolved',
    date: '2026-01-25',
    isAnonymous: false,
    complainantName: 'Weavers Guild President',
    description: 'Corrugated roof sheet overlap missing silicone sealant, causing rainwater drops on jacquard looms.',
    evidenceFiles: ['roof_leak_video_screenshot.jpg'],
    investigationNotes: 'Roof flashing resealed and certified watertight.',
    timeline: [
      { date: '2026-01-25', action: 'Complaint Submitted' },
      { date: '2026-01-29', action: 'Repairs Completed' }
    ]
  },
  {
    id: 'CMP-2026-00120',
    title: 'Guwahati Elevated Flood Shelter Solar Inverter Stolen',
    category: 'Project Related',
    state: 'Assam',
    district: 'Kamrup',
    project: 'Brahmaputra Flood-Resilient Elevated Flood Relief Center',
    priority: 'High',
    status: 'Under Review',
    date: '2026-02-26',
    isAnonymous: false,
    complainantName: 'Village Defense Party',
    description: 'Perimeter fence lacked lock; solar hybrid inverter stolen during nighttime.',
    evidenceFiles: ['fir_copy_police.pdf'],
    investigationNotes: 'Police FIR lodged. Contractor installing steel security cage and CCTV camera.',
    timeline: [
      { date: '2026-02-26', action: 'Complaint & Police FIR Submitted' }
    ]
  }
];

// LocalStorage Helper for Complaints
const STORAGE_KEY = 'mplads_complaints_v1';

export function getStoredComplaints() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) return JSON.parse(data);
  } catch (e) {
    console.error('Failed to load complaints from local storage', e);
  }
  return initialComplaintsList;
}

export function saveComplaint(complaint) {
  const current = getStoredComplaints();
  const updated = [complaint, ...current];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save complaint', e);
  }
  return updated;
}
