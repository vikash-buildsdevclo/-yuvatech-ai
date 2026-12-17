import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  History,
  Shield,
  Filter,
  Search,
  Download,
  Calendar,
  User,
  Clock,
  ArrowRight,
  ListFilter,
  CheckCircle2,
  AlertTriangle,
  FileSpreadsheet,
  Layers,
  Database,
  Eye,
  Activity,
  UserCheck,
  Server
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { auditActions, auditRoles, filterAuditLogs, downloadAuditLogsCSV } from '../../utils/auditTrailEngine';
import PageHeader from '../../components/PageHeader/PageHeader';
import Modal from '../../components/Modal/Modal';
import './AuditTrail.css';

export default function AuditTrail() {
  const { auditLogs, addToast } = useApp();

  // View state: 'timeline' | 'table'
  const [viewMode, setViewMode] = useState('timeline');

  // Filters
  const [selectedActor, setSelectedActor] = useState('ALL');
  const [selectedAction, setSelectedAction] = useState('ALL');
  const [selectedEntityType, setSelectedEntityType] = useState('ALL');
  const [selectedSeverity, setSelectedSeverity] = useState('ALL');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Selected Log Detail Modal
  const [selectedLog, setSelectedLog] = useState(null);

  // Filtered Logs
  const filteredLogs = useMemo(() => {
    return filterAuditLogs(auditLogs, {
      actor: selectedActor,
      action: selectedAction,
      entityType: selectedEntityType,
      severity: selectedSeverity,
      fromDate: fromDate || null,
      toDate: toDate || null,
      searchTerm
    });
  }, [auditLogs, selectedActor, selectedAction, selectedEntityType, selectedSeverity, fromDate, toDate, searchTerm]);

  // Statistics
  const stats = useMemo(() => {
    return {
      total: auditLogs.length,
      today: auditLogs.filter(l => {
        const d = new Date(l.timestamp);
        const today = new Date();
        return d.toDateString() === today.toDateString();
      }).length,
      cases: auditLogs.filter(l => l.entityType === 'Case').length,
      critical: auditLogs.filter(l => l.severity === 'CRITICAL').length
    };
  }, [auditLogs]);

  // Unique Actors
  const uniqueActors = useMemo(() => {
    return ['ALL', ...new Set(auditLogs.map(l => l.actor).filter(Boolean))];
  }, [auditLogs]);

  const uniqueEntityTypes = useMemo(() => {
    return ['ALL', ...new Set(auditLogs.map(l => l.entityType).filter(Boolean))];
  }, [auditLogs]);

  const handleReset = () => {
    setSelectedActor('ALL');
    setSelectedAction('ALL');
    setSelectedEntityType('ALL');
    setSelectedSeverity('ALL');
    setFromDate('');
    setToDate('');
    setSearchTerm('');
  };

  const handleExport = () => {
    downloadAuditLogsCSV(filteredLogs);
    addToast({
      title: 'Audit Trail Exported',
      message: `Exported ${filteredLogs.length} verified audit records to CSV.`,
      type: 'success'
    });
  };

  return (
    <div className="audit-trail-page">
      <PageHeader
        title="Complete Audit Trail"
        subtitle="Cryptographically Recorded Activity Log — Tracking WHO, WHAT, WHEN, and WHY"
        icon={<History size={24} />}
      />

      {/* KPI CARDS */}
      <motion.div
        className="audit-kpi-grid"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="audit-kpi-card">
          <div className="audit-kpi-header">
            <span className="audit-kpi-label">Total Audit Events</span>
            <History size={18} color="#3b82f6" />
          </div>
          <div className="audit-kpi-value">{stats.total}</div>
          <div className="audit-kpi-subtext">Tamper-evident system logs</div>
        </div>

        <div className="audit-kpi-card">
          <div className="audit-kpi-header">
            <span className="audit-kpi-label">Today's Activity</span>
            <Clock size={18} color="#10b981" />
          </div>
          <div className="audit-kpi-value" style={{ color: '#10b981' }}>{stats.today}</div>
          <div className="audit-kpi-subtext">Recorded in current session</div>
        </div>

        <div className="audit-kpi-card">
          <div className="audit-kpi-header">
            <span className="audit-kpi-label">Case Inquiries Logged</span>
            <Shield size={18} color="#8b5cf6" />
          </div>
          <div className="audit-kpi-value" style={{ color: '#8b5cf6' }}>{stats.cases}</div>
          <div className="audit-kpi-subtext">Investigation lifecycle actions</div>
        </div>

        <div className="audit-kpi-card">
          <div className="audit-kpi-header">
            <span className="audit-kpi-label">Critical Severity Events</span>
            <AlertTriangle size={18} color="#ef4444" />
          </div>
          <div className="audit-kpi-value" style={{ color: '#ef4444' }}>{stats.critical}</div>
          <div className="audit-kpi-subtext">High priority escalations & holds</div>
        </div>
      </motion.div>

      {/* CONTROLS & FILTER BAR */}
      <motion.div
        className="audit-controls-bar"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05 }}
      >
        <div className="audit-search-box">
          <Search size={16} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Search by Actor, Entity ID, Action, or Reason..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="audit-filter-group">
          <select
            value={selectedActor}
            onChange={(e) => setSelectedActor(e.target.value)}
            className="audit-select"
          >
            <option value="ALL">All Actors</option>
            {uniqueActors.filter(a => a !== 'ALL').map(act => (
              <option key={act} value={act}>{act}</option>
            ))}
          </select>

          <select
            value={selectedAction}
            onChange={(e) => setSelectedAction(e.target.value)}
            className="audit-select"
          >
            <option value="ALL">All Actions</option>
            {auditActions.map(act => (
              <option key={act} value={act}>{act.replace(/_/g, ' ')}</option>
            ))}
          </select>

          <select
            value={selectedEntityType}
            onChange={(e) => setSelectedEntityType(e.target.value)}
            className="audit-select"
          >
            <option value="ALL">All Entity Types</option>
            {uniqueEntityTypes.filter(e => e !== 'ALL').map(ent => (
              <option key={ent} value={ent}>{ent}</option>
            ))}
          </select>

          <select
            value={selectedSeverity}
            onChange={(e) => setSelectedSeverity(e.target.value)}
            className="audit-select"
          >
            <option value="ALL">All Severities</option>
            <option value="CRITICAL">Critical</option>
            <option value="HIGH">High</option>
            <option value="MEDIUM">Medium</option>
            <option value="LOW">Low</option>
          </select>

          <button onClick={handleReset} className="case-action-btn" title="Reset filters">
            <Filter size={14} /> Reset
          </button>

          <button onClick={handleExport} className="case-action-btn" title="Download Verified CSV">
            <Download size={14} /> Export CSV
          </button>

          <div className="audit-view-toggle">
            <button
              className={`audit-toggle-btn ${viewMode === 'timeline' ? 'active' : ''}`}
              onClick={() => setViewMode('timeline')}
            >
              <Clock size={14} /> Timeline
            </button>
            <button
              className={`audit-toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
              onClick={() => setViewMode('table')}
            >
              <ListFilter size={14} /> Table
            </button>
          </div>
        </div>
      </motion.div>

      {/* VIEW MODES */}
      {viewMode === 'timeline' ? (
        <motion.div
          className="audit-timeline-container"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {filteredLogs.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', background: 'var(--surface-secondary)', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
              <History size={36} color="var(--text-muted)" style={{ margin: '0 auto 8px auto', display: 'block' }} />
              <div style={{ color: 'var(--text-primary)', fontWeight: 600 }}>No Audit Records Found</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Try clearing filters or search keywords.</div>
            </div>
          ) : (
            filteredLogs.map((log) => (
              <div key={log.id} className="audit-timeline-card">
                <div
                  className="audit-timeline-dot"
                  style={{
                    backgroundColor: log.severity === 'CRITICAL' ? '#ef4444' : log.severity === 'HIGH' ? '#f97316' : '#3b82f6'
                  }}
                />
                <div className="audit-timeline-header">
                  <div className="audit-actor-badge">
                    <UserCheck size={16} />
                    <span>{log.actor}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 400 }}>({log.actorRole})</span>
                  </div>
                  <div className="audit-time-stamp">
                    <Clock size={12} />
                    <span>{log.dateFormatted} at {log.timeFormatted}</span>
                  </div>
                </div>

                <div className="audit-event-title">{log.actionTitle || log.action.replace(/_/g, ' ')}</div>

                {log.previousValue && log.newValue && (
                  <div className="audit-transition-box">
                    <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>STATUS TRANSITION:</span>
                    <span className="audit-val-prev">FROM: {log.previousValue}</span>
                    <ArrowRight size={14} color="var(--text-muted)" />
                    <span className="audit-val-new">TO: {log.newValue}</span>
                  </div>
                )}

                <p className="audit-reason-text">
                  <strong style={{ color: '#93c5fd' }}>Reason / Details: </strong>
                  {log.reason || log.details}
                </p>

                <div className="audit-meta-footer">
                  <span>
                    Entity: <strong>{log.entityType}</strong> {log.entityId && `[${log.entityId}]`} {log.entityName && `— ${log.entityName}`}
                  </span>
                  <span>IP: {log.ipAddress} • Log ID: {log.id}</span>
                </div>
              </div>
            ))
          )}
        </motion.div>
      ) : (
        <motion.div
          className="audit-table-card"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div className="case-table-wrapper">
            <table className="audit-data-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Actor / Role</th>
                  <th>Action</th>
                  <th>Entity</th>
                  <th>Transition</th>
                  <th>Reason</th>
                  <th>Severity</th>
                  <th style={{ textAlign: 'right' }}>Log ID</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan={8} style={{ textAlign: 'center', padding: '30px', color: 'var(--text-muted)' }}>
                      No audit records matching criteria.
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((log) => (
                    <tr key={log.id}>
                      <td style={{ whiteSpace: 'nowrap', fontFamily: 'var(--font-mono)' }}>
                        {log.dateFormatted} <br />
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>{log.timeFormatted}</span>
                      </td>
                      <td>
                        <strong>{log.actor}</strong>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{log.actorRole}</div>
                      </td>
                      <td>
                        <span style={{ fontWeight: 600, color: '#93c5fd' }}>{log.actionTitle || log.action}</span>
                      </td>
                      <td>
                        <span className="case-category-badge">{log.entityType}</span>
                        {log.entityId && <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{log.entityId}</div>}
                      </td>
                      <td>
                        {log.previousValue && log.newValue ? (
                          <div style={{ fontSize: '0.7rem' }}>
                            <span style={{ color: '#f87171' }}>{log.previousValue}</span> → <span style={{ color: '#34d399' }}>{log.newValue}</span>
                          </div>
                        ) : (
                          <span style={{ color: 'var(--text-muted)' }}>-</span>
                        )}
                      </td>
                      <td style={{ maxWidth: '280px' }}>
                        <span style={{ fontSize: '0.75rem', color: '#cbd5e1' }}>{log.reason || log.details}</span>
                      </td>
                      <td>
                        <span
                          className="case-risk-badge"
                          style={{
                            backgroundColor: log.severity === 'CRITICAL' ? 'rgba(239,68,68,0.2)' : log.severity === 'HIGH' ? 'rgba(249,115,22,0.2)' : 'rgba(59,130,246,0.2)',
                            color: log.severity === 'CRITICAL' ? '#f87171' : log.severity === 'HIGH' ? '#fb923c' : '#60a5fa',
                            border: '1px solid currentColor'
                          }}
                        >
                          {log.severity}
                        </span>
                      </td>
                      <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {log.id}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
    </div>
  );
}
