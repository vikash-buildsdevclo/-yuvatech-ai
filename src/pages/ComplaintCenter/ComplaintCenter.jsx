import React, { useState, useEffect, useMemo } from 'react';
import {
  FilePlus,
  ShieldAlert,
  Search,
  Filter,
  Eye,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FolderKanban,
  FileText,
  Building,
  MapPin,
  Calendar,
  Lock,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import PageHeader from '../../components/PageHeader/PageHeader';
import RiskBadge from '../../components/RiskBadge/RiskBadge';
import ExportButton from '../../components/ExportButton/ExportButton';
import Modal from '../../components/Modal/Modal';
import ComplaintModal from '../../components/ComplaintModal/ComplaintModal';
import { getStoredComplaints } from '../../data/complaintsData';
import './ComplaintCenter.css';

export default function ComplaintCenter() {
  const [complaints, setComplaints] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [isNewComplaintOpen, setIsNewComplaintOpen] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  useEffect(() => {
    setComplaints(getStoredComplaints());
  }, []);

  const handleComplaintAdded = (newComplaint) => {
    setComplaints((prev) => [newComplaint, ...prev]);
  };

  const filteredComplaints = useMemo(() => {
    return complaints.filter((c) => {
      const term = searchTerm.toLowerCase();
      const matchesSearch =
        !term ||
        c.title.toLowerCase().includes(term) ||
        c.id.toLowerCase().includes(term) ||
        c.district.toLowerCase().includes(term) ||
        c.project.toLowerCase().includes(term);

      const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
      const matchesCategory = categoryFilter === 'All' || c.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [complaints, searchTerm, statusFilter, categoryFilter]);

  const categoriesList = [
    'All',
    'Project Related',
    'Fund Misuse',
    'Payment Issue',
    'Duplicate Work',
    'Delay',
    'Quality Issue',
    'Corruption Suspicion'
  ];

  const statusesList = ['All', 'Submitted', 'Under Review', 'Investigation', 'Resolved', 'Closed'];

  return (
    <div className="page-container complaint-center-page">
      <PageHeader
        title="COMPLAINT & CITIZEN VIGILANCE CENTER"
        subtitle="Public Grievance Redressal, Whistleblower Integrity Reporting & Independent Third-Party Audit Tracking."
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button
              className="btn btn-primary btn-file-complaint"
              onClick={() => setIsNewComplaintOpen(true)}
            >
              <FilePlus size={16} />
              <span>+ FILE MANUAL COMPLAINT</span>
            </button>
            <ExportButton data={filteredComplaints} filename="mplads-complaints-audit-ledger" />
          </div>
        }
      />

      {/* Top Status Counters */}
      <div className="complaint-metrics-row">
        <div className="complaint-metric-card">
          <span className="metric-label">Total Registered Grievances</span>
          <span className="metric-val text-purple">{complaints.length}</span>
          <span className="metric-sub">Central Vigilance Queue</span>
        </div>
        <div className="complaint-metric-card">
          <span className="metric-label">Under Active Investigation</span>
          <span className="metric-val text-critical">
            {complaints.filter((c) => c.status === 'Investigation').length}
          </span>
          <span className="metric-sub">CVC & Anti-Corruption Bureau</span>
        </div>
        <div className="complaint-metric-card">
          <span className="metric-label">Under Administrative Review</span>
          <span className="metric-val text-warning">
            {complaints.filter((c) => c.status === 'Under Review' || c.status === 'Submitted').length}
          </span>
          <span className="metric-sub">District Planning Officers</span>
        </div>
        <div className="complaint-metric-card">
          <span className="metric-label">Successfully Resolved</span>
          <span className="metric-val text-safe">
            {complaints.filter((c) => c.status === 'Resolved' || c.status === 'Closed').length}
          </span>
          <span className="metric-sub">Redressal Rate: 82%</span>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="complaints-controls-card">
        <div className="search-bar-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search grievances by Complaint ID, Keyword, District, or Project Name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filters-row">
          <div className="category-chips-scroll">
            {categoriesList.map((cat) => (
              <button
                key={cat}
                className={`complaint-filter-chip ${categoryFilter === cat ? 'active' : ''}`}
                onClick={() => setCategoryFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="status-select-wrap">
            <select
              className="status-dropdown"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              {statusesList.map((st) => (
                <option key={st} value={st}>Status: {st}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Complaints Tracking Table */}
      <div className="complaints-table-container">
        <div className="table-header-title">
          <h4>MY COMPLAINTS & GRIEVANCE TRACKING REGISTER</h4>
          <span>Showing {filteredComplaints.length} Records</span>
        </div>

        <div className="table-responsive">
          <table className="complaints-table">
            <thead>
              <tr>
                <th>Complaint ID</th>
                <th>Title / Incident Summary</th>
                <th>Category</th>
                <th>Associated Project</th>
                <th>Filing Date</th>
                <th>Priority</th>
                <th>Redressal Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredComplaints.map((cmp) => (
                <tr key={cmp.id} onClick={() => setSelectedComplaint(cmp)}>
                  <td>
                    <code className="cmp-id-code">{cmp.id}</code>
                  </td>
                  <td>
                    <div className="cmp-title-cell">
                      <strong>{cmp.title}</strong>
                      <small>{cmp.district}, {cmp.state}</small>
                    </div>
                  </td>
                  <td>
                    <span className="cmp-category-tag">{cmp.category}</span>
                  </td>
                  <td className="truncate-project-cell">{cmp.project}</td>
                  <td>{cmp.date}</td>
                  <td>
                    <span className={`priority-tag priority-${cmp.priority.toLowerCase()}`}>
                      {cmp.priority}
                    </span>
                  </td>
                  <td>
                    <span className={`status-pill status-${cmp.status.toLowerCase().replace(/\s+/g, '-')}`}>
                      {cmp.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-sm btn-ghost btn-inspect-cmp">
                      Inspect <Eye size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* File New Complaint Modal */}
      <ComplaintModal
        isOpen={isNewComplaintOpen}
        onClose={() => setIsNewComplaintOpen(false)}
        onComplaintAdded={handleComplaintAdded}
      />

      {/* Complaint Detail Inspection Modal */}
      {selectedComplaint && (
        <Modal
          isOpen={Boolean(selectedComplaint)}
          onClose={() => setSelectedComplaint(null)}
          title={`Grievance Dossier — ${selectedComplaint.id}`}
          size="md"
        >
          <div className="complaint-detail-dossier">
            <div className="dossier-top-badge-row">
              <span className={`priority-tag priority-${selectedComplaint.priority.toLowerCase()}`}>
                {selectedComplaint.priority} Priority
              </span>
              <span className={`status-pill status-${selectedComplaint.status.toLowerCase().replace(/\s+/g, '-')}`}>
                Status: {selectedComplaint.status}
              </span>
              <span className="dossier-cat-badge">{selectedComplaint.category}</span>
            </div>

            <h3 className="dossier-title">{selectedComplaint.title}</h3>

            <div className="dossier-meta-grid">
              <div className="meta-box">
                <MapPin size={14} />
                <div>
                  <small>Location</small>
                  <span>{selectedComplaint.district}, {selectedComplaint.state}</span>
                </div>
              </div>
              <div className="meta-box">
                <FolderKanban size={14} />
                <div>
                  <small>Linked Project</small>
                  <span>{selectedComplaint.project}</span>
                </div>
              </div>
              <div className="meta-box">
                <Calendar size={14} />
                <div>
                  <small>Date Logged</small>
                  <span>{selectedComplaint.date}</span>
                </div>
              </div>
              <div className="meta-box">
                <Lock size={14} />
                <div>
                  <small>Complainant</small>
                  <span>{selectedComplaint.complainantName}</span>
                </div>
              </div>
            </div>

            <div className="dossier-description-card">
              <h4>Grievance Statement</h4>
              <p>{selectedComplaint.description}</p>
            </div>

            <div className="dossier-investigation-card">
              <h4>Investigation Notes & Nodal Action</h4>
              <p>{selectedComplaint.investigationNotes || 'Currently under formal verification by District Planning Authority.'}</p>
            </div>

            {/* Attached Evidence */}
            {selectedComplaint.evidenceFiles && selectedComplaint.evidenceFiles.length > 0 && (
              <div className="dossier-evidence-section">
                <h4>Attached Evidence & Exhibits</h4>
                <div className="evidence-files-list">
                  {selectedComplaint.evidenceFiles.map((file, idx) => (
                    <div key={idx} className="evidence-file-item">
                      <FileText size={14} className="icon-cyan" />
                      <span>{file}</span>
                      <span className="verified-badge">SHA-256 Verified</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Timeline */}
            <div className="dossier-timeline-section">
              <h4>Audit Trail Timeline</h4>
              <div className="audit-timeline-flow">
                {selectedComplaint.timeline &&
                  selectedComplaint.timeline.map((step, idx) => (
                    <div key={idx} className="timeline-event">
                      <div className="event-dot" />
                      <div className="event-body">
                        <strong>{step.action}</strong>
                        <small>{step.date}</small>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <div className="dossier-footer-actions">
              <button className="btn btn-secondary btn-sm" onClick={() => setSelectedComplaint(null)}>
                Close
              </button>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  alert(`Dispatched inquiry reminder for ${selectedComplaint.id} to District Planning Officer.`);
                  setSelectedComplaint(null);
                }}
              >
                Send Urgent Nodal Reminder
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
