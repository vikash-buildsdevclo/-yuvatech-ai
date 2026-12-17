import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  Clock,
  DollarSign,
  TrendingUp,
  MapPin,
  User,
  ShieldCheck,
  BrainCircuit,
  FileText,
  Activity,
  ArrowRight,
  ExternalLink,
  Layers,
  Image as ImageIcon
} from 'lucide-react';
import Modal from '../Modal/Modal';
import RiskBadge from '../RiskBadge/RiskBadge';
import ExplainableRiskPanel from '../ExplainableRiskPanel/ExplainableRiskPanel';
import WorkMilestoneTracker from '../WorkMilestoneTracker/WorkMilestoneTracker';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import './ProjectDetailModal.css';

export default function ProjectDetailModal({ isOpen, onClose, project, onSelectSimilar }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [showXAIModal, setShowXAIModal] = useState(false);
  const { createCase } = useApp();
  const navigate = useNavigate();

  if (!project) return null;

  const handleCreateCaseFromProject = () => {
    createCase({
      projectId: project.id,
      projectName: project.name,
      state: project.state,
      district: project.district,
      riskScore: project.riskScore || 70,
      category: project.riskScore > 75 ? 'Payment Fraud' : 'Compliance Violation',
      priority: project.riskScore > 75 ? 'CRITICAL' : 'HIGH',
      assignedOfficer: 'District Monitoring Officer',
      description: `Case initiated from Project Dossier for ${project.name}. Risk Score: ${project.riskScore}/100. AI confidence: ${project.aiConfidence || '96.8%'}.`,
      sourceAlert: `PROJ-${project.id}`,
      sourceModule: 'Project Dossier'
    });
    onClose();
    navigate('/case-management');
  };

  const tabs = [
    { id: 'overview', label: 'Project Overview' },
    { id: 'financials', label: 'Financial Details' },
    { id: 'progress', label: 'Progress & Timeline' },
    { id: 'payments', label: 'Payment History' },
    { id: 'ai-risk', label: 'AI Risk Analysis' },
    { id: 'compliance', label: 'Compliance & Geo' },
    { id: 'geo-location', label: 'GEO LOCATION' },
  ];

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title={`${project.id} — Project Intelligence Dossier`}
        size="lg"
      >
        <div className="project-modal-wrapper">
          {/* Top Header Banner */}
          <div className="project-modal-hero">
            <div className="hero-left">
              <div className="hero-tags-row">
                <span className="tag tag-purple">{project.category}</span>
                <span className="tag tag-cyan">{project.house || 'Lok Sabha'}</span>
                <span className="hero-district-badge">
                  <MapPin size={12} /> {project.district}, {project.state}
                </span>
              </div>
              <h2 className="hero-project-title">{project.name}</h2>
              <div className="hero-mp-meta">
                <User size={14} className="hero-icon" />
                <span>Sanctioned by: <strong>{project.mpName || project.mp}</strong></span>
                <span className="bullet-sep">•</span>
                <span>Vendor: <strong>{project.vendor}</strong></span>
              </div>
            </div>

            <div className="hero-right">
              <RiskBadge
                level={project.riskScore > 70 ? 'critical' : project.riskScore > 40 ? 'high' : 'safe'}
                label={`${project.riskLevel || (project.riskScore > 70 ? 'High' : 'Low')} Risk (${project.riskScore}/100)`}
                size="md"
              />
              <div className="hero-ai-badge">
                <BrainCircuit size={13} />
                <span>AI Confidence: <strong>{project.aiConfidence || '96.8%'}</strong></span>
              </div>
              <div style={{ display: 'flex', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
                <button
                  className="btn btn-primary btn-xs"
                  onClick={() => setShowXAIModal(true)}
                >
                  <BrainCircuit size={13} /> Why Flagged? (XAI)
                </button>
                <button
                  className="btn btn-secondary btn-xs"
                  style={{ background: '#4f46e5', color: '#fff' }}
                  onClick={handleCreateCaseFromProject}
                >
                  <FileText size={13} /> Create Case
                </button>
              </div>
            </div>
          </div>

        {/* Tab Navigation */}
        <div className="project-modal-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`project-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Panes */}
        <div className="project-modal-pane">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="tab-content"
              >
                <div className="overview-section">
                  <h4>Detailed Objective & Scope</h4>
                  <p className="overview-desc-text">
                    {project.description ||
                      `Implementation of strategic ${project.category.toLowerCase()} infrastructure in ${project.district}, ${project.state}. Built under statutory MPLADS parliamentary guidelines.`}
                  </p>
                </div>

                {/* Quick KPIs */}
                <div className="overview-kpis-grid">
                  <div className="overview-kpi-card">
                    <span className="kpi-label">Sanction Amount</span>
                    <span className="kpi-value highlight-purple">₹{project.sanctionAmount || project.allocatedCr} L</span>
                    <small>MoSPI Sanction Order</small>
                  </div>
                  <div className="overview-kpi-card">
                    <span className="kpi-label">Actual Expenditure</span>
                    <span className="kpi-value highlight-cyan">₹{project.expenditure || project.spentCr} L</span>
                    <small>PFMS Reconciled</small>
                  </div>
                  <div className="overview-kpi-card">
                    <span className="kpi-label">Remaining Balance</span>
                    <span className="kpi-value">₹{project.remainingFund || (project.sanctionAmount - project.expenditure).toFixed(1)} L</span>
                    <small>Escrow Treasury</small>
                  </div>
                  <div className="overview-kpi-card">
                    <span className="kpi-label">Fund Utilization</span>
                    <span className="kpi-value highlight-safe">{project.fundUtilization || project.utilization}%</span>
                    <small>Pacing Velocity</small>
                  </div>
                </div>

                {/* Work Photos Placeholder Gallery */}
                <div className="work-photos-section">
                  <div className="photos-header">
                    <h4>Geo-Tagged Site Photo Logs</h4>
                    <span className="tag tag-safe">Verified via ISRO Bhuvan</span>
                  </div>
                  <div className="work-photos-grid">
                    <div className="photo-card">
                      <div className="photo-placeholder">
                        <ImageIcon size={24} />
                        <span>Pre-Construction Survey</span>
                      </div>
                      <span className="photo-caption">{project.startDate} • Stage 1 Inspection</span>
                    </div>
                    <div className="photo-card">
                      <div className="photo-placeholder active-stage">
                        <ImageIcon size={24} />
                        <span>Civil Superstructure Execution</span>
                      </div>
                      <span className="photo-caption">Current Phase • 100% Geo-Aligned</span>
                    </div>
                    <div className="photo-card">
                      <div className="photo-placeholder">
                        <ImageIcon size={24} />
                        <span>Third-Party Engineer Review</span>
                      </div>
                      <span className="photo-caption">Scheduled Milestone Verification</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'financials' && (
              <motion.div
                key="financials"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="tab-content"
              >
                <div className="financials-breakdown-card">
                  <h4>Fiscal Ledger & Fund Trajectory</h4>
                  <div className="financials-row-item">
                    <span>Central Government Allocation (MoSPI):</span>
                    <strong>₹{project.sanctionAmount} Lakhs</strong>
                  </div>
                  <div className="financials-row-item">
                    <span>Disbursed to District Authority Escrow:</span>
                    <strong>₹{project.sanctionAmount} Lakhs</strong>
                  </div>
                  <div className="financials-row-item">
                    <span>Contractor Invoiced & Cleared:</span>
                    <strong className="text-cyan">₹{project.expenditure} Lakhs</strong>
                  </div>
                  <div className="financials-row-item">
                    <span>Undrawn Contingency / Balance:</span>
                    <strong className="text-safe">₹{project.remainingFund || (project.sanctionAmount - project.expenditure).toFixed(1)} Lakhs</strong>
                  </div>
                  <div className="financials-row-item">
                    <span>Cumulative Utilization Rate:</span>
                    <strong className="text-purple">{project.fundUtilization || project.utilization}%</strong>
                  </div>
                </div>

                <div className="financial-status-alert">
                  <CheckCircle2 size={18} className="icon-safe" />
                  <div>
                    <strong>PFMS Treasury Reconciliation Status: MATCHED</strong>
                    <p>Zero unrecorded transfers found. Milestone releases synchronized with municipal engineer measurement book entries.</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'progress' && (
              <motion.div
                key="progress"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="tab-content"
              >
                <WorkMilestoneTracker project={project} />
              </motion.div>
            )}

            {activeTab === 'payments' && (
              <motion.div
                key="payments"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="tab-content"
              >
                <div className="payment-history-table-box">
                  <h4>Disbursement & Transaction Ledger</h4>
                  <table className="payments-table">
                    <thead>
                      <tr>
                        <th>Milestone Description</th>
                        <th>Amount (₹ L)</th>
                        <th>Cleared Date</th>
                        <th>Payment Status</th>
                        <th>PFMS Reference ID</th>
                      </tr>
                    </thead>
                    <tbody>
                      {project.paymentHistory && project.paymentHistory.length > 0 ? (
                        project.paymentHistory.map((pmt, idx) => (
                          <tr key={idx}>
                            <td><strong>{pmt.milestone}</strong></td>
                            <td>₹{pmt.amount} L</td>
                            <td>{pmt.date}</td>
                            <td>
                              <span className={`pmt-status-tag ${pmt.status === 'Cleared' ? 'cleared' : 'pending'}`}>
                                {pmt.status}
                              </span>
                            </td>
                            <td><code>{pmt.ref}</code></td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td>Initial Sanction Disbursement (50%)</td>
                          <td>₹{(project.expenditure * 0.5).toFixed(1)} L</td>
                          <td>{project.startDate}</td>
                          <td><span className="pmt-status-tag cleared">Cleared</span></td>
                          <td><code>PFMS-AUTO-0182</code></td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {activeTab === 'ai-risk' && (
              <motion.div
                key="ai-risk"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="tab-content"
              >
                <div className="ai-risk-overview-grid">
                  <div className="ai-risk-card">
                    <span className="risk-metric-title">Composite Risk Score</span>
                    <div className="risk-metric-val">{project.riskScore}/100</div>
                    <span className="risk-metric-caption">{project.riskLevel || (project.riskScore > 70 ? 'High Risk' : 'Low Risk')}</span>
                  </div>

                  <div className="ai-risk-card">
                    <span className="risk-metric-title">Delay Prediction</span>
                    <div className="risk-metric-val">{project.delayPrediction?.expectedDelayDays || (project.status === 'Delayed' ? 45 : 0)} Days</div>
                    <span className="risk-metric-caption">Predicted Schedule Slippage</span>
                  </div>

                  <div className="ai-risk-card">
                    <span className="risk-metric-title">Weather Disruptions</span>
                    <div className="risk-metric-val text-safe">{project.delayPrediction?.weatherRisk || 'Low'}</div>
                    <span className="risk-metric-caption">Monsoon Risk Index</span>
                  </div>

                  <div className="ai-risk-card">
                    <span className="risk-metric-title">Vendor Concentration</span>
                    <div className="risk-metric-val text-cyan">Normal</div>
                    <span className="risk-metric-caption">Cartel Anomaly Check</span>
                  </div>
                </div>

                <div className="ai-insight-box">
                  <BrainCircuit size={20} className="icon-purple" />
                  <div>
                    <h4>Neural Diagnostic Summary</h4>
                    <p>{project.delayPrediction?.summary || `Project features healthy fund pacing with zero vendor concentration red-flags.`}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'compliance' && (
              <motion.div
                key="compliance"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="tab-content"
              >
                <div className="compliance-checklist-card">
                  <h4>Statutory Verification Checklist</h4>
                  <div className="check-item">
                    <CheckCircle2 size={16} className="icon-safe" />
                    <div className="check-text">
                      <strong>Valid MP Recommendation Sanction Letter</strong>
                      <span>Digitally validated against Parliament Nodal Registry</span>
                    </div>
                  </div>
                  <div className="check-item">
                    <CheckCircle2 size={16} className="icon-safe" />
                    <div className="check-text">
                      <strong>Measurement Book (MB) Verification</strong>
                      <span>Certified by District Executive Engineer</span>
                    </div>
                  </div>
                  <div className="check-item">
                    <CheckCircle2 size={16} className="icon-safe" />
                    <div className="check-text">
                      <strong>Geospatial Verification (GIS Bhuvan)</strong>
                      <span>Coordinates: {project.geoLocation?.lat}, {project.geoLocation?.lng} ({project.geoLocation?.address || `${project.district}, ${project.state}`})</span>
                    </div>
                  </div>
                </div>

                <div className="geo-location-box">
                  <MapPin size={18} className="icon-cyan" />
                  <div>
                    <strong>Geo-Telemetry Coordinates</strong>
                    <p>{project.geoLocation?.address || `${project.district}, ${project.state}`} • Lat: {project.geoLocation?.lat || 23.18}, Lng: {project.geoLocation?.lng || 79.98}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'geo-location' && (
              <motion.div
                key="geo-location"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="tab-pane-content"
              >
                <div style={{ background: 'var(--surface-750)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--glass-border)', marginBottom: 'var(--space-4)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--cyan)', marginBottom: 'var(--space-3)' }}>
                    <MapPin size={16} /> GEO LOCATION SURVEILLANCE DOSSIER
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 'var(--space-3)', background: 'var(--surface-900)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)' }}>
                    <div>
                      <span style={{ fontSize: '9px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>LATITUDE</span>
                      <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--text-primary)', fontFamily: 'monospace' }}>
                        {project.geoLocation?.lat || '23.1815'}
                      </div>
                    </div>
                    <div>
                      <span style={{ fontSize: '9px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>LONGITUDE</span>
                      <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--text-primary)', fontFamily: 'monospace' }}>
                        {project.geoLocation?.lng || '79.9864'}
                      </div>
                    </div>
                    <div>
                      <span style={{ fontSize: '9px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>DISTRICT / STATE</span>
                      <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                        {project.district}, {project.state}
                      </div>
                    </div>
                    <div>
                      <span style={{ fontSize: '9px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>VERIFICATION STATUS</span>
                      <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--status-safe)' }}>
                        {project.geoLocation?.geoTagStatus || 'VERIFIED'}
                      </div>
                    </div>
                  </div>

                  <div style={{ marginTop: 'var(--space-3)', fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                    <strong>Site Address:</strong> {project.geoLocation?.address || `${project.district} Infrastructure Block, ${project.state}`}
                  </div>
                </div>

                {/* Satellite Mini Map Preview Box */}
                <div style={{ background: '#0f172a', border: '1px solid var(--cyan)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-4)', textAlign: 'center' }}>
                  <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'bold', color: 'var(--cyan)', textTransform: 'uppercase', marginBottom: '8px' }}>
                    Satellite Coordinates Pinned: {project.geoLocation?.lat || '23.1815'}, {project.geoLocation?.lng || '79.9864'}
                  </div>
                  <div style={{ background: 'radial-gradient(circle, #1e293b 0%, #020617 100%)', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <MapPin size={32} color="var(--status-safe)" />
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-primary)', fontWeight: 'bold' }}>{project.name}</span>
                    <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Location Verified via National GIS Bhuvan Portal</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Modal>

    <ExplainableRiskPanel
      isOpen={showXAIModal}
      onClose={() => setShowXAIModal(false)}
      project={project}
    />
    </>
  );
}
