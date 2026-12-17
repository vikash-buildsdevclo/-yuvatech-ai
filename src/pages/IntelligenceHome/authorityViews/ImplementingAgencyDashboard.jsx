import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  HardHat,
  Building,
  CheckCircle2,
  Clock,
  UploadCloud,
  FileCheck2,
  Camera,
  Layers,
  ChevronRight,
  TrendingUp,
  PlusCircle,
  FileText,
  X,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import MetricCard from '../../../components/MetricCard/MetricCard';
import ChartCard from '../../../components/ChartCard/ChartCard';
import { masterProjectsData } from '../../../data/masterProjectsData';
import { useApp } from '../../../context/AppContext';

export default function ImplementingAgencyDashboard() {
  const navigate = useNavigate();
  const { currentRole, addAuditLog } = useApp();

  // Assigned active packages
  const [assignedProjects, setAssignedProjects] = useState([
    {
      id: 'PKG-MPRRDA-01',
      name: 'Construction of All-Weather Bituminous Road - Sihora to Umaria (8.4 km)',
      district: 'Jabalpur',
      costCr: 3.45,
      billedCr: 2.10,
      physicalProgress: 68,
      status: 'In Progress',
      milestones: [
        { name: 'Earthwork & Sub-base', completed: true, date: '15-Dec-2025' },
        { name: 'WBM Grading Layer', completed: true, date: '20-Jan-2026' },
        { name: 'Bituminous Macadam Laying', completed: false, date: 'Due 15-Mar-2026' },
        { name: 'Signage & Handover', completed: false, date: 'Due 30-Apr-2026' }
      ]
    },
    {
      id: 'PKG-MPRRDA-02',
      name: 'Overhead RCC Water Tank & Gravity Pipeline Network - Ward 18',
      district: 'Bhopal',
      costCr: 1.85,
      billedCr: 1.40,
      physicalProgress: 82,
      status: 'In Progress',
      milestones: [
        { name: 'Foundation Piling & Raft', completed: true, date: '10-Nov-2025' },
        { name: 'Staging & Column Superstructure', completed: true, date: '05-Jan-2026' },
        { name: 'Container Dome & Hydro-test', completed: true, date: '18-Feb-2026' },
        { name: 'Distribution Pipeline Grid', completed: false, date: 'Due 25-Mar-2026' }
      ]
    },
    {
      id: 'PKG-MPRRDA-03',
      name: 'Model Higher Secondary Science Wing & Smart Classroom Complex',
      district: 'Bhopal',
      costCr: 2.20,
      billedCr: 0.85,
      physicalProgress: 45,
      status: 'In Progress',
      milestones: [
        { name: 'Foundation Excavation & Plinth', completed: true, date: '12-Jan-2026' },
        { name: 'Brickwork & Lintel Beam Casting', completed: false, date: 'Due 20-Mar-2026' },
        { name: 'Roof Slab & Electrical Conduiting', completed: false, date: 'Due 15-Apr-2026' },
        { name: 'Lab Fittings & Final Handover', completed: false, date: 'Due 30-May-2026' }
      ]
    }
  ]);

  // Modal State for Updating Progress / Uploading Evidence
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalMode, setModalMode] = useState('PROGRESS'); // 'PROGRESS' | 'EVIDENCE'
  const [progressInput, setProgressInput] = useState('');
  const [measurementBookNo, setMeasurementBookNo] = useState('');
  const [docName, setDocName] = useState('');
  const [docFile, setDocFile] = useState(null);

  const handleOpenUpdateModal = (proj, mode = 'PROGRESS') => {
    setSelectedProject(proj);
    setModalMode(mode);
    setProgressInput(proj.physicalProgress.toString());
    setMeasurementBookNo(`MB-${proj.id.split('-')[1]}-2026`);
    setDocName('');
    setDocFile(null);
  };

  const handleSaveProgress = (e) => {
    e.preventDefault();
    if (!selectedProject) return;

    const updatedProgress = Math.min(100, Math.max(0, parseInt(progressInput) || selectedProject.physicalProgress));
    
    setAssignedProjects(
      assignedProjects.map((p) =>
        p.id === selectedProject.id
          ? {
              ...p,
              physicalProgress: updatedProgress,
              status: updatedProgress === 100 ? 'Completed' : 'In Progress'
            }
          : p
      )
    );

    addAuditLog?.(
      'PROGRESS_RECORDED',
      `Executing Agency updated ${selectedProject.id} physical progress to ${updatedProgress}% (MB Entry: ${measurementBookNo})`,
      { projectId: selectedProject.id, progress: updatedProgress }
    );

    alert(`Progress for ${selectedProject.id} recorded successfully! Physical Progress: ${updatedProgress}%`);
    setSelectedProject(null);
  };

  const handleUploadEvidence = (e) => {
    e.preventDefault();
    if (!selectedProject || !docName.trim()) return;

    addAuditLog?.(
      'EVIDENCE_SUBMITTED',
      `Executing Agency uploaded on-site verification document: ${docName} for ${selectedProject.id}`,
      { projectId: selectedProject.id, document: docName }
    );

    alert(`Geotagged Inspection Document "${docName}" successfully uploaded to District Portal!`);
    setSelectedProject(null);
  };

  return (
    <div className="implementing-agency-dashboard">
      {/* Hero Banner */}
      <div className="authority-hero-banner agency-banner">
        <div className="hero-banner-content">
          <div className="banner-badge-row">
            <span className="command-tag agency-tag">
              <HardHat size={14} /> EXECUTING & GROUND IMPLEMENTING DIVISION
            </span>
            <span className="data-scope-pill">ASSIGNED CIVIL & WORKS PACKAGES</span>
          </div>
          <h2 className="authority-hero-title">WORKS EXECUTION & MILESTONE HUB</h2>
          <p className="authority-hero-sub">
            Contractor Measurement Book (MB) Recording, Milestone Certification, Physical Progress Tracking & Site Geotag Uploads.
          </p>
        </div>
        <div className="hero-actions-cluster">
          <button className="btn btn-primary" onClick={() => handleOpenUpdateModal(assignedProjects[0], 'PROGRESS')}>
            <TrendingUp size={16} /> Update Progress
          </button>
          <button className="btn btn-secondary" onClick={() => handleOpenUpdateModal(assignedProjects[0], 'EVIDENCE')}>
            <UploadCloud size={16} /> Upload Site Evidence
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="home-metrics-grid">
        <MetricCard
          icon={HardHat}
          label="Assigned Packages"
          value={assignedProjects.length}
          trend="up"
          trendValue="Active Contracts"
          accent="cyan"
          delay={0.1}
        />
        <MetricCard
          icon={Building}
          label="Contract Value"
          value="₹7.50 Cr"
          trend="up"
          trendValue="Sanctioned"
          accent="purple"
          delay={0.2}
        />
        <MetricCard
          icon={CheckCircle2}
          label="Avg Physical Progress"
          value="65%"
          trend="up"
          trendValue="On Track"
          accent="safe"
          delay={0.3}
        />
        <MetricCard
          icon={FileCheck2}
          label="MB Submissions"
          value="18 Books"
          trend="up"
          trendValue="Verified by SDO"
          accent="safe"
          delay={0.4}
        />
        <MetricCard
          icon={Camera}
          label="Geotagged Site Photos"
          value="34 Uploaded"
          trend="up"
          trendValue="GPS Certified"
          accent="cyan"
          delay={0.5}
        />
      </div>

      {/* Assigned Packages Grid with Milestones & Fast Action */}
      <div className="card command-section-card" style={{ marginTop: 'var(--space-4)' }}>
        <div className="card-header-flex">
          <div>
            <h3 className="card-title"><Layers size={18} color="var(--accent-purple)" /> Active Assigned Execution Packages</h3>
            <p className="card-subtitle">Ground execution status, milestone pacing, and measurement records</p>
          </div>
        </div>

        <div className="agency-packages-grid">
          {assignedProjects.map((pkg) => (
            <div key={pkg.id} className="agency-pkg-card">
              <div className="pkg-head">
                <div>
                  <span className="pkg-id-tag">{pkg.id}</span>
                  <h4 className="pkg-name">{pkg.name}</h4>
                  <div className="pkg-location">Location: <strong>{pkg.district} District</strong></div>
                </div>
                <div className="pkg-progress-circle">
                  <span className="progress-num">{pkg.physicalProgress}%</span>
                  <small>Completed</small>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="pkg-progress-track">
                <div className="pkg-progress-bar" style={{ width: `${pkg.physicalProgress}%` }} />
              </div>

              {/* Milestones Checklist */}
              <div className="pkg-milestones-list">
                <h5 className="milestones-heading">Contract Milestones:</h5>
                {pkg.milestones.map((m, i) => (
                  <div key={i} className={`milestone-item ${m.completed ? 'done' : 'pending'}`}>
                    <span className="milestone-bullet">{m.completed ? '✓' : '○'}</span>
                    <span className="milestone-name">{m.name}</span>
                    <span className="milestone-date">{m.date}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pkg-actions-row">
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() => handleOpenUpdateModal(pkg, 'PROGRESS')}
                >
                  <TrendingUp size={14} /> Update Progress & MB
                </button>
                <button
                  className="btn btn-sm btn-secondary"
                  onClick={() => handleOpenUpdateModal(pkg, 'EVIDENCE')}
                >
                  <Camera size={14} /> Upload Site Photos
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Update Progress / Evidence Upload Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
            <motion.div
              className="modal-container agency-action-modal"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
            >
              <div className="modal-header">
                <div>
                  <h3 className="modal-title">
                    {modalMode === 'PROGRESS' ? 'Record Progress & MB Entry' : 'Upload Geotagged Site Evidence'}
                  </h3>
                  <p className="modal-subtitle">{selectedProject.name} ({selectedProject.id})</p>
                </div>
                <button className="btn-icon" onClick={() => setSelectedProject(null)}>
                  <X size={18} />
                </button>
              </div>

              <div className="modal-body">
                {modalMode === 'PROGRESS' ? (
                  <form onSubmit={handleSaveProgress}>
                    <div className="form-group" style={{ marginBottom: '14px' }}>
                      <label className="input-label">Physical Progress Completed (%)</label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        className="input-field"
                        value={progressInput}
                        onChange={(e) => setProgressInput(e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-group" style={{ marginBottom: '14px' }}>
                      <label className="input-label">Measurement Book (MB) Reference No.</label>
                      <input
                        type="text"
                        className="input-field"
                        value={measurementBookNo}
                        onChange={(e) => setMeasurementBookNo(e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-group" style={{ marginBottom: '18px' }}>
                      <label className="input-label">Ground Inspection Remarks</label>
                      <textarea
                        className="input-field"
                        rows="3"
                        placeholder="Detail materials inspected, test cube strength, site weather conditions..."
                        defaultValue="All layer compacting tests cleared with satisfactory core density."
                      />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                      <button type="button" className="btn btn-ghost" onClick={() => setSelectedProject(null)}>
                        Cancel
                      </button>
                      <button type="submit" className="btn btn-primary">
                        <CheckCircle2 size={16} /> Commit Progress to Ledger
                      </button>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleUploadEvidence}>
                    <div className="form-group" style={{ marginBottom: '14px' }}>
                      <label className="input-label">Document / Photo Title</label>
                      <input
                        type="text"
                        className="input-field"
                        placeholder="e.g. Foundation excavation geotagged photo #04"
                        value={docName}
                        onChange={(e) => setDocName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-group" style={{ marginBottom: '14px' }}>
                      <label className="input-label">Document Category</label>
                      <select className="input-field">
                        <option>Geotagged Site Photo with GPS Exif</option>
                        <option>Measurement Book (MB) Signed Copy</option>
                        <option>Material Quality Testing Certificate</option>
                        <option>Material Inward Invoice</option>
                      </select>
                    </div>

                    <div className="upload-dropzone-box" style={{ padding: '24px', border: '2px dashed rgba(255,255,255,0.15)', borderRadius: '8px', textAlign: 'center', marginBottom: '18px', background: 'rgba(255,255,255,0.02)' }}>
                      <Camera size={32} color="var(--cyan)" style={{ margin: '0 auto 8px' }} />
                      <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Click or Drag GPS Geotagged Photo / PDF Voucher</p>
                      <small style={{ color: 'var(--text-tertiary)' }}>Auto-validates GPS lat/long within 50m of sanction coordinates</small>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                      <button type="button" className="btn btn-ghost" onClick={() => setSelectedProject(null)}>
                        Cancel
                      </button>
                      <button type="submit" className="btn btn-primary">
                        <UploadCloud size={16} /> Upload & Certify
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
