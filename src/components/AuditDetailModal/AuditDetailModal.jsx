import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  DollarSign,
  AlertTriangle,
  Target,
  BrainCircuit,
  Eye,
  ExternalLink,
  ShieldAlert,
  ArrowRight,
  CheckCircle2,
  X,
  Building2,
  MapPin,
  User,
  Calendar,
  Layers,
  FileCheck,
  ShieldCheck
} from 'lucide-react';
import Modal from '../Modal/Modal';
import RiskBadge from '../RiskBadge/RiskBadge';

export default function AuditDetailModal({ isOpen, onClose, auditRecord, onOpenReportPreview }) {
  const [activeTab, setActiveTab] = useState('summary');

  if (!auditRecord) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`${auditRecord.auditId} — AUDIT DETAILS DOSSIER`}
      size="lg"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
        {/* Header Hero Banner */}
        <div
          style={{
            background: 'var(--surface-800)',
            border: '1px solid rgba(124, 77, 255, 0.3)',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-6)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 'var(--space-4)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-2)' }}>
              <span className="tag tag-purple">{auditRecord.auditType}</span>
              <span className="tag tag-cyan">{auditRecord.status}</span>
              <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                {auditRecord.auditId}
              </span>
            </div>

            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--weight-bold)', color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>
              {auditRecord.project}
            </h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
              <span><MapPin size={13} style={{ display: 'inline', verticalAlign: 'middle' }} /> {auditRecord.district}, {auditRecord.state}</span>
              <span><User size={13} style={{ display: 'inline', verticalAlign: 'middle' }} /> {auditRecord.auditor}</span>
              <span><Calendar size={13} style={{ display: 'inline', verticalAlign: 'middle' }} /> {auditRecord.auditDate}</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 'var(--space-2)' }}>
            <RiskBadge
              level={auditRecord.riskLevel === 'CRITICAL' || auditRecord.riskScore > 80 ? 'critical' : 'high'}
              label={`${auditRecord.riskLevel} (${auditRecord.riskScore}/100)`}
              size="md"
            />
            <button
              className="btn btn-xs btn-secondary"
              style={{ marginTop: '4px' }}
              onClick={() => onOpenReportPreview && onOpenReportPreview(auditRecord)}
            >
              <Eye size={12} /> Preview Report
            </button>
          </div>
        </div>

        {/* Tab Navigation for 9 Required Audit Sections */}
        <div
          style={{
            display: 'flex',
            gap: 'var(--space-2)',
            background: 'var(--surface-700)',
            padding: 'var(--space-2)',
            borderRadius: 'var(--radius-lg)',
            overflowX: 'auto'
          }}
        >
          <button
            className={`btn btn-sm ${activeTab === 'summary' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('summary')}
          >
            Audit Summary
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'project' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('project')}
          >
            Project Details
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'financial' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('financial')}
          >
            Financial Findings
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'compliance' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('compliance')}
          >
            Compliance Findings
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'airisk' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('airisk')}
          >
            AI Risk Analysis
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'evidence' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('evidence')}
          >
            Evidence
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'timeline' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('timeline')}
          >
            Timeline
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'notes' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('notes')}
          >
            Auditor Notes
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'recommendation' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('recommendation')}
          >
            Recommendations
          </button>
        </div>

        {/* Tab Content Panes */}
        <div style={{ background: 'var(--surface-750)', padding: 'var(--space-5)', borderRadius: 'var(--radius-lg)', minHeight: '220px' }}>
          {activeTab === 'summary' && (
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--cyan)', marginBottom: 'var(--space-2)' }}>
                AUDIT EXECUTIVE SUMMARY
              </h4>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: 'var(--space-4)' }}>
                {auditRecord.summary || auditRecord.findings}
              </p>
              <div style={{ background: 'var(--surface-800)', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--accent-purple)' }}>
                <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>PRIMARY FINDING:</span>
                <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--text-primary)', marginTop: '2px' }}>
                  {auditRecord.findings}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'project' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              <div>
                <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>PROJECT NAME</div>
                <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: 'var(--space-3)' }}>{auditRecord.project}</div>
                <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>STATE & DISTRICT</div>
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{auditRecord.district}, {auditRecord.state}</div>
              </div>
              <div>
                <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>AUDITING AUTHORITY</div>
                <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--cyan)', marginBottom: 'var(--space-3)' }}>{auditRecord.auditor}</div>
                <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>AUDIT DATE</div>
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{auditRecord.auditDate}</div>
              </div>
            </div>
          )}

          {activeTab === 'financial' && (
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--status-critical)', marginBottom: 'var(--space-3)' }}>
                FINANCIAL FORENSIC FINDINGS
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {(auditRecord.financialFindings || [
                  'Cost inflation over sanctioned DPR detected.',
                  'Milestone disbursal velocity registered 2.4 standard deviations above baseline.'
                ]).map((ff, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)', fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                    <DollarSign size={15} color="var(--status-critical)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{ff}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'compliance' && (
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--status-warning)', marginBottom: 'var(--space-3)' }}>
                STATUTORY COMPLIANCE FINDINGS
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {(auditRecord.complianceFindings || [
                  'Violation of Paragraph 6.4 of MoSPI MPLADS operational guidelines.',
                  'Missing latitude/longitude camera EXIF geotags.'
                ]).map((cf, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)', fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                    <AlertTriangle size={15} color="var(--status-warning)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{cf}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'airisk' && (
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--accent-purple-300)', marginBottom: 'var(--space-3)' }}>
                NEURAL AI RISK ANALYSIS
              </h4>
              <div
                style={{
                  background: 'rgba(124, 77, 255, 0.1)',
                  border: '1px solid rgba(124, 77, 255, 0.3)',
                  padding: 'var(--space-4)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--accent-purple-300)',
                  lineHeight: '1.6'
                }}
              >
                <BrainCircuit size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                <strong>Neural Evaluation:</strong> {auditRecord.aiRiskAnalysis || `Composite Risk Index evaluated at ${auditRecord.riskScore}/100. High probability of drawdown leakage.`}
              </div>
            </div>
          )}

          {activeTab === 'evidence' && (
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--cyan)', marginBottom: 'var(--space-3)' }}>
                VERIFIED AUDIT EVIDENCE TRAIL
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {(auditRecord.evidence || [
                  'Cost curve escalated 54% over 14 regional benchmark projects.',
                  'Measurement Book entries lack mandatory engineer signature.'
                ]).map((ev, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)', fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={15} color="var(--cyan)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{ev}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'timeline' && (
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: 'var(--space-3)' }}>
                AUDIT CHRONOLOGY TIMELINE
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {(auditRecord.timeline || [
                  { date: '2024-11-10', event: 'Sanction Order Issued' },
                  { date: auditRecord.auditDate, event: 'Audit Inspection Logged' }
                ]).map((tl, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', fontSize: 'var(--text-xs)' }}>
                    <Calendar size={14} color="var(--cyan)" />
                    <span style={{ color: 'var(--text-muted)', width: '85px' }}>{tl.date}</span>
                    <span style={{ color: 'var(--text-primary)' }}>{tl.event}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notes' && (
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: 'var(--space-3)' }}>
                OFFICIAL AUDITOR NOTES
              </h4>
              <div style={{ background: 'var(--surface-800)', padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                <FileCheck size={16} color="var(--cyan)" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                {auditRecord.auditorNotes || `Official audit note recorded by ${auditRecord.auditor}. Recommend administrative freeze and detailed forensic review.`}
              </div>
            </div>
          )}

          {activeTab === 'recommendation' && (
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--status-safe)', marginBottom: 'var(--space-3)' }}>
                STATUTORY RECOMMENDATIONS
              </h4>
              <div
                style={{
                  background: 'rgba(52, 211, 153, 0.1)',
                  border: '1px solid rgba(52, 211, 153, 0.3)',
                  padding: 'var(--space-4)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--status-safe)',
                  lineHeight: '1.6'
                }}
              >
                <Target size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '8px' }} />
                <strong>Directive:</strong> {auditRecord.recommendation}
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
