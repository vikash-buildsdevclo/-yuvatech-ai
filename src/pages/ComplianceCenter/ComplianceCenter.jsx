import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  FileCheck,
  Search,
  Filter,
  RotateCcw,
  Eye,
  BrainCircuit,
  FileText,
  Download,
  PlusCircle,
  Building2,
  MapPin,
  Clock,
  Layers,
  Award
} from 'lucide-react';
import PageHeader from '../../components/PageHeader/PageHeader';
import RiskBadge from '../../components/RiskBadge/RiskBadge';
import Modal from '../../components/Modal/Modal';
import ProjectDetailModal from '../../components/ProjectDetailModal/ProjectDetailModal';
import ExplainableRiskPanel from '../../components/ExplainableRiskPanel/ExplainableRiskPanel';
import ExportButton from '../../components/ExportButton/ExportButton';
import { masterProjectsData } from '../../data/masterProjectsData';
import { evaluateProjectCompliance, complianceRulesMaster } from '../../utils/complianceEngine';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import './ComplianceCenter.css';

export default function ComplianceCenter() {
  const { createCase, addToast } = useApp();
  const navigate = useNavigate();
  // Master list evaluated with compliance engine
  const evaluatedProjects = useMemo(() => {
    return masterProjectsData.map((p) => {
      const compliance = evaluateProjectCompliance(p, masterProjectsData);
      return {
        ...p,
        compliance
      };
    });
  }, []);

  // Filter States
  const [selectedState, setSelectedState] = useState('ALL');
  const [selectedDistrict, setSelectedDistrict] = useState('ALL');
  const [selectedRiskLevel, setSelectedRiskLevel] = useState('ALL');
  const [selectedComplianceFilter, setSelectedComplianceFilter] = useState('ALL'); // 'ALL', 'COMPLIANT', 'WARNING', 'NON-COMPLIANT', 'CRITICAL'
  const [selectedViolationType, setSelectedViolationType] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Selected Modals
  const [inspectedProject, setInspectedProject] = useState(null);
  const [xaiTargetProject, setXaiTargetProject] = useState(null);
  const [complianceDossierProject, setComplianceDossierProject] = useState(null);

  // Toast Notification State
  const [toastMsg, setToastMsg] = useState('');
  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 4000);
  };

  // State & District Dropdown Options
  const stateOptions = useMemo(() => ['ALL', ...new Set(evaluatedProjects.map((p) => p.state))].sort(), [evaluatedProjects]);
  const districtOptions = useMemo(() => {
    if (selectedState === 'ALL') {
      return ['ALL', ...new Set(evaluatedProjects.map((p) => p.district))].sort();
    }
    return ['ALL', ...new Set(evaluatedProjects.filter((p) => p.state === selectedState).map((p) => p.district))].sort();
  }, [selectedState, evaluatedProjects]);

  const riskLevelOptions = ['ALL', 'Low', 'High', 'Critical'];
  const complianceStatusOptions = ['ALL', 'COMPLIANT', 'WARNING', 'NON-COMPLIANT', 'CRITICAL'];
  const violationCategoryOptions = ['ALL', 'Fiscal', 'Execution', 'Documentation', 'Geospatial', 'Governance'];

  // Filtered Table Data
  const filteredProjects = useMemo(() => {
    return evaluatedProjects.filter((p) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        p.id.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.district.toLowerCase().includes(q) ||
        p.state.toLowerCase().includes(q) ||
        p.vendor.toLowerCase().includes(q);

      const matchesState = selectedState === 'ALL' || p.state === selectedState;
      const matchesDistrict = selectedDistrict === 'ALL' || p.district === selectedDistrict;
      const matchesRisk = selectedRiskLevel === 'ALL' || p.riskLevel === selectedRiskLevel;
      const matchesCompliance = selectedComplianceFilter === 'ALL' || p.compliance.status === selectedComplianceFilter;

      const matchesViolation =
        selectedViolationType === 'ALL' ||
        p.compliance.rules.some((r) => r.category === selectedViolationType && (r.status === 'FAIL' || r.status === 'MISSING'));

      return matchesSearch && matchesState && matchesDistrict && matchesRisk && matchesCompliance && matchesViolation;
    });
  }, [searchQuery, selectedState, selectedDistrict, selectedRiskLevel, selectedComplianceFilter, selectedViolationType, evaluatedProjects]);

  // Dashboard KPI Calculations
  const kpis = useMemo(() => {
    const total = evaluatedProjects.length;
    const compliant = evaluatedProjects.filter((p) => p.compliance.status === 'COMPLIANT').length;
    const warning = evaluatedProjects.filter((p) => p.compliance.status === 'WARNING').length;
    const nonCompliant = evaluatedProjects.filter((p) => p.compliance.status === 'NON-COMPLIANT').length;
    const critical = evaluatedProjects.filter((p) => p.compliance.status === 'CRITICAL').length;

    const sumScore = evaluatedProjects.reduce((acc, p) => acc + p.compliance.complianceScore, 0);
    const avgScore = total > 0 ? Math.round(sumScore / total) : 0;

    const totalViolations = evaluatedProjects.reduce((acc, p) => acc + p.compliance.failedRulesCount, 0);

    return {
      total,
      compliant,
      warning,
      nonCompliant,
      critical,
      avgScore,
      totalViolations
    };
  }, [evaluatedProjects]);

  // Recharts Data Sets
  const pieDistributionData = useMemo(() => {
    return [
      { name: 'Compliant (90-100%)', value: kpis.compliant, color: '#10b981' },
      { name: 'Warning (70-89%)', value: kpis.warning, color: '#eab308' },
      { name: 'Non-Compliant (50-69%)', value: kpis.nonCompliant, color: '#f97316' },
      { name: 'Critical (<50%)', value: kpis.critical, color: '#ef4444' }
    ];
  }, [kpis]);

  const stateComplianceData = useMemo(() => {
    const map = {};
    evaluatedProjects.forEach((p) => {
      if (!map[p.state]) {
        map[p.state] = { state: p.state, totalScore: 0, count: 0, compliant: 0, nonCompliant: 0 };
      }
      map[p.state].totalScore += p.compliance.complianceScore;
      map[p.state].count += 1;
      if (p.compliance.status === 'COMPLIANT') map[p.state].compliant += 1;
      if (p.compliance.status === 'NON-COMPLIANT' || p.compliance.status === 'CRITICAL') map[p.state].nonCompliant += 1;
    });

    return Object.values(map).map((st) => ({
      state: st.state.length > 12 ? st.state.slice(0, 10) + '..' : st.state,
      avgCompliance: Math.round(st.totalScore / st.count),
      compliantWorks: st.compliant,
      violations: st.nonCompliant
    }));
  }, [evaluatedProjects]);

  const violationCategoryData = useMemo(() => {
    const counts = { Fiscal: 0, Execution: 0, Documentation: 0, Geospatial: 0, Governance: 0 };
    evaluatedProjects.forEach((p) => {
      p.compliance.rules.forEach((r) => {
        if (r.status === 'FAIL' || r.status === 'MISSING') {
          if (counts[r.category] !== undefined) {
            counts[r.category] += 1;
          }
        }
      });
    });

    return Object.keys(counts).map((cat) => ({
      category: cat,
      violations: counts[cat]
    }));
  }, [evaluatedProjects]);

  // Reset Filters
  const handleResetFilters = () => {
    setSelectedState('ALL');
    setSelectedDistrict('ALL');
    setSelectedRiskLevel('ALL');
    setSelectedComplianceFilter('ALL');
    setSelectedViolationType('ALL');
    setSearchQuery('');
    showToast('All compliance filters reset.');
  };

  // Case Creation Handler
  const handleCreateCase = (project) => {
    createCase({
      projectId: project.id,
      projectName: project.name,
      state: project.state,
      district: project.district,
      riskScore: project.riskScore || 75,
      category: 'Compliance Violation',
      priority: project.compliance?.status === 'CRITICAL' ? 'CRITICAL' : 'HIGH',
      assignedOfficer: 'District Monitoring Officer',
      description: `Case initiated from Compliance Center. Failed ${project.compliance?.failedRulesCount || 1} statutory rule(s). Compliance score: ${project.compliance?.complianceScore || 60}/100.`,
      sourceAlert: `COMP-${project.id}`,
      sourceModule: 'Compliance Center'
    });
    navigate('/case-management');
  };

  // Export Compliance Report
  const handleExportComplianceReport = () => {
    const headers = ['Project ID', 'Project Name', 'State', 'District', 'Compliance Score', 'Status', 'Risk Level', 'Failed Rules', 'Passed Rules'];
    const rows = filteredProjects.map((p) => [
      p.id,
      `"${p.name.replace(/"/g, '""')}"`,
      p.state,
      p.district,
      `${p.compliance.complianceScore}/100`,
      p.compliance.status,
      p.riskLevel,
      p.compliance.failedRulesCount,
      p.compliance.passedRulesCount
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `MPLADS-Compliance-Report-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(`Compliance Report exported (${filteredProjects.length} records).`);
  };

  return (
    <div className="page-container compliance-center-page">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="compliance-toast-banner">
          ✓ {toastMsg}
        </div>
      )}

      <PageHeader
        title="AUTOMATED COMPLIANCE CENTER"
        subtitle="National Guideline & Statutory Verification Engine — Automated audit checks across 10 compliance rules: Sanction caps, expenditure velocity, GIS Bhuvan tagging, MB ledgers, and vendor risk."
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button className="btn btn-secondary btn-sm" onClick={handleExportComplianceReport}>
              <Download size={14} /> Export Compliance Report
            </button>
          </div>
        }
      />

      {/* DASHBOARD KPI CARDS (6 CARDS) */}
      <div className="compliance-kpi-grid">
        <div className="kpi-card">
          <span className="kpi-title">TOTAL PROJECTS ANALYZED</span>
          <div className="kpi-val-box">
            <span className="kpi-val text-primary">{kpis.total}</span>
            <FileCheck size={20} color="var(--cyan)" />
          </div>
          <span className="kpi-sub">Continuous Automated Audit</span>
        </div>

        <div className="kpi-card">
          <span className="kpi-title">FULLY COMPLIANT</span>
          <div className="kpi-val-box">
            <span className="kpi-val text-safe">{kpis.compliant}</span>
            <CheckCircle2 size={20} color="#10b981" />
          </div>
          <span className="kpi-sub">{Math.round((kpis.compliant / kpis.total) * 100)}% Pass Rate</span>
        </div>

        <div className="kpi-card">
          <span className="kpi-title">WARNING PROJECTS</span>
          <div className="kpi-val-box">
            <span className="kpi-val text-warning">{kpis.warning}</span>
            <AlertTriangle size={20} color="#eab308" />
          </div>
          <span className="kpi-sub">Minor Audit Discrepancies</span>
        </div>

        <div className="kpi-card">
          <span className="kpi-title">NON-COMPLIANT</span>
          <div className="kpi-val-box">
            <span className="kpi-val text-orange">{kpis.nonCompliant}</span>
            <ShieldAlert size={20} color="#f97316" />
          </div>
          <span className="kpi-sub">Statutory Guideline Breach</span>
        </div>

        <div className="kpi-card">
          <span className="kpi-title">AVG COMPLIANCE SCORE</span>
          <div className="kpi-val-box">
            <span className="kpi-val text-purple">{kpis.avgScore}/100</span>
            <Award size={20} color="var(--accent-purple-300)" />
          </div>
          <span className="kpi-sub">National Benchmark Index</span>
        </div>

        <div className="kpi-card">
          <span className="kpi-title">CRITICAL VIOLATIONS</span>
          <div className="kpi-val-box">
            <span className="kpi-val text-critical">{kpis.critical}</span>
            <ShieldAlert size={20} color="#ef4444" />
          </div>
          <span className="kpi-sub">Requires Immediate Action</span>
        </div>
      </div>

      {/* COMPLIANCE ANALYTICS CHARTS SECTION */}
      <div className="compliance-charts-grid">
        {/* Chart 1: Compliance Distribution */}
        <div className="comp-chart-card">
          <div className="chart-card-header">
            <h4>Compliance Status Distribution</h4>
            <span className="chart-sub">National Statutory Health</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={pieDistributionData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                dataKey="value"
                paddingAngle={4}
              >
                {pieDistributionData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Chart 2: State-wise Average Compliance */}
        <div className="comp-chart-card">
          <div className="chart-card-header">
            <h4>State-wise Compliance Score Average</h4>
            <span className="chart-sub">State Performance Scorecard</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={stateComplianceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="state" tickLine={false} axisLine={false} style={{ fontSize: '10px' }} />
              <YAxis domain={[0, 100]} tickLine={false} axisLine={false} style={{ fontSize: '10px' }} />
              <Tooltip />
              <Bar dataKey="avgCompliance" name="Avg Compliance Score" fill="var(--cyan)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Chart 3: Violation Categories Breakdown */}
        <div className="comp-chart-card">
          <div className="chart-card-header">
            <h4>Violation Categories Breakdown</h4>
            <span className="chart-sub">Audit Discrepancies by Rule Category</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={violationCategoryData} layout="vertical" margin={{ top: 10, right: 20, left: 20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis type="number" tickLine={false} axisLine={false} style={{ fontSize: '10px' }} />
              <YAxis type="category" dataKey="category" tickLine={false} axisLine={false} style={{ fontSize: '10px' }} />
              <Tooltip />
              <Bar dataKey="violations" name="Violations Count" fill="#f97316" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* FILTER PANEL */}
      <div className="compliance-filter-bar">
        <div className="comp-search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search Project, District, Vendor, ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="comp-dropdowns-grid">
          <div className="comp-filter-group">
            <label>State</label>
            <select value={selectedState} onChange={(e) => { setSelectedState(e.target.value); setSelectedDistrict('ALL'); }}>
              {stateOptions.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          <div className="comp-filter-group">
            <label>District</label>
            <select value={selectedDistrict} onChange={(e) => setSelectedDistrict(e.target.value)}>
              {districtOptions.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div className="comp-filter-group">
            <label>Status</label>
            <select value={selectedComplianceFilter} onChange={(e) => setSelectedComplianceFilter(e.target.value)}>
              {complianceStatusOptions.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          <div className="comp-filter-group">
            <label>Risk Level</label>
            <select value={selectedRiskLevel} onChange={(e) => setSelectedRiskLevel(e.target.value)}>
              {riskLevelOptions.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          <div className="comp-filter-group">
            <label>Violation Rule Category</label>
            <select value={selectedViolationType} onChange={(e) => setSelectedViolationType(e.target.value)}>
              {violationCategoryOptions.map((v) => (
                <option key={v} value={v}>{v}</option>
              ))}
            </select>
          </div>

          <button className="btn btn-secondary btn-sm reset-btn" onClick={handleResetFilters}>
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      {/* COMPLIANCE TABLE */}
      <div className="compliance-table-card">
        <div className="table-header-strip">
          <div className="th-left">
            <ShieldCheck size={18} color="var(--cyan)" />
            <h3>Project Compliance Monitoring Ledger</h3>
          </div>
          <span className="th-count">Showing {filteredProjects.length} of {evaluatedProjects.length} Projects</span>
        </div>

        <div className="table-responsive-wrapper">
          <table className="compliance-master-table">
            <thead>
              <tr>
                <th>Project Name / ID</th>
                <th>State & District</th>
                <th>Compliance Score</th>
                <th>Risk Level</th>
                <th>Failed Rules</th>
                <th>Compliance Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.length > 0 ? (
                filteredProjects.map((proj) => {
                  const comp = proj.compliance;
                  const statusClass =
                    comp.status === 'COMPLIANT'
                      ? 'st-compliant'
                      : comp.status === 'WARNING'
                      ? 'st-warning'
                      : comp.status === 'NON-COMPLIANT'
                      ? 'st-noncompliant'
                      : 'st-critical';

                  return (
                    <tr key={proj.id}>
                      <td>
                        <div className="proj-cell-info">
                          <span className="proj-id-tag">{proj.id}</span>
                          <strong className="proj-name-title">{proj.name}</strong>
                          <span className="proj-category-sub">{proj.category} • Vendor: {proj.vendor}</span>
                        </div>
                      </td>

                      <td>
                        <div className="loc-cell-info">
                          <strong>{proj.district}</strong>
                          <span>{proj.state}</span>
                        </div>
                      </td>

                      <td>
                        <div className="score-cell-box">
                          <div className="score-meter-bar">
                            <div
                              className="score-meter-fill"
                              style={{
                                width: `${comp.complianceScore}%`,
                                background: comp.complianceScore >= 90 ? '#10b981' : comp.complianceScore >= 70 ? '#eab308' : comp.complianceScore >= 50 ? '#f97316' : '#ef4444'
                              }}
                            />
                          </div>
                          <strong style={{ color: comp.complianceScore >= 90 ? '#34d399' : comp.complianceScore >= 70 ? '#facc15' : '#f87171' }}>
                            {comp.complianceScore}/100
                          </strong>
                        </div>
                      </td>

                      <td>
                        <RiskBadge
                          level={proj.riskLevel === 'Critical' ? 'critical' : proj.riskLevel === 'High' ? 'high' : 'safe'}
                          label={`${proj.riskLevel} (${proj.riskScore}/100)`}
                        />
                      </td>

                      <td>
                        <div className="rules-failed-chip">
                          {comp.failedRulesCount > 0 ? (
                            <span className="badge-fail-count"><ShieldAlert size={12} /> {comp.failedRulesCount} Failed Rules</span>
                          ) : comp.warningRulesCount > 0 ? (
                            <span className="badge-warn-count"><AlertTriangle size={12} /> {comp.warningRulesCount} Warnings</span>
                          ) : (
                            <span className="badge-pass-count"><CheckCircle2 size={12} /> 0 Failed</span>
                          )}
                        </div>
                      </td>

                      <td>
                        <span className={`comp-status-badge ${statusClass}`}>
                          {comp.status}
                        </span>
                      </td>

                      <td>
                        <div className="table-actions-group">
                          <button
                            className="btn-action-icon text-cyan"
                            title="View Project Details Dossier"
                            onClick={() => setInspectedProject(proj)}
                          >
                            <Eye size={15} />
                          </button>
                          <button
                            className="btn-action-icon text-purple"
                            title="View AI Explanation (XAI)"
                            onClick={() => setXaiTargetProject(proj)}
                          >
                            <BrainCircuit size={15} />
                          </button>
                          <button
                            className="btn-action-icon text-amber"
                            title="View Compliance Dossier"
                            onClick={() => setComplianceDossierProject(proj)}
                          >
                            <FileText size={15} />
                          </button>
                          <button
                            className="btn-action-icon text-green"
                            title="Create Compliance Case"
                            onClick={() => handleCreateCase(proj)}
                          >
                            <PlusCircle size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: 'var(--space-8)', color: 'var(--text-muted)' }}>
                    No projects found matching the selected compliance filters. Try adjusting state, district or search query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL 1: PROJECT COMPLIANCE DOSSIER MODAL */}
      {complianceDossierProject && (
        <Modal
          isOpen={Boolean(complianceDossierProject)}
          onClose={() => setComplianceDossierProject(null)}
          title={`COMPLIANCE DOSSIER — ${complianceDossierProject.id}`}
          size="lg"
        >
          <div className="comp-dossier-wrapper">
            <div className="dossier-hero-strip">
              <div>
                <span className="tag tag-cyan">{complianceDossierProject.category}</span>
                <h2>{complianceDossierProject.name}</h2>
                <span className="dossier-sub">{complianceDossierProject.district}, {complianceDossierProject.state} • Sanction: ₹{complianceDossierProject.sanctionAmount} L</span>
              </div>
              <div className="dossier-score-badge">
                <span className="dossier-score-num">{complianceDossierProject.compliance.complianceScore}/100</span>
                <span className="dossier-score-lbl">COMPLIANCE SCORE</span>
              </div>
            </div>

            {/* Rule Checklist List */}
            <div className="dossier-rules-section">
              <h4>Statutory Rule Checks (10 Rules Evaluated)</h4>
              <div className="dossier-rules-grid">
                {complianceDossierProject.compliance.rules.map((rule, rIdx) => (
                  <div key={rIdx} className={`dossier-rule-card rule-${rule.status.toLowerCase()}`}>
                    <div className="rule-card-top">
                      <span className="rule-cat-pill">{rule.category}</span>
                      <span className={`rule-status-pill st-${rule.status.toLowerCase()}`}>{rule.status}</span>
                    </div>
                    <h5>{rule.name}</h5>
                    <p>{rule.description}</p>
                    <small>Evidence: {rule.evidence}</small>
                  </div>
                ))}
              </div>
            </div>

            {/* Audit History Timeline */}
            <div className="dossier-history-section">
              <h4>Compliance Audit History Log</h4>
              <div className="history-flow">
                <div className="h-item">
                  <span className="h-date">{complianceDossierProject.startDate}</span>
                  <strong>DPR Sanction Letter Verified</strong>
                  <span>Cleared by District Nodal Officer</span>
                </div>
                <div className="h-item">
                  <span className="h-date">2025-02-10</span>
                  <strong>Measurement Book (MB) Reconciled</strong>
                  <span>PFMS Payment Tranche Cleared</span>
                </div>
                <div className="h-item">
                  <span className="h-date">Current Audit</span>
                  <strong>Continuous Statutory Compliance Assessment</strong>
                  <span>Score: {complianceDossierProject.compliance.complianceScore}/100 ({complianceDossierProject.compliance.status})</span>
                </div>
              </div>
            </div>

            <div className="dossier-actions-bar">
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setXaiTargetProject(complianceDossierProject);
                }}
              >
                <BrainCircuit size={14} /> Open Explainable AI (XAI)
              </button>
              <button className="btn btn-primary btn-sm" onClick={() => setComplianceDossierProject(null)}>
                Close Dossier
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* MODAL 2: FULL PROJECT PROFILE MODAL */}
      <ProjectDetailModal
        isOpen={Boolean(inspectedProject)}
        onClose={() => setInspectedProject(null)}
        project={inspectedProject}
      />

      {/* MODAL 3: EXPLAINABLE AI (XAI) DIAGNOSTIC PANEL */}
      <ExplainableRiskPanel
        isOpen={Boolean(xaiTargetProject)}
        onClose={() => setXaiTargetProject(null)}
        project={xaiTargetProject}
        allProjects={masterProjectsData}
      />
    </div>
  );
}
