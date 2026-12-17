import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  AlertOctagon,
  CheckCircle2,
  Clock,
  TrendingUp,
  Filter,
  Download,
  Eye,
  BrainCircuit,
  FileText,
  Plus,
  ChevronRight,
  ChevronDown,
  X,
  Calendar,
  User,
  MapPin
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import PageHeader from '../../components/PageHeader/PageHeader';
import RiskBadge from '../../components/RiskBadge/RiskBadge';
import Modal from '../../components/Modal/Modal';
import ProjectDetailModal from '../../components/ProjectDetailModal/ProjectDetailModal';
import ExplainableRiskPanel from '../../components/ExplainableRiskPanel/ExplainableRiskPanel';
import { sampleEarlyWarnings, alertSeverities, alertStatuses, alertTypes } from '../../data/earlyWarningsData';
import { masterProjectsData } from '../../data/masterProjectsData';
import {
  getAlertStats,
  calculateDaysToDeadline,
  processAlertEscalation,
  getAlertPriority,
  getAlertTrendData,
  getAlertTypeDistribution,
  getStateWiseAlerts,
  filterAlerts,
  groupAlertsBySeverity
} from '../../utils/earlyWarningEngine';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import './EarlyWarningCenter.css';

export default function EarlyWarningCenter() {
  const navigate = useNavigate();
  // Process alerts with auto-escalation
  const processedAlerts = useMemo(() => {
    return sampleEarlyWarnings.map(alert => processAlertEscalation(alert)).sort((a, b) => {
      return getAlertPriority(b) - getAlertPriority(a);
    });
  }, []);

  const [alerts, setAlerts] = useState(processedAlerts);
  const [filterState, setFilterState] = useState(null);
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [showAlertDetail, setShowAlertDetail] = useState(false);
  const [showProjectDetail, setShowProjectDetail] = useState(false);
  const [showXAI, setShowXAI] = useState(false);
  const [targetProject, setTargetProject] = useState(null);
  const { addToast, createCase } = useApp();

  // Get KPI stats
  const stats = useMemo(() => getAlertStats(alerts), [alerts]);

  // Get filtered alerts
  const filteredAlerts = useMemo(() => {
    const criteria = {
      severity: filterSeverity === 'all' ? null : filterSeverity,
      status: filterStatus === 'all' ? null : filterStatus,
      state: filterState,
      searchTerm
    };
    return filterAlerts(alerts, criteria).filter(a => {
      if (criteria.severity || criteria.status || criteria.state || criteria.searchTerm) {
        return true;
      }
      return true;
    });
  }, [alerts, filterSeverity, filterStatus, filterState, searchTerm]);

  // Get chart data
  const trendData = useMemo(() => getAlertTrendData(alerts), [alerts]);
  const typeDistribution = useMemo(() => getAlertTypeDistribution(alerts), [alerts]);
  const stateWiseData = useMemo(() => getStateWiseAlerts(alerts), [alerts]);
  
  const severityDistribution = useMemo(() => {
    const data = groupAlertsBySeverity(alerts);
    return [
      { name: 'Critical', value: data.CRITICAL.length, fill: '#ef4444' },
      { name: 'High', value: data.HIGH.length, fill: '#f97316' },
      { name: 'Medium', value: data.MEDIUM.length, fill: '#eab308' },
      { name: 'Low', value: data.LOW.length, fill: '#10b981' }
    ].filter(d => d.value > 0);
  }, [alerts]);

  // Handle alert actions
  const handleAcknowledge = (alert) => {
    setAlerts(prev => prev.map(a => 
      a.id === alert.id 
        ? { ...a, status: 'ACKNOWLEDGED' }
        : a
    ));
    addToast({ title: 'Alert Acknowledged', message: `Alert ${alert.alertId} acknowledged.`, type: 'success' });
  };

  const handleResolve = (alert) => {
    setAlerts(prev => prev.map(a => 
      a.id === alert.id 
        ? { ...a, status: 'RESOLVED' }
        : a
    ));
    addToast({ title: 'Alert Resolved', message: `Alert ${alert.alertId} marked as resolved.`, type: 'success' });
  };

  const handleCreateCaseFromAlert = (alert) => {
    const newCase = createCase({
      projectId: alert.projectId,
      projectName: alert.projectName,
      state: alert.state,
      district: alert.district,
      riskScore: alert.riskScore || 80,
      category: alert.alertType?.includes('Delay') ? 'Project Delay' : alert.alertType?.includes('Duplicate') ? 'Duplicate Work' : alert.alertType?.includes('Payment') ? 'Payment Fraud' : 'Cost Overrun',
      priority: alert.severity || 'CRITICAL',
      assignedOfficer: alert.assignedOfficer || 'District Monitoring Officer',
      description: `Case generated from Early Warning Alert [${alert.alertId}]. Reason: ${alert.reason}`,
      sourceAlert: alert.alertId,
      sourceModule: 'Early Warning System'
    });
    navigate('/case-management');
  };

  const handleViewProject = (alert) => {
    const project = masterProjectsData.find(p => p.id === alert.projectId);
    if (project) {
      setTargetProject(project);
      setShowProjectDetail(true);
    }
  };

  const handleViewXAI = (alert) => {
    const project = masterProjectsData.find(p => p.id === alert.projectId);
    if (project) {
      setTargetProject(project);
      setShowXAI(true);
    }
  };

  const handleExport = () => {
    const csv = [
      ['Alert ID', 'Project', 'Type', 'Severity', 'Status', 'Assigned To', 'Deadline', 'Days Until Deadline'],
      ...filteredAlerts.map(a => [
        a.alertId,
        a.projectName,
        a.alertType,
        a.severity,
        a.status,
        a.assignedOfficer,
        a.actionDeadline,
        calculateDaysToDeadline(a.actionDeadline)
      ])
    ].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Early-Warnings-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    addToast({ title: 'Export Successful', message: 'Alerts exported to CSV.', type: 'success' });
  };

  const handleResetFilters = () => {
    setFilterState(null);
    setFilterSeverity('all');
    setFilterStatus('all');
    setSearchTerm('');
    addToast({ title: 'Filters Reset', message: 'All filters have been cleared.', type: 'info' });
  };

  return (
    <div className="early-warning-page">
      <PageHeader
        title="Early Warning System"
        subtitle="Automated alert monitoring and escalation management"
        icon={<AlertTriangle size={24} />}
      />

      {/* KPI CARDS */}
      <motion.div
        className="warning-kpi-grid"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="kpi-card" style={{ borderLeft: '4px solid #ef4444' }}>
          <div className="kpi-label">Total Active Alerts</div>
          <div className="kpi-value" style={{ color: '#ef4444' }}>{stats.activeAlerts}</div>
          <div className="kpi-subtext">Requires attention</div>
        </div>

        <div className="kpi-card" style={{ borderLeft: '4px solid #ef4444' }}>
          <div className="kpi-label">Critical Alerts</div>
          <div className="kpi-value" style={{ color: '#ef4444' }}>{stats.criticalAlerts}</div>
          <div className="kpi-subtext">Immediate investigation</div>
        </div>

        <div className="kpi-card" style={{ borderLeft: '4px solid #f97316' }}>
          <div className="kpi-label">High Risk Alerts</div>
          <div className="kpi-value" style={{ color: '#f97316' }}>{stats.highRiskAlerts}</div>
          <div className="kpi-subtext">Officer action required</div>
        </div>

        <div className="kpi-card" style={{ borderLeft: '4px solid #3b82f6' }}>
          <div className="kpi-label">Escalated Alerts</div>
          <div className="kpi-value" style={{ color: '#3b82f6' }}>{stats.escalatedAlerts}</div>
          <div className="kpi-subtext">Awaiting response</div>
        </div>

        <div className="kpi-card" style={{ borderLeft: '4px solid #10b981' }}>
          <div className="kpi-label">Resolved Alerts</div>
          <div className="kpi-value" style={{ color: '#10b981' }}>{stats.resolvedAlerts}</div>
          <div className="kpi-subtext">Closed successfully</div>
        </div>

        <div className="kpi-card" style={{ borderLeft: '4px solid #8b5cf6' }}>
          <div className="kpi-label">Avg Days Overdue</div>
          <div className="kpi-value" style={{ color: '#8b5cf6' }}>{stats.averageDaysOverdue}</div>
          <div className="kpi-subtext">Past deadline</div>
        </div>
      </motion.div>

      {/* CHARTS SECTION */}
      <motion.div
        className="warning-charts-grid"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {/* Alert Trend Chart */}
        <div className="chart-card">
          <h3>Alert Trend (7 Days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
              <XAxis dataKey="date" stroke="var(--text-secondary)" fontSize={12} />
              <YAxis stroke="var(--text-secondary)" fontSize={12} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--surface-secondary)', border: '1px solid var(--border-subtle)', borderRadius: '8px' }}
                formatter={(value) => [value, 'Alerts']}
              />
              <Line type="monotone" dataKey="alerts" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Severity Distribution */}
        <div className="chart-card">
          <h3>Severity Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={severityDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {severityDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [value, 'Count']} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* State-wise Alerts */}
        <div className="chart-card" style={{ gridColumn: 'span 2' }}>
          <h3>Top 10 States by Alert Count</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stateWiseData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
              <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={11} angle={-45} textAnchor="end" height={80} />
              <YAxis stroke="var(--text-secondary)" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: 'var(--surface-secondary)', border: '1px solid var(--border-subtle)', borderRadius: '8px' }} />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* FILTER & SEARCH */}
      <motion.div
        className="warning-filter-bar"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="filter-group">
          <input
            type="text"
            placeholder="Search alerts, projects, or IDs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <label>Severity:</label>
          <select value={filterSeverity} onChange={(e) => setFilterSeverity(e.target.value)} className="filter-select">
            <option value="all">All Levels</option>
            <option value="CRITICAL">Critical</option>
            <option value="HIGH">High</option>
            <option value="MEDIUM">Medium</option>
            <option value="LOW">Low</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Status:</label>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="filter-select">
            <option value="all">All Statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="ACKNOWLEDGED">Acknowledged</option>
            <option value="UNDER_REVIEW">Under Review</option>
            <option value="ESCALATED">Escalated</option>
            <option value="RESOLVED">Resolved</option>
            <option value="CLOSED">Closed</option>
          </select>
        </div>

        <button className="btn btn-secondary" onClick={handleResetFilters}>
          <Filter size={16} />
          Reset Filters
        </button>

        <button className="btn btn-primary" onClick={handleExport}>
          <Download size={16} />
          Export
        </button>
      </motion.div>

      {/* ALERTS TABLE */}
      <motion.div
        className="warning-table-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3>Alerts ({filteredAlerts.length})</h3>
        
        {filteredAlerts.length === 0 ? (
          <div className="empty-state">
            <CheckCircle2 size={48} color="var(--text-secondary)" />
            <div className="empty-state-text">No alerts found</div>
            <div className="empty-state-subtext">All projects are in good standing</div>
          </div>
        ) : (
          <div className="warning-master-table">
            <table>
              <thead>
                <tr>
                  <th>Alert ID</th>
                  <th>Project</th>
                  <th>Alert Type</th>
                  <th>Risk Score</th>
                  <th>Severity</th>
                  <th>Assigned To</th>
                  <th>Deadline</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAlerts.map((alert) => {
                  const daysToDeadline = calculateDaysToDeadline(alert.actionDeadline);
                  return (
                    <motion.tr
                      key={alert.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={`alert-row severity-${alert.severity.toLowerCase()}`}
                    >
                      <td className="alert-id" title={alert.alertId}>{alert.alertId}</td>
                      <td className="project-name" onClick={() => setSelectedAlert(alert)}>
                        <div className="project-info-cell">
                          <div className="project-title">{alert.projectName}</div>
                          <div className="project-meta">{alert.state} • {alert.district}</div>
                        </div>
                      </td>
                      <td className="alert-type">{alert.alertType}</td>
                      <td className="risk-score">
                        <div className="score-badge" style={{ backgroundColor: alertSeverities[alert.severity]?.bgColor }}>
                          {alert.riskScore}/100
                        </div>
                      </td>
                      <td className="severity-cell">
                        <span className={`severity-badge ${alert.severity.toLowerCase()}`}>
                          {alertSeverities[alert.severity]?.label}
                        </span>
                      </td>
                      <td className="officer-name">{alert.assignedOfficer}</td>
                      <td className="deadline-cell">
                        <div className={`deadline-indicator ${daysToDeadline < 0 ? 'overdue' : ''}`}>
                          {alert.actionDeadline}
                          <span className="days-text">
                            {daysToDeadline < 0 ? `${Math.abs(daysToDeadline)}d overdue` : `${daysToDeadline}d left`}
                          </span>
                        </div>
                      </td>
                      <td className="status-cell">
                        <span className={`status-badge ${alert.status.toLowerCase()}`}>
                          {alertStatuses[alert.status]?.label}
                        </span>
                      </td>
                      <td className="actions-cell">
                        <div className="action-buttons">
                          <button
                            title="View Project"
                            onClick={() => handleViewProject(alert)}
                            className="action-btn"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            title="View AI Explanation"
                            onClick={() => handleViewXAI(alert)}
                            className="action-btn"
                          >
                            <BrainCircuit size={16} />
                          </button>
                          <button
                            title="Create Investigation Case"
                            onClick={() => handleCreateCaseFromAlert(alert)}
                            className="action-btn"
                            style={{ color: '#818cf8' }}
                          >
                            <FileText size={16} />
                          </button>
                          {alert.status === 'ACTIVE' && (
                            <button
                              title="Acknowledge"
                              onClick={() => handleAcknowledge(alert)}
                              className="action-btn"
                            >
                              <CheckCircle2 size={16} />
                            </button>
                          )}
                          {alert.status !== 'RESOLVED' && (
                            <button
                              title="Resolve"
                              onClick={() => handleResolve(alert)}
                              className="action-btn"
                            >
                              <CheckCircle2 size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>

      {/* ALERT DETAIL MODAL */}
      <AnimatePresence>
        {selectedAlert && (
          <Modal isOpen={true} onClose={() => setSelectedAlert(null)} title="Alert Details">
            <div className="alert-detail-modal">
              <div className="alert-header">
                <div className="alert-header-left">
                  <h2>{selectedAlert.projectName}</h2>
                  <div className="alert-meta">
                    <span className="alert-id">{selectedAlert.alertId}</span>
                    <span className={`severity-badge ${selectedAlert.severity.toLowerCase()}`}>
                      {alertSeverities[selectedAlert.severity]?.label}
                    </span>
                    <span className={`status-badge ${selectedAlert.status.toLowerCase()}`}>
                      {alertStatuses[selectedAlert.status]?.label}
                    </span>
                  </div>
                </div>
                <button onClick={() => setSelectedAlert(null)} className="close-btn">
                  <X size={24} />
                </button>
              </div>

              <div className="alert-body">
                <div className="alert-section">
                  <h3>Alert Information</h3>
                  <div className="info-grid">
                    <div className="info-item">
                      <label>Alert Type</label>
                      <div className="value">{selectedAlert.alertType}</div>
                    </div>
                    <div className="info-item">
                      <label>Risk Score</label>
                      <div className="value" style={{ color: alertSeverities[selectedAlert.severity]?.color }}>
                        {selectedAlert.riskScore}/100
                      </div>
                    </div>
                    <div className="info-item">
                      <label>Created</label>
                      <div className="value">{selectedAlert.createdDate}</div>
                    </div>
                    <div className="info-item">
                      <label>Deadline</label>
                      <div className="value">{selectedAlert.actionDeadline}</div>
                    </div>
                  </div>
                </div>

                <div className="alert-section">
                  <h3>Location & Assignment</h3>
                  <div className="info-grid">
                    <div className="info-item">
                      <label>State</label>
                      <div className="value">{selectedAlert.state}</div>
                    </div>
                    <div className="info-item">
                      <label>District</label>
                      <div className="value">{selectedAlert.district}</div>
                    </div>
                    <div className="info-item">
                      <label>Assigned Authority</label>
                      <div className="value">{selectedAlert.assignedAuthority}</div>
                    </div>
                    <div className="info-item">
                      <label>Assigned Officer</label>
                      <div className="value">{selectedAlert.assignedOfficer}</div>
                    </div>
                  </div>
                </div>

                <div className="alert-section">
                  <h3>Reason</h3>
                  <p className="reason-text">{selectedAlert.reason}</p>
                </div>

                <div className="alert-section">
                  <h3>Escalation History</h3>
                  <div className="escalation-timeline">
                    {selectedAlert.escalationHistory.map((event, index) => (
                      <div key={index} className="timeline-event">
                        <div className="timeline-marker"></div>
                        <div className="timeline-content">
                          <div className="timeline-time">{event.timestamp}</div>
                          <div className="timeline-message">{event.message}</div>
                          <div className="timeline-authority">{event.authority}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="alert-actions">
                  <button className="btn btn-primary" onClick={() => handleViewProject(selectedAlert)}>
                    <Eye size={16} />
                    View Project
                  </button>
                  <button className="btn btn-primary" onClick={() => handleViewXAI(selectedAlert)}>
                    <BrainCircuit size={16} />
                    View AI Explanation
                  </button>
                  <button
                    className="btn btn-primary"
                    style={{ background: '#4f46e5' }}
                    onClick={() => {
                      const alr = selectedAlert;
                      setSelectedAlert(null);
                      handleCreateCaseFromAlert(alr);
                    }}
                  >
                    <FileText size={16} />
                    Create Investigation Case
                  </button>
                  {selectedAlert.status === 'ACTIVE' && (
                    <button className="btn btn-secondary" onClick={() => handleAcknowledge(selectedAlert)}>
                      <CheckCircle2 size={16} />
                      Acknowledge
                    </button>
                  )}
                  {selectedAlert.status !== 'RESOLVED' && (
                    <button className="btn btn-secondary" onClick={() => handleResolve(selectedAlert)}>
                      <CheckCircle2 size={16} />
                      Resolve Alert
                    </button>
                  )}
                </div>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>

      {/* PROJECT DETAIL MODAL */}
      {targetProject && (
        <ProjectDetailModal
          isOpen={showProjectDetail}
          onClose={() => {
            setShowProjectDetail(false);
            setTargetProject(null);
          }}
          project={targetProject}
          allProjects={masterProjectsData}
        />
      )}

      {/* XAI MODAL */}
      {targetProject && (
        <ExplainableRiskPanel
          isOpen={showXAI}
          onClose={() => {
            setShowXAI(false);
            setTargetProject(null);
          }}
          project={targetProject}
          allProjects={masterProjectsData}
        />
      )}
    </div>
  );
}
