import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ShieldAlert,
  FileSpreadsheet,
  History,
  Lock,
  Search,
  CheckCircle2,
  AlertOctagon,
  FileText,
  Fingerprint,
  Scale,
  Download,
  FolderLock,
  ChevronRight,
  ShieldCheck,
  Eye
} from 'lucide-react';
import MetricCard from '../../../components/MetricCard/MetricCard';
import ChartCard from '../../../components/ChartCard/ChartCard';
import { masterProjectsData } from '../../../data/masterProjectsData';
import { useApp } from '../../../context/AppContext';

export default function AuditorDashboard() {
  const navigate = useNavigate();
  const { cases, auditLogs } = useApp();

  // Fraud / high risk projects
  const highRiskProjects = masterProjectsData.filter((p) => p.riskScore >= 70);
  const fraudCases = (cases || []).filter((c) => c.category === 'Payment Fraud' || c.category === 'Duplicate Work' || c.category === 'Cost Overrun');

  // Forensic Evidence Files
  const evidenceFiles = [
    {
      id: 'EVID-CAG-901',
      title: 'Geotag Exif Metadata Mismatch Report - Ward 14 Community Center',
      hash: 'SHA256: 4f9a88bc3910...',
      uploadedBy: 'Forensic Audit Cell (Central)',
      date: '02-Mar-2026',
      status: 'VERIFIED_CHAIN_OF_CUSTODY'
    },
    {
      id: 'EVID-CAG-902',
      title: 'Duplicate Bill Voucher Invoices #INV-8834 & #INV-8839 (Apex Infra)',
      hash: 'SHA256: 9e3c21a0019b...',
      uploadedBy: 'Principal Director of Audit',
      date: '28-Feb-2026',
      status: 'VERIFIED_CHAIN_OF_CUSTODY'
    },
    {
      id: 'EVID-CAG-903',
      title: 'Material Testing Laboratory Certificate (Sub-standard Bitumen Core)',
      hash: 'SHA256: a12d6f789e02...',
      uploadedBy: 'Senior Vigilance Inspector',
      date: '24-Feb-2026',
      status: 'VERIFIED_CHAIN_OF_CUSTODY'
    }
  ];

  return (
    <div className="auditor-dashboard">
      {/* Hero Banner */}
      <div className="authority-hero-banner auditor-banner">
        <div className="hero-banner-content">
          <div className="banner-badge-row">
            <span className="command-tag auditor-tag">
              <Scale size={14} /> CAG STATUTORY & VIGILANCE AUDIT
            </span>
            <span className="data-scope-pill">JURISDICTION: ALL INDIA AUDIT SAMPLING & FORENSIC DOSSIERS</span>
          </div>
          <h2 className="authority-hero-title">VIGILANCE & STATUTORY AUDIT COMMAND</h2>
          <p className="authority-hero-sub">
            Independent Forensic Audit Sampling, Chain-of-Custody Evidence Locker, Tamper-Evident Event Ledger & Compliance Red Flags.
          </p>
        </div>
        <div className="hero-actions-cluster">
          <button className="btn btn-danger" onClick={() => navigate('/fraud-radar')}>
            <ShieldAlert size={16} /> Forensic Fraud Radar
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/audit-trail')}>
            <History size={16} /> Immutable Audit Trail
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="home-metrics-grid">
        <MetricCard
          icon={FolderLock}
          label="Total Sampled Projects"
          value="1,480"
          trend="up"
          trendValue="10% Mandatory CAG Sample"
          accent="purple"
          delay={0.1}
        />
        <MetricCard
          icon={AlertOctagon}
          label="Suspected Fraud Inquiries"
          value={fraudCases.length}
          trend="up"
          trendValue="Forensic Tracing"
          accent="critical"
          delay={0.2}
        />
        <MetricCard
          icon={Fingerprint}
          label="Secured Evidence Files"
          value="48 Artifacts"
          trend="up"
          trendValue="SHA-256 Hashed"
          accent="cyan"
          delay={0.3}
        />
        <MetricCard
          icon={History}
          label="Audit Trail Events"
          value={(auditLogs || []).length + 38}
          trend="up"
          trendValue="Tamper-Evident"
          accent="safe"
          delay={0.4}
        />
        <MetricCard
          icon={ShieldCheck}
          label="Statutory Sanction Rate"
          value="98.2%"
          trend="up"
          trendValue="Guidelines Compliant"
          accent="safe"
          delay={0.5}
        />
        <MetricCard
          icon={FileSpreadsheet}
          label="CAG Red Flags Issued"
          value="7 Notices"
          trend="down"
          trendValue="Action Enforced"
          accent="warning"
          delay={0.6}
        />
      </div>

      {/* Grid: Fraud Inquiries & Evidence Locker */}
      <div className="grid-2-cols" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: 'var(--space-4)', margin: 'var(--space-5) 0' }}>
        {/* Fraud Cases Inquiries */}
        <div className="card command-section-card">
          <div className="card-header-flex">
            <div>
              <h3 className="card-title"><ShieldAlert size={18} color="var(--status-critical)" /> Active Forensic Cases Under CAG Audit</h3>
              <p className="card-subtitle">Suspected payment anomalies, duplicate works & contract inflation</p>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/case-management')}>
              View All Cases <ChevronRight size={14} />
            </button>
          </div>

          <div className="fraud-cases-list">
            {(fraudCases.length > 0 ? fraudCases : cases || []).slice(0, 4).map((c) => (
              <div key={c.id} className="fraud-case-item">
                <div className="case-item-head">
                  <span className="case-id-badge">{c.id}</span>
                  <strong className="case-title">{c.title}</strong>
                </div>
                <div className="case-item-meta">
                  <span>Category: <strong>{c.category}</strong></span>
                  <span>District: <strong>{c.district}, {c.state}</strong></span>
                  <span className="badge badge-critical">{c.priority || 'HIGH'} PRIORITY</span>
                </div>
                <div className="case-item-footer">
                  <small>Assigned: {c.assignedOfficer?.name || 'Vigilance Officer'}</small>
                  <button className="btn btn-ghost btn-xs" onClick={() => navigate('/case-management')}>
                    Open Case Dossier →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Evidence Locker */}
        <div className="card command-section-card">
          <div className="card-header-flex">
            <div>
              <h3 className="card-title"><Fingerprint size={18} color="var(--cyan)" /> Evidence Locker & Chain of Custody</h3>
              <p className="card-subtitle">Digitally signed inspection vouchers, lab certificates & geotag logs</p>
            </div>
          </div>

          <div className="evidence-list-wrap">
            {evidenceFiles.map((ev) => (
              <div key={ev.id} className="evidence-item-card">
                <div className="ev-head">
                  <span className="ev-id">{ev.id}</span>
                  <span className="badge badge-safe">{ev.status.replace(/_/g, ' ')}</span>
                </div>
                <h4 className="ev-title">{ev.title}</h4>
                <div className="ev-hash-row">
                  <code>{ev.hash}</code>
                </div>
                <div className="ev-footer">
                  <small>{ev.uploadedBy} • {ev.date}</small>
                  <button className="btn btn-ghost btn-xs" onClick={() => alert(`Inspecting forensic artifact: ${ev.title}`)}>
                    <Eye size={13} /> View
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
