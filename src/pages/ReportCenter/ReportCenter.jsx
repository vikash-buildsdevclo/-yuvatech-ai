import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Download,
  Eye,
  FileSpreadsheet,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  Building2,
  Calendar,
  CheckCircle2,
  Filter,
  Search,
  CheckCircle,
  XCircle,
  Clock,
  ChevronRight,
  BarChart3
} from 'lucide-react';
import PageHeader from '../../components/PageHeader/PageHeader';
import RiskBadge from '../../components/RiskBadge/RiskBadge';
import ExportButton from '../../components/ExportButton/ExportButton';
import AuditDetailModal from '../../components/AuditDetailModal/AuditDetailModal';
import ReportPreviewModal from '../../components/ReportPreviewModal/ReportPreviewModal';
import { masterAuditRecords } from '../../data/auditData';
import { reportsList } from '../../data/reportsAndHubData';
import './ReportCenter.css';

export default function ReportCenter() {
  const [activeTab, setActiveTab] = useState('audits'); // 'audits' | 'reports'

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('ALL');
  const [selectedDistrict, setSelectedDistrict] = useState('ALL');
  const [selectedType, setSelectedType] = useState('ALL');
  const [selectedRisk, setSelectedRisk] = useState('ALL');
  const [selectedStatus, setSelectedStatus] = useState('ALL');

  // Modal States
  const [activeAuditRecord, setActiveAuditRecord] = useState(null);
  const [activePreviewReport, setActivePreviewReport] = useState(null);

  // Extract unique filter dropdown values
  const states = useMemo(() => ['ALL', ...new Set(masterAuditRecords.map((a) => a.state))].sort(), []);
  const districts = useMemo(() => {
    if (selectedState === 'ALL') return ['ALL', ...new Set(masterAuditRecords.map((a) => a.district))].sort();
    return ['ALL', ...new Set(masterAuditRecords.filter((a) => a.state === selectedState).map((a) => a.district))].sort();
  }, [selectedState]);

  const auditTypes = useMemo(() => ['ALL', ...new Set(masterAuditRecords.map((a) => a.auditType))].sort(), []);
  const riskLevels = ['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];
  const statuses = ['ALL', 'ACTION REQUIRED', 'UNDER AUDIT', 'PENDING REVIEW', 'RESOLVED', 'CLOSED'];

  // Filtered Audit Records
  const filteredAudits = useMemo(() => {
    return masterAuditRecords.filter((rec) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        rec.auditId.toLowerCase().includes(q) ||
        rec.project.toLowerCase().includes(q) ||
        rec.state.toLowerCase().includes(q) ||
        rec.district.toLowerCase().includes(q) ||
        rec.auditor.toLowerCase().includes(q) ||
        rec.findings.toLowerCase().includes(q);

      const matchesState = selectedState === 'ALL' || rec.state === selectedState;
      const matchesDistrict = selectedDistrict === 'ALL' || rec.district === selectedDistrict;
      const matchesType = selectedType === 'ALL' || rec.auditType === selectedType;
      const matchesRisk = selectedRisk === 'ALL' || rec.riskLevel === selectedRisk;
      const matchesStatus = selectedStatus === 'ALL' || rec.status === selectedStatus;

      return matchesSearch && matchesState && matchesDistrict && matchesType && matchesRisk && matchesStatus;
    });
  }, [searchQuery, selectedState, selectedDistrict, selectedType, selectedRisk, selectedStatus]);

  // Handle Export Excel/CSV for Audit Records
  const handleExportAuditExcel = () => {
    const headers = [
      'Audit ID',
      'Project Name',
      'State',
      'District',
      'Audit Type',
      'Auditor Name',
      'Audit Date',
      'Status',
      'Risk Level',
      'Key Findings Summary',
      'Statutory Recommendation'
    ];

    const rows = filteredAudits.map((a) => [
      a.auditId,
      a.project,
      a.state,
      a.district,
      a.auditType,
      a.auditor,
      a.auditDate,
      a.status,
      a.riskLevel,
      a.findings,
      a.recommendation
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,\uFEFF' +
      [headers.join(','), ...rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `mplads_audit_records_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Handle PDF Export for Audit Dossiers / Reports
  const handleExportPDF = (item, isAudit = false) => {
    const printWindow = window.open('', '_blank', 'height=800,width=1000');
    if (!printWindow) {
      alert('Popup blocker prevented generating PDF preview. Please allow popups.');
      return;
    }

    const title = isAudit ? `AUDIT DOSSIER - ${item.auditId}` : item.title;
    const subtitle = isAudit
      ? `Statutory Audit Inspection Report for ${item.project}`
      : `Executive Intelligence Report • Category: ${item.category}`;

    const contentHtml = isAudit
      ? `
        <div class="header">
          <h1>${title}</h1>
          <p>${subtitle}</p>
          <p><strong>State:</strong> ${item.state} | <strong>District:</strong> ${item.district} | <strong>Audit Date:</strong> ${item.auditDate}</p>
        </div>
        <div class="badge ${item.riskLevel.toLowerCase()}">RISK LEVEL: ${item.riskLevel}</div>
        <div class="section">
          <h3>Audit Executive Summary</h3>
          <p>${item.auditSummary}</p>
        </div>
        <div class="section">
          <h3>Project Details</h3>
          <p><strong>Project Name:</strong> ${item.project}</p>
          <p><strong>Sanction Amount:</strong> ${item.projectDetails?.sanctionedAmount} | <strong>Disbursed:</strong> ${item.projectDetails?.disbursedAmount}</p>
          <p><strong>Implementing Agency:</strong> ${item.projectDetails?.implementingAgency}</p>
          <p><strong>Sector:</strong> ${item.projectDetails?.sector}</p>
        </div>
        <div class="section">
          <h3>Financial & Compliance Findings</h3>
          <p><strong>Financial:</strong> ${item.financialFindings}</p>
          <p><strong>Compliance:</strong> ${item.complianceFindings}</p>
        </div>
        <div class="section">
          <h3>AI Risk Analysis</h3>
          <p>${item.aiRiskAnalysis}</p>
        </div>
        <div class="section">
          <h3>Auditor Notes & Statutory Recommendations</h3>
          <p><strong>Notes:</strong> ${item.auditorNotes}</p>
          <p><strong>Recommendations:</strong> ${item.recommendation}</p>
        </div>
        <div class="footer">
          <p>Generated via YUVATECH-AI PLATFORM • Statutory Confidential Document</p>
        </div>
      `
      : `
        <div class="header">
          <h1>${title}</h1>
          <p>${subtitle}</p>
          <p><strong>Reporting Period:</strong> ${item.period} | <strong>Document Reference:</strong> ${item.id}</p>
        </div>
        <div class="section">
          <h3>Executive AI Summary</h3>
          <p>${item.aiSummary}</p>
        </div>
        <div class="section">
          <h3>Risk & Forensic Analysis</h3>
          <p>${item.riskAnalysis}</p>
        </div>
        <div class="section">
          <h3>Key Metrics</h3>
          <ul>
            ${item.metrics?.map((m) => `<li><strong>${m.label}:</strong> ${m.value}</li>`).join('')}
          </ul>
        </div>
        <div class="section">
          <h3>Statutory Recommendations</h3>
          <ul>
            ${item.recommendations?.map((r) => `<li>${r}</li>`).join('')}
          </ul>
        </div>
        <div class="footer">
          <p>Generated via YUVATECH-AI PLATFORM • Statutory Confidential Document</p>
        </div>
      `;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${title}</title>
          <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 40px; color: #1e293b; line-height: 1.6; }
            .header { border-bottom: 3px solid #6366f1; padding-bottom: 15px; margin-bottom: 25px; }
            .header h1 { margin: 0; color: #0f172a; font-size: 24px; }
            .header p { margin: 4px 0 0; color: #64748b; font-size: 13px; }
            .badge { display: inline-block; padding: 6px 12px; border-radius: 4px; font-weight: bold; font-size: 12px; margin-bottom: 20px; color: #fff; }
            .badge.critical { background: #ef4444; }
            .badge.high { background: #f97316; }
            .badge.medium { background: #f59e0b; }
            .badge.low { background: #10b981; }
            .section { background: #f8fafc; border: 1px solid #e2e8f0; padding: 18px; border-radius: 8px; margin-bottom: 20px; }
            .section h3 { margin-top: 0; color: #4338ca; border-bottom: 1px solid #cbd5e1; padding-bottom: 6px; font-size: 16px; }
            .footer { text-align: center; margin-top: 40px; font-size: 11px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 15px; }
            @media print { body { padding: 0; } }
          </style>
        </head>
        <body>
          ${contentHtml}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 500);
  };

  return (
    <div className="page-container report-center-page">
      <PageHeader
        title="AUDIT & EXECUTIVE REPORT CENTER"
        subtitle="Statutory Audit Management, Field Inspection Verification Tracking, and Parliamentary Dossier Generation."
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button
              className="btn btn-secondary btn-sm"
              onClick={handleExportAuditExcel}
            >
              <FileSpreadsheet size={14} /> Export Audit Database (.CSV)
            </button>
            <ExportButton data={masterAuditRecords} filename="mplads-master-audit-center" />
          </div>
        }
      />

      {/* Navigation Tabs */}
      <div className="audit-nav-tabs">
        <button
          className={`audit-tab-btn ${activeTab === 'audits' ? 'active' : ''}`}
          onClick={() => setActiveTab('audits')}
        >
          <ShieldCheck size={16} /> Audit Records & Field Inspections ({masterAuditRecords.length})
        </button>
        <button
          className={`audit-tab-btn ${activeTab === 'reports' ? 'active' : ''}`}
          onClick={() => setActiveTab('reports')}
        >
          <FileText size={16} /> Executive Analytical Reports ({reportsList.length})
        </button>
      </div>

      {/* TAB 1: AUDIT RECORDS & FIELD INSPECTIONS */}
      {activeTab === 'audits' && (
        <div className="audit-tab-content">
          {/* Filters Bar */}
          <div className="audit-filters-card">
            <div className="search-box-wrap">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Search Audit ID, Project Name, Auditor, State, Findings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="audit-search-input"
              />
            </div>

            <div className="audit-filter-dropdowns">
              <div className="filter-group">
                <label>State</label>
                <select value={selectedState} onChange={(e) => { setSelectedState(e.target.value); setSelectedDistrict('ALL'); }}>
                  {states.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>District</label>
                <select value={selectedDistrict} onChange={(e) => setSelectedDistrict(e.target.value)}>
                  {districts.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Audit Type</label>
                <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
                  {auditTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Risk Level</label>
                <select value={selectedRisk} onChange={(e) => setSelectedRisk(e.target.value)}>
                  {riskLevels.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Status</label>
                <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
                  {statuses.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Results Summary Bar */}
          <div className="audit-results-bar">
            <span>Showing <strong>{filteredAudits.length}</strong> of <strong>{masterAuditRecords.length}</strong> Audit Records</span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedState('ALL');
                  setSelectedDistrict('ALL');
                  setSelectedType('ALL');
                  setSelectedRisk('ALL');
                  setSelectedStatus('ALL');
                }}
              >
                Reset Filters
              </button>
            </div>
          </div>

          {/* Audit Records Table */}
          <div className="audit-table-card">
            <div className="table-responsive">
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>Audit ID</th>
                    <th>Project Name</th>
                    <th>State / District</th>
                    <th>Audit Type</th>
                    <th>Auditor</th>
                    <th>Audit Date</th>
                    <th>Status</th>
                    <th>Risk Level</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAudits.length === 0 ? (
                    <tr>
                      <td colSpan="9" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                        No audit records found matching your filters.
                      </td>
                    </tr>
                  ) : (
                    filteredAudits.map((rec) => (
                      <tr
                        key={rec.auditId}
                        className="audit-row-clickable"
                        onClick={() => setActiveAuditRecord(rec)}
                      >
                        <td className="audit-id-cell">
                          <span className="id-badge">{rec.auditId}</span>
                        </td>
                        <td className="project-cell">
                          <div className="p-title">{rec.project}</div>
                          <div className="p-finding-preview">{rec.findings}</div>
                        </td>
                        <td>
                          <div className="geo-state">{rec.state}</div>
                          <div className="geo-dist">{rec.district}</div>
                        </td>
                        <td>
                          <span className="audit-type-pill">{rec.auditType}</span>
                        </td>
                        <td className="auditor-cell">
                          {rec.auditor}
                        </td>
                        <td className="date-cell">{rec.auditDate}</td>
                        <td>
                          <span className={`status-pill status-${rec.status.toLowerCase().replace(/\s+/g, '-')}`}>
                            {rec.status}
                          </span>
                        </td>
                        <td>
                          <RiskBadge level={rec.riskLevel} />
                        </td>
                        <td onClick={(e) => e.stopPropagation()}>
                          <div className="row-actions">
                            <button
                              className="btn-icon-action"
                              title="View Full Dossier"
                              onClick={() => setActiveAuditRecord(rec)}
                            >
                              <Eye size={14} />
                            </button>
                            <button
                              className="btn-icon-action"
                              title="Export Dossier PDF"
                              onClick={() => handleExportPDF(rec, true)}
                            >
                              <Download size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: EXECUTIVE ANALYTICAL REPORTS CATALOG */}
      {activeTab === 'reports' && (
        <div className="reports-catalog-grid">
          {reportsList.map((rep, idx) => (
            <motion.div
              key={rep.id}
              className="report-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => setActivePreviewReport(rep)}
            >
              <div className="rep-card-top">
                <div>
                  <span className="rep-category-tag">{rep.category}</span>
                  <h3 className="rep-card-title">{rep.title}</h3>
                  <span className="rep-period">{rep.period} • {rep.id}</span>
                </div>
                <div className="rep-icon-badge">
                  <FileText size={20} color="var(--accent-purple-300)" />
                </div>
              </div>

              <p className="rep-card-summary">{rep.aiSummary}</p>

              {/* Metrics Chips */}
              <div className="rep-mini-metrics">
                {rep.metrics.slice(0, 3).map((m, mIdx) => (
                  <div key={mIdx} className="rep-mini-cell">
                    <span className="rep-mini-k">{m.label}</span>
                    <span className="rep-mini-v">{m.value}</span>
                  </div>
                ))}
              </div>

              {/* Actions: Preview, PDF, Excel */}
              <div className="rep-card-actions" onClick={(e) => e.stopPropagation()}>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setActivePreviewReport(rep)}
                >
                  <Eye size={13} /> Preview Report
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleExportPDF(rep, false)}
                >
                  <Download size={13} /> Export PDF
                </button>
                <button
                  className="btn btn-ghost btn-sm"
                  style={{ color: 'var(--cyan)' }}
                  onClick={() => handleExportAuditExcel()}
                >
                  <FileSpreadsheet size={13} /> Export CSV
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* MODAL 1: AUDIT RECORD DETAILS DOSSIER */}
      {activeAuditRecord && (
        <AuditDetailModal
          audit={activeAuditRecord}
          onClose={() => setActiveAuditRecord(null)}
          onExportPDF={(audit) => handleExportPDF(audit, true)}
        />
      )}

      {/* MODAL 2: REPORT PREVIEW MODAL */}
      {activePreviewReport && (
        <ReportPreviewModal
          report={activePreviewReport}
          onClose={() => setActivePreviewReport(null)}
          onExportPDF={(rep) => handleExportPDF(rep, false)}
        />
      )}
    </div>
  );
}

