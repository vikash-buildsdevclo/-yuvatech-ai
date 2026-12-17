import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  AlertTriangle,
  Users,
  Clock,
  CheckCircle2,
  Lock,
  Plus,
  Filter,
  Search,
  Download,
  Eye,
  Zap,
  ArrowRight,
  BrainCircuit,
  ShieldCheck,
  Paperclip,
  MessageSquare,
  History,
  Activity,
  UserCheck,
  ChevronRight,
  Upload,
  Calendar,
  MapPin,
  X,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { caseCategories, caseStatuses, casePriorities, authorityLevels, evidenceTypes } from '../../data/casesData';
import { getCaseStats, filterCases, getCasePriority, downloadCasesCSV, getDeadlineStatus } from '../../utils/caseManagementEngine';
import { masterProjectsData } from '../../data/masterProjectsData';
import { useApp } from '../../context/AppContext';
import PageHeader from '../../components/PageHeader/PageHeader';
import Modal from '../../components/Modal/Modal';
import ExplainableRiskPanel from '../../components/ExplainableRiskPanel/ExplainableRiskPanel';
import ProjectDetailModal from '../../components/ProjectDetailModal/ProjectDetailModal';
import './CaseManagement.css';

export default function CaseManagement() {
  const {
    cases,
    createCase,
    updateCaseStatus,
    addCaseEvidence,
    addCaseNote,
    assignOfficerToCase,
    addCaseActionTaken,
    addToast
  } = useApp();

  // Filters & State
  const [filterState, setFilterState] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('priority');

  // Modals
  const [selectedCase, setSelectedCase] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showXAIModal, setShowXAIModal] = useState(false);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [targetProject, setTargetProject] = useState(null);

  // New Case Form State
  const [newCaseForm, setNewCaseForm] = useState({
    projectId: '',
    projectName: '',
    state: 'Madhya Pradesh',
    district: 'Bhopal',
    category: 'Payment Fraud',
    riskScore: 80,
    priority: 'CRITICAL',
    assignedOfficer: 'Rajesh Kumar Mishra',
    authorityLevel: 1,
    actionDeadline: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
    description: '',
    sourceModule: 'Manual Intake'
  });

  // KPI Statistics
  const stats = useMemo(() => getCaseStats(cases), [cases]);

  // Filtered cases
  const filteredCases = useMemo(() => {
    const filtered = filterCases(cases, {
      category: filterCategory === 'all' ? null : filterCategory,
      status: filterStatus === 'all' ? null : filterStatus,
      priority: filterPriority === 'all' ? null : filterPriority,
      state: filterState === 'all' ? null : filterState,
      searchTerm
    });

    if (sortBy === 'priority') {
      return filtered.sort((a, b) => getCasePriority(b) - getCasePriority(a));
    } else if (sortBy === 'risk') {
      return filtered.sort((a, b) => b.riskScore - a.riskScore);
    } else if (sortBy === 'deadline') {
      return filtered.sort((a, b) => new Date(a.actionDeadline) - new Date(b.actionDeadline));
    }
    return filtered;
  }, [cases, filterCategory, filterStatus, filterPriority, filterState, searchTerm, sortBy]);

  const uniqueStates = useMemo(() => ['all', ...new Set(cases.map((c) => c.state))].sort(), [cases]);

  const handleResetFilters = () => {
    setFilterState('all');
    setFilterCategory('all');
    setFilterStatus('all');
    setFilterPriority('all');
    setSearchTerm('');
  };

  const handleExport = () => {
    downloadCasesCSV(filteredCases);
    addToast({
      title: 'Export Successful',
      message: `Exported ${filteredCases.length} cases to CSV file.`,
      type: 'success'
    });
  };

  const handleViewCase = (caseItem) => {
    // Lookup latest state from AppContext
    const liveCase = cases.find((c) => c.id === caseItem.id || c.caseId === caseItem.caseId) || caseItem;
    setSelectedCase(liveCase);
    setShowDetailModal(true);
  };

  const handleOpenXAI = (caseItem) => {
    const proj = masterProjectsData.find((p) => p.id === caseItem.projectId) || {
      id: caseItem.projectId,
      name: caseItem.projectName,
      district: caseItem.district,
      state: caseItem.state,
      riskScore: caseItem.riskScore,
      category: caseItem.category
    };
    setTargetProject(proj);
    setShowXAIModal(true);
  };

  const handleOpenProject = (caseItem) => {
    const proj = masterProjectsData.find((p) => p.id === caseItem.projectId) || masterProjectsData[0];
    setTargetProject(proj);
    setShowProjectModal(true);
  };

  const handleFormProjectSelect = (e) => {
    const pId = e.target.value;
    const proj = masterProjectsData.find((p) => p.id === pId);
    if (proj) {
      setNewCaseForm((prev) => ({
        ...prev,
        projectId: proj.id,
        projectName: proj.name,
        state: proj.state,
        district: proj.district,
        riskScore: proj.riskScore || 75
      }));
    } else {
      setNewCaseForm((prev) => ({ ...prev, projectId: pId }));
    }
  };

  const handleCreateCaseSubmit = (e) => {
    e.preventDefault();
    if (!newCaseForm.projectName.trim()) {
      addToast({ title: 'Validation Error', message: 'Project Name is required.', type: 'error' });
      return;
    }

    createCase({
      ...newCaseForm,
      sourceModule: 'Case Management'
    });

    setShowCreateModal(false);
    setNewCaseForm({
      projectId: '',
      projectName: '',
      state: 'Madhya Pradesh',
      district: 'Bhopal',
      category: 'Payment Fraud',
      riskScore: 80,
      priority: 'CRITICAL',
      assignedOfficer: 'Rajesh Kumar Mishra',
      authorityLevel: 1,
      actionDeadline: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
      description: '',
      sourceModule: 'Manual Intake'
    });
  };

  return (
    <div className="case-management-page">
      <PageHeader
        title="Case Management System"
        subtitle="End-to-End Investigation Lifecycle, Evidence Locker & Tamper-Evident Resolution"
        icon={<FileText size={24} />}
      />

      {/* KPI DASHBOARD CARDS */}
      <motion.div
        className="case-kpi-grid"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="case-kpi-card total">
          <div className="case-kpi-header">
            <span className="case-kpi-label">Total Cases</span>
            <FileText className="case-kpi-icon" />
          </div>
          <div className="case-kpi-value">{stats.totalCases}</div>
          <div className="case-kpi-subtext">Active investigation caseload</div>
        </div>

        <div className="case-kpi-card open">
          <div className="case-kpi-header">
            <span className="case-kpi-label">Open Cases</span>
            <Lock className="case-kpi-icon" />
          </div>
          <div className="case-kpi-value" style={{ color: '#ef4444' }}>{stats.openCases}</div>
          <div className="case-kpi-subtext">Awaiting preliminary intake</div>
        </div>

        <div className="case-kpi-card critical">
          <div className="case-kpi-header">
            <span className="case-kpi-label">Critical Cases</span>
            <AlertTriangle className="case-kpi-icon" />
          </div>
          <div className="case-kpi-value" style={{ color: '#dc2626' }}>{stats.criticalCases}</div>
          <div className="case-kpi-subtext">Highest priority action required</div>
        </div>

        <div className="case-kpi-card investigation">
          <div className="case-kpi-header">
            <span className="case-kpi-label">Under Investigation</span>
            <Zap className="case-kpi-icon" />
          </div>
          <div className="case-kpi-value" style={{ color: '#f97316' }}>{stats.underInvestigation}</div>
          <div className="case-kpi-subtext">Active evidence gathering</div>
        </div>

        <div className="case-kpi-card escalated">
          <div className="case-kpi-header">
            <span className="case-kpi-label">Escalated Cases</span>
            <Users className="case-kpi-icon" />
          </div>
          <div className="case-kpi-value" style={{ color: '#8b5cf6' }}>{stats.escalatedCases}</div>
          <div className="case-kpi-subtext">Escalated to State/Ministry</div>
        </div>

        <div className="case-kpi-card closed">
          <div className="case-kpi-header">
            <span className="case-kpi-label">Closed Cases</span>
            <CheckCircle2 className="case-kpi-icon" />
          </div>
          <div className="case-kpi-value" style={{ color: '#10b981' }}>{stats.closedCases}</div>
          <div className="case-kpi-subtext">Avg resolution: {stats.averageResolutionTime} days</div>
        </div>
      </motion.div>

      {/* INVESTIGATION WORKFLOW HERO */}
      <motion.div
        className="case-workflow-banner"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05 }}
      >
        <div className="workflow-header">
          <div className="workflow-title">
            <Sparkles size={16} />
            <span>Standard Operating Procedure — Investigation Lifecycle</span>
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>MoSPI Vigilance & Compliance Protocol</span>
        </div>
        <div className="workflow-steps-container">
          <div className="workflow-step-pill active">
            <span>1. AI Alert</span>
          </div>
          <ChevronRight size={14} className="workflow-arrow" />
          <div className="workflow-step-pill active">
            <span>2. Create Case</span>
          </div>
          <ChevronRight size={14} className="workflow-arrow" />
          <div className="workflow-step-pill">
            <span>3. Assign Officer</span>
          </div>
          <ChevronRight size={14} className="workflow-arrow" />
          <div className="workflow-step-pill">
            <span>4. Investigation</span>
          </div>
          <ChevronRight size={14} className="workflow-arrow" />
          <div className="workflow-step-pill">
            <span>5. Upload Evidence</span>
          </div>
          <ChevronRight size={14} className="workflow-arrow" />
          <div className="workflow-step-pill">
            <span>6. Add Notes</span>
          </div>
          <ChevronRight size={14} className="workflow-arrow" />
          <div className="workflow-step-pill">
            <span>7. Take Action</span>
          </div>
          <ChevronRight size={14} className="workflow-arrow" />
          <div className="workflow-step-pill">
            <span>8. Close Case</span>
          </div>
        </div>
      </motion.div>

      {/* CONTROLS & FILTER BAR */}
      <motion.div
        className="case-controls-bar"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <div className="case-search-box">
          <Search size={16} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Search by Case ID, Project, Officer, or Category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="case-filter-group">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="case-select"
          >
            <option value="all">All Categories</option>
            {caseCategories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="case-select"
          >
            <option value="all">All Statuses</option>
            {Object.keys(caseStatuses).map((statusKey) => (
              <option key={statusKey} value={statusKey}>
                {caseStatuses[statusKey].label}
              </option>
            ))}
          </select>

          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="case-select"
          >
            <option value="all">All Priorities</option>
            {Object.keys(casePriorities).map((pKey) => (
              <option key={pKey} value={pKey}>{pKey}</option>
            ))}
          </select>

          <select
            value={filterState}
            onChange={(e) => setFilterState(e.target.value)}
            className="case-select"
          >
            <option value="all">All States</option>
            {uniqueStates.filter((s) => s !== 'all').map((st) => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>

          <button onClick={handleResetFilters} className="case-action-btn" title="Reset all filters">
            <Filter size={14} /> Reset
          </button>

          <button onClick={handleExport} className="case-action-btn" title="Download CSV Report">
            <Download size={14} /> Export CSV
          </button>

          <button
            onClick={() => setShowCreateModal(true)}
            className="case-action-btn primary"
            title="Create a new investigation case"
          >
            <Plus size={15} /> Create Case
          </button>
        </div>
      </motion.div>

      {/* CASE MASTER TABLE */}
      <motion.div
        className="case-table-card"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.15 }}
      >
        <div className="case-table-header">
          <h3>
            <FileText size={16} color="#818cf8" />
            <span>Investigation Dossiers ({filteredCases.length})</span>
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="case-select"
              style={{ padding: '4px 8px' }}
            >
              <option value="priority">Priority Order</option>
              <option value="risk">Risk Score (High to Low)</option>
              <option value="deadline">Action Deadline</option>
            </select>
          </div>
        </div>

        <div className="case-table-wrapper">
          <table className="case-data-table">
            <thead>
              <tr>
                <th>Case ID</th>
                <th>Project</th>
                <th>Category</th>
                <th>Risk</th>
                <th>Assigned Officer</th>
                <th>Deadline</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCases.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: '40px' }}>
                    <FileText size={36} color="var(--text-muted)" style={{ margin: '0 auto 8px auto', display: 'block' }} />
                    <div style={{ color: 'var(--text-primary)', fontWeight: 600 }}>No Cases Found</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                      Try adjusting filter criteria or create a new case.
                    </div>
                  </td>
                </tr>
              ) : (
                filteredCases.map((cItem) => {
                  const deadlineInfo = getDeadlineStatus(cItem.actionDeadline);
                  const isOverdue = deadlineInfo.status === 'overdue';
                  const isUrgent = deadlineInfo.status === 'urgent' || deadlineInfo.status === 'today';

                  return (
                    <tr key={cItem.id || cItem.caseId}>
                      <td>
                        <span className="case-id-tag">{cItem.caseId}</span>
                      </td>
                      <td className="case-project-cell">
                        <span
                          className="case-project-name"
                          onClick={() => handleViewCase(cItem)}
                          title={cItem.projectName}
                        >
                          {cItem.projectName}
                        </span>
                        <span className="case-project-geo">
                          <MapPin size={10} /> {cItem.district}, {cItem.state}
                        </span>
                      </td>
                      <td>
                        <span className="case-category-badge">{cItem.category}</span>
                      </td>
                      <td>
                        <div className="case-risk-cell">
                          <span
                            className="case-risk-badge"
                            style={{
                              backgroundColor: cItem.riskScore >= 80 ? '#ef4444' : cItem.riskScore >= 60 ? '#f97316' : '#eab308',
                              color: '#ffffff'
                            }}
                          >
                            {cItem.riskScore}/100
                          </span>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <UserCheck size={14} color="#818cf8" />
                          <span>{cItem.assignedOfficer}</span>
                        </div>
                      </td>
                      <td>
                        <span className={`case-deadline-pill ${isOverdue ? 'overdue' : isUrgent ? 'urgent' : ''}`}>
                          <Clock size={12} /> {deadlineInfo.label}
                        </span>
                      </td>
                      <td>
                        <span className={`case-status-badge status-${(cItem.status || 'OPEN').toLowerCase()}`}>
                          {caseStatuses[cItem.status]?.label || cItem.status}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div className="case-actions-group" style={{ justifyContent: 'flex-end' }}>
                          <button
                            onClick={() => handleViewCase(cItem)}
                            className="case-action-btn"
                            title="Open Full Case Dossier"
                          >
                            <Eye size={14} /> Dossier
                          </button>
                          <button
                            onClick={() => handleOpenXAI(cItem)}
                            className="case-action-btn"
                            title="View AI Risk Explanation"
                          >
                            <BrainCircuit size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* CASE DOSSIER MODAL WITH FULL TABS */}
      {selectedCase && (
        <CaseDossierModal
          caseItem={cases.find((c) => c.caseId === selectedCase.caseId || c.id === selectedCase.id) || selectedCase}
          isOpen={showDetailModal}
          onClose={() => {
            setShowDetailModal(false);
            setSelectedCase(null);
          }}
          onStatusChange={updateCaseStatus}
          onAddEvidence={addCaseEvidence}
          onAddNote={addCaseNote}
          onAssignOfficer={assignOfficerToCase}
          onAddAction={addCaseActionTaken}
          onOpenXAI={handleOpenXAI}
          onOpenProject={handleOpenProject}
        />
      )}

      {/* CREATE NEW CASE MODAL */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Initialize New Investigation Case"
        size="md"
      >
        <form onSubmit={handleCreateCaseSubmit} className="create-case-form">
          <div className="form-field">
            <label>Select Flagged Project (or enter custom)</label>
            <select
              value={newCaseForm.projectId}
              onChange={handleFormProjectSelect}
              className="form-select"
            >
              <option value="">-- Choose from Master Projects --</option>
              {masterProjectsData.map((p) => (
                <option key={p.id} value={p.id}>
                  [{p.id}] {p.name.substring(0, 60)}... ({p.district})
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label>Project Name *</label>
            <input
              type="text"
              required
              value={newCaseForm.projectName}
              onChange={(e) => setNewCaseForm({ ...newCaseForm, projectName: e.target.value })}
              className="form-input"
              placeholder="e.g. Ring Road Phase 2 Construction"
            />
          </div>

          <div className="form-group-row">
            <div className="form-field">
              <label>State</label>
              <input
                type="text"
                value={newCaseForm.state}
                onChange={(e) => setNewCaseForm({ ...newCaseForm, state: e.target.value })}
                className="form-input"
              />
            </div>
            <div className="form-field">
              <label>District</label>
              <input
                type="text"
                value={newCaseForm.district}
                onChange={(e) => setNewCaseForm({ ...newCaseForm, district: e.target.value })}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group-row">
            <div className="form-field">
              <label>Case Category</label>
              <select
                value={newCaseForm.category}
                onChange={(e) => setNewCaseForm({ ...newCaseForm, category: e.target.value })}
                className="form-select"
              >
                {caseCategories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label>Priority</label>
              <select
                value={newCaseForm.priority}
                onChange={(e) => setNewCaseForm({ ...newCaseForm, priority: e.target.value })}
                className="form-select"
              >
                <option value="CRITICAL">Critical</option>
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </select>
            </div>
          </div>

          <div className="form-group-row">
            <div className="form-field">
              <label>Assigned Lead Officer</label>
              <input
                type="text"
                value={newCaseForm.assignedOfficer}
                onChange={(e) => setNewCaseForm({ ...newCaseForm, assignedOfficer: e.target.value })}
                className="form-input"
              />
            </div>
            <div className="form-field">
              <label>Action Deadline</label>
              <input
                type="date"
                value={newCaseForm.actionDeadline}
                onChange={(e) => setNewCaseForm({ ...newCaseForm, actionDeadline: e.target.value })}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-field">
            <label>Initial Risk Reason & Findings</label>
            <textarea
              rows={3}
              value={newCaseForm.description}
              onChange={(e) => setNewCaseForm({ ...newCaseForm, description: e.target.value })}
              className="form-textarea"
              placeholder="Detail reasons for case initiation, discrepancies, and required evidence..."
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
            <button
              type="button"
              onClick={() => setShowCreateModal(false)}
              className="case-action-btn"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="case-action-btn primary"
            >
              Initialize Case & Log Audit
            </button>
          </div>
        </form>
      </Modal>

      {/* XAI MODAL */}
      {targetProject && (
        <ExplainableRiskPanel
          isOpen={showXAIModal}
          onClose={() => {
            setShowXAIModal(false);
            setTargetProject(null);
          }}
          project={targetProject}
          allProjects={masterProjectsData}
        />
      )}

      {/* PROJECT DOSSIER MODAL */}
      {targetProject && (
        <ProjectDetailModal
          isOpen={showProjectModal}
          onClose={() => {
            setShowProjectModal(false);
            setTargetProject(null);
          }}
          project={targetProject}
          allProjects={masterProjectsData}
        />
      )}
    </div>
  );
}

/**
 * Complete 7-Tab Case Dossier Component
 * Tabs: Overview, AI Analysis, Compliance, Evidence, Investigation Notes, Action History, Audit Trail
 */
function CaseDossierModal({
  caseItem,
  isOpen,
  onClose,
  onStatusChange,
  onAddEvidence,
  onAddNote,
  onAssignOfficer,
  onAddAction,
  onOpenXAI,
  onOpenProject
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [newNoteText, setNewNoteText] = useState('');
  const [selectedNewStatus, setSelectedNewStatus] = useState(caseItem.status);
  const [statusReason, setStatusReason] = useState('');

  // Evidence upload form state
  const [evidenceForm, setEvidenceForm] = useState({
    fileName: '',
    type: 'Document',
    description: '',
    fileSize: '1.4 MB'
  });

  // Action form state
  const [actionForm, setActionForm] = useState({
    action: 'Payment Hold',
    description: '',
    status: 'In Progress'
  });

  // Officer reassignment state
  const [reassignOfficer, setReassignOfficer] = useState(caseItem.assignedOfficer);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: FileText },
    { id: 'ai-analysis', label: 'AI Analysis', icon: BrainCircuit },
    { id: 'compliance', label: 'Compliance', icon: ShieldCheck },
    { id: 'evidence', label: `Evidence (${caseItem.evidence?.length || 0})`, icon: Paperclip },
    { id: 'notes', label: `Investigation Notes (${caseItem.notes?.length || 0})`, icon: MessageSquare },
    { id: 'timeline', label: 'Investigation Timeline', icon: History },
    { id: 'actions', label: `Actions Taken (${caseItem.actionsTaken?.length || 0})`, icon: Activity }
  ];

  const handleStatusSubmit = (e) => {
    e.preventDefault();
    if (selectedNewStatus !== caseItem.status) {
      onStatusChange(caseItem.caseId, selectedNewStatus, statusReason);
      setStatusReason('');
    }
  };

  const handleNoteSubmit = (e) => {
    e.preventDefault();
    if (newNoteText.trim()) {
      onAddNote(caseItem.caseId, newNoteText.trim(), 'Investigating Officer (You)');
      setNewNoteText('');
    }
  };

  const handleEvidenceSubmit = (e) => {
    e.preventDefault();
    if (!evidenceForm.fileName.trim()) return;
    onAddEvidence(caseItem.caseId, evidenceForm, 'Investigating Officer (You)');
    setEvidenceForm({
      fileName: '',
      type: 'Document',
      description: '',
      fileSize: '1.8 MB'
    });
  };

  const handleActionSubmit = (e) => {
    e.preventDefault();
    if (!actionForm.description.trim()) return;
    onAddAction(caseItem.caseId, actionForm, 'Supervising Authority');
    setActionForm({
      action: 'Payment Hold',
      description: '',
      status: 'In Progress'
    });
  };

  const handleReassignSubmit = (e) => {
    e.preventDefault();
    if (reassignOfficer.trim() && reassignOfficer !== caseItem.assignedOfficer) {
      onAssignOfficer(caseItem.caseId, reassignOfficer.trim());
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`${caseItem.caseId} — Investigation Case Dossier`} size="lg">
      <div className="case-dossier-wrapper">
        {/* HERO BANNER */}
        <div className="case-dossier-hero">
          <div>
            <h3 className="dossier-title">{caseItem.projectName}</h3>
            <div className="dossier-meta-row">
              <span className="case-id-tag">{caseItem.caseId}</span>
              <span className="case-category-badge">{caseItem.category}</span>
              <span className={`case-status-badge status-${(caseItem.status || 'OPEN').toLowerCase()}`}>
                {caseStatuses[caseItem.status]?.label || caseItem.status}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <MapPin size={12} style={{ display: 'inline', verticalAlign: 'middle' }} /> {caseItem.district}, {caseItem.state}
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
            <button
              onClick={() => onOpenProject(caseItem)}
              className="case-action-btn"
              title="Open Project Profile"
            >
              <ExternalLink size={14} /> Project
            </button>
            <button
              onClick={() => onOpenXAI(caseItem)}
              className="case-action-btn primary"
              title="Open Explainable AI"
            >
              <BrainCircuit size={14} /> XAI Analysis
            </button>
          </div>
        </div>

        {/* TABS NAVIGATION */}
        <div className="dossier-tabs-nav">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                className={`dossier-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB CONTENT PANELS */}
        <div className="dossier-tab-content">
          {/* 1. OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div>
              <div className="overview-grid">
                <div className="info-tile">
                  <span className="label">Project ID</span>
                  <span className="val">{caseItem.projectId}</span>
                </div>
                <div className="info-tile">
                  <span className="label">AI Risk Score</span>
                  <span className="val" style={{ color: caseItem.riskScore >= 80 ? '#ef4444' : '#f97316' }}>
                    {caseItem.riskScore}/100 ({caseItem.priority})
                  </span>
                </div>
                <div className="info-tile">
                  <span className="label">Assigned Officer</span>
                  <span className="val">{caseItem.assignedOfficer}</span>
                </div>
                <div className="info-tile">
                  <span className="label">Authority Level</span>
                  <span className="val">{authorityLevels.find((a) => a.level === caseItem.authorityLevel)?.label || 'District Level'}</span>
                </div>
                <div className="info-tile">
                  <span className="label">Created Date</span>
                  <span className="val">{caseItem.createdDate}</span>
                </div>
                <div className="info-tile">
                  <span className="label">Action Deadline</span>
                  <span className="val" style={{ color: '#fb923c' }}>{caseItem.actionDeadline}</span>
                </div>
              </div>

              <div style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '16px', borderRadius: '8px', marginBottom: '20px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <h4 style={{ margin: '0 0 8px 0', fontSize: '0.85rem', color: '#c7d2fe' }}>Case Summary & Trigger Reason</h4>
                <p style={{ margin: 0, fontSize: '0.8rem', color: '#e2e8f0', lineHeight: 1.5 }}>
                  {caseItem.description}
                </p>
              </div>

              {/* Status Update & Reassignment Controls */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <form onSubmit={handleStatusSubmit} style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <h4 style={{ margin: '0 0 10px 0', fontSize: '0.85rem', color: '#c7d2fe' }}>Transition Case Status</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <select
                      value={selectedNewStatus}
                      onChange={(e) => setSelectedNewStatus(e.target.value)}
                      className="form-select"
                    >
                      {Object.keys(caseStatuses).map((k) => (
                        <option key={k} value={k}>{caseStatuses[k].label}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      placeholder="Reason for status update (auto-logged in Audit Trail)..."
                      value={statusReason}
                      onChange={(e) => setStatusReason(e.target.value)}
                      className="form-input"
                    />
                    <button type="submit" className="case-action-btn primary" style={{ justifyContent: 'center' }}>
                      Update Status & Log Audit
                    </button>
                  </div>
                </form>

                <form onSubmit={handleReassignSubmit} style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <h4 style={{ margin: '0 0 10px 0', fontSize: '0.85rem', color: '#c7d2fe' }}>Reassign Case Officer</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <input
                      type="text"
                      value={reassignOfficer}
                      onChange={(e) => setReassignOfficer(e.target.value)}
                      placeholder="Enter new officer name..."
                      className="form-input"
                    />
                    <button type="submit" className="case-action-btn" style={{ justifyContent: 'center' }}>
                      Reassign Officer & Record Event
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* 2. AI ANALYSIS TAB */}
          {activeTab === 'ai-analysis' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(99,102,241,0.2)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h4 style={{ margin: 0, color: '#818cf8', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <BrainCircuit size={18} /> Neural Risk Decomposition Engine
                  </h4>
                  <span className="case-risk-badge" style={{ backgroundColor: '#ef4444', color: '#fff' }}>
                    Risk Index: {caseItem.riskScore}/100
                  </span>
                </div>
                <p style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                  The AI Risk Lab continuously analyzes multi-vector signals including payment velocity, physical milestone completion, vendor concentration, and satellite GIS reconciliation.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
                <div className="info-tile">
                  <span className="label">Anomaly Vector</span>
                  <span className="val">{caseItem.category}</span>
                </div>
                <div className="info-tile">
                  <span className="label">Confidence Score</span>
                  <span className="val" style={{ color: '#10b981' }}>98.4% (Verified)</span>
                </div>
                <div className="info-tile">
                  <span className="label">Recommended Action</span>
                  <span className="val" style={{ color: '#f87171' }}>Field Inspection & Escrow Hold</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '10px' }}>
                <button
                  onClick={() => onOpenXAI(caseItem)}
                  className="case-action-btn primary"
                  style={{ padding: '10px 20px', fontSize: '0.85rem' }}
                >
                  <BrainCircuit size={16} /> Open Full Explainable AI (XAI) Panel
                </button>
              </div>
            </div>
          )}

          {/* 3. COMPLIANCE TAB */}
          {activeTab === 'compliance' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <h4 style={{ margin: '0 0 10px 0', color: '#c7d2fe', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ShieldCheck size={18} color="#10b981" /> Statutory MPLADS Guidelines Evaluation
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px' }}>
                    <span style={{ fontSize: '0.8rem', color: '#e2e8f0' }}>Administrative Sanction within 45 days</span>
                    <span style={{ color: '#10b981', fontWeight: 600, fontSize: '0.75rem' }}>COMPLIANT</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px' }}>
                    <span style={{ fontSize: '0.8rem', color: '#e2e8f0' }}>Measurement Book (MB) Recording</span>
                    <span style={{ color: '#ef4444', fontWeight: 600, fontSize: '0.75rem' }}>FLAGGED: INCOMPLETE</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px' }}>
                    <span style={{ fontSize: '0.8rem', color: '#e2e8f0' }}>ISRO Bhuvan Geo-Tag EXIF Verification</span>
                    <span style={{ color: '#f59e0b', fontWeight: 600, fontSize: '0.75rem' }}>PENDING RE-VERIFICATION</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', background: 'rgba(255,255,255,0.02)', borderRadius: '6px' }}>
                    <span style={{ fontSize: '0.8rem', color: '#e2e8f0' }}>Single Vendor Concentration Threshold</span>
                    <span style={{ color: '#10b981', fontWeight: 600, fontSize: '0.75rem' }}>WITHIN 25% LIMIT</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 4. EVIDENCE TAB */}
          {activeTab === 'evidence' && (
            <div>
              <div className="evidence-items-grid">
                {(!caseItem.evidence || caseItem.evidence.length === 0) ? (
                  <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
                    <Paperclip size={32} style={{ margin: '0 auto 8px auto', display: 'block' }} />
                    <p style={{ margin: 0 }}>No forensic evidence attached yet. Upload files below.</p>
                  </div>
                ) : (
                  caseItem.evidence.map((ev) => (
                    <div key={ev.id} className="evidence-card">
                      <div className="evidence-icon-box">
                        <Paperclip size={20} />
                      </div>
                      <div className="evidence-info" style={{ flex: 1 }}>
                        <h4>{ev.fileName}</h4>
                        <div className="evidence-meta">
                          <span>{ev.type}</span> • <span>{ev.uploadedDate}</span> by {ev.uploadedBy}
                        </div>
                        <p className="evidence-desc">{ev.description}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Upload Evidence Form */}
              <form onSubmit={handleEvidenceSubmit} style={{ background: 'rgba(15, 23, 42, 0.7)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <h4 style={{ margin: '0 0 12px 0', fontSize: '0.85rem', color: '#c7d2fe', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Upload size={16} /> Attach Forensic Evidence / Metadata Record
                </h4>
                <div className="form-group-row">
                  <div className="form-field">
                    <label>File Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. site_inspection_drone_sep2.mp4"
                      value={evidenceForm.fileName}
                      onChange={(e) => setEvidenceForm({ ...evidenceForm, fileName: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div className="form-field">
                    <label>Evidence Type</label>
                    <select
                      value={evidenceForm.type}
                      onChange={(e) => setEvidenceForm({ ...evidenceForm, type: e.target.value })}
                      className="form-select"
                    >
                      {evidenceTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="form-field" style={{ marginTop: '10px' }}>
                  <label>Evidence Description & Finding Summary</label>
                  <input
                    type="text"
                    placeholder="Provide details about what this evidence demonstrates..."
                    value={evidenceForm.description}
                    onChange={(e) => setEvidenceForm({ ...evidenceForm, description: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="submit" className="case-action-btn primary">
                    <Upload size={14} /> Upload Evidence & Record in Audit Trail
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 5. INVESTIGATION NOTES TAB */}
          {activeTab === 'notes' && (
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                {(!caseItem.notes || caseItem.notes.length === 0) ? (
                  <div style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
                    <MessageSquare size={32} style={{ margin: '0 auto 8px auto', display: 'block' }} />
                    <p style={{ margin: 0 }}>No officer notes recorded yet.</p>
                  </div>
                ) : (
                  caseItem.notes.map((note) => (
                    <div key={note.id} style={{ background: 'rgba(15, 23, 42, 0.7)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', padding: '14px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span style={{ fontWeight: 600, color: '#818cf8', fontSize: '0.8rem' }}>{note.author}</span>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{note.date} at {note.time}</span>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.8rem', color: '#e2e8f0', lineHeight: 1.4 }}>
                        {note.content}
                      </p>
                    </div>
                  ))
                )}
              </div>

              {/* Add Note Form */}
              <form onSubmit={handleNoteSubmit} style={{ background: 'rgba(15, 23, 42, 0.7)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <h4 style={{ margin: '0 0 10px 0', fontSize: '0.85rem', color: '#c7d2fe' }}>Add Investigation Finding Note</h4>
                <textarea
                  rows={3}
                  placeholder="Record investigative observation, witness account, contractor statement..."
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  className="form-textarea"
                />
                <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="submit" className="case-action-btn primary">
                    <MessageSquare size={14} /> Add Note & Append to Timeline
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* 6. TIMELINE TAB */}
          {activeTab === 'timeline' && (
            <div className="investigation-timeline-flow">
              {(!caseItem.investigationTimeline || caseItem.investigationTimeline.length === 0) ? (
                <div style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
                  <History size={32} style={{ margin: '0 auto 8px auto', display: 'block' }} />
                  <p style={{ margin: 0 }}>Timeline initialized with Case Creation.</p>
                </div>
              ) : (
                caseItem.investigationTimeline.map((item, idx) => (
                  <div key={idx} className="timeline-event-card">
                    <div className="timeline-event-dot" />
                    <div className="timeline-event-header">
                      <span className="timeline-event-title">{item.event}</span>
                      <span className="timeline-event-time">{item.date} {item.time && `• ${item.time}`}</span>
                    </div>
                    <div className="timeline-event-actor">Actor / Authority: {item.actor}</div>
                    <p className="timeline-event-details">{item.details}</p>
                  </div>
                ))
              )}
            </div>
          )}

          {/* 7. ACTIONS TAKEN TAB */}
          {activeTab === 'actions' && (
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                {(!caseItem.actionsTaken || caseItem.actionsTaken.length === 0) ? (
                  <div style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
                    <Activity size={32} style={{ margin: '0 auto 8px auto', display: 'block' }} />
                    <p style={{ margin: 0 }}>No formal enforcement actions enacted yet.</p>
                  </div>
                ) : (
                  caseItem.actionsTaken.map((act) => (
                    <div key={act.id} style={{ background: 'rgba(15, 23, 42, 0.7)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', padding: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                          <span style={{ fontWeight: 600, color: '#f87171', fontSize: '0.85rem' }}>{act.action}</span>
                          <span style={{ fontSize: '0.7rem', color: '#10b981', background: 'rgba(16, 185, 129, 0.12)', padding: '2px 8px', borderRadius: '4px' }}>
                            {act.status}
                          </span>
                        </div>
                        <p style={{ margin: 0, fontSize: '0.8rem', color: '#cbd5e1' }}>{act.description}</p>
                      </div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{act.date}</span>
                    </div>
                  ))
                )}
              </div>

              {/* Add Action Form */}
              <form onSubmit={handleActionSubmit} style={{ background: 'rgba(15, 23, 42, 0.7)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <h4 style={{ margin: '0 0 12px 0', fontSize: '0.85rem', color: '#c7d2fe' }}>Enact Corrective / Enforcement Action</h4>
                <div className="form-group-row">
                  <div className="form-field">
                    <label>Action Directive</label>
                    <select
                      value={actionForm.action}
                      onChange={(e) => setActionForm({ ...actionForm, action: e.target.value })}
                      className="form-select"
                    >
                      <option value="Payment Hold">Payment Hold / Milestone Freeze</option>
                      <option value="Show-Cause Notice">Issue Statutory Show-Cause Notice</option>
                      <option value="Vendor Blacklisting Inquiry">Initiate Vendor Blacklisting Inquiry</option>
                      <option value="Physical Audit Board">Convene Physical Technical Audit Board</option>
                      <option value="Work Consolidation">Order Work Consolidation</option>
                      <option value="Fund Recovery Order">Issue Fund Recovery Order</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Action Status</label>
                    <select
                      value={actionForm.status}
                      onChange={(e) => setActionForm({ ...actionForm, status: e.target.value })}
                      className="form-select"
                    >
                      <option value="In Progress">In Progress</option>
                      <option value="Initiated">Initiated</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                </div>
                <div className="form-field" style={{ marginTop: '10px' }}>
                  <label>Enforcement Directive Details</label>
                  <input
                    type="text"
                    required
                    placeholder="Specify administrative order reference and officer directions..."
                    value={actionForm.description}
                    onChange={(e) => setActionForm({ ...actionForm, description: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'flex-end' }}>
                  <button type="submit" className="case-action-btn primary">
                    <Activity size={14} /> Enact Action & Append to Case Record
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
