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
  Building,
  MapPin,
  User,
  Calendar,
  Layers
} from 'lucide-react';
import Modal from '../Modal/Modal';
import RiskBadge from '../RiskBadge/RiskBadge';

export default function ScenarioDetailModal({ isOpen, onClose, scenario, onOpenProject }) {
  const [activeTab, setActiveTab] = useState('evidence');

  if (!scenario) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`${scenario.id} — AI Anomaly Dossier`}
      size="lg"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
        {/* Header Hero Banner */}
        <div
          style={{
            background: 'var(--surface-800)',
            border: '1px solid rgba(244, 114, 114, 0.3)',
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
              <span className="tag tag-purple">{scenario.scenarioType || 'AI Anomaly'}</span>
              <span className="tag tag-cyan">{scenario.category}</span>
              <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                {scenario.id}
              </span>
            </div>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--weight-bold)', color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>
              {scenario.projectName}
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
              <span><MapPin size={13} style={{ display: 'inline', verticalAlign: 'middle' }} /> {scenario.location || `${scenario.district}, ${scenario.state}`}</span>
              <span><User size={13} style={{ display: 'inline', verticalAlign: 'middle' }} /> {scenario.mp}</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 'var(--space-2)' }}>
            <RiskBadge
              level={scenario.severity === 'CRITICAL' || scenario.riskScore > 80 ? 'critical' : 'high'}
              label={`${scenario.severity || 'HIGH'} (${scenario.riskScore}/100)`}
              size="md"
            />
            <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--accent-purple-300)', fontFamily: 'var(--font-mono)' }}>
              AI Confidence: <strong>{scenario.aiConfidence || '96%'}</strong>
            </div>
          </div>
        </div>

        {/* Primary Flag Alert */}
        <div
          style={{
            background: 'rgba(244, 114, 114, 0.1)',
            border: '1px solid rgba(244, 114, 114, 0.3)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-4)',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-3)',
            color: 'var(--status-critical)',
            fontSize: 'var(--text-sm)'
          }}
        >
          <ShieldAlert size={20} style={{ flexShrink: 0 }} />
          <div>
            <strong>Primary Anomaly Flag:</strong> {scenario.primaryFlag}
          </div>
        </div>

        {/* Metric Cards Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-3)' }}>
          <div style={{ background: 'var(--surface-750)', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>EXPECTED COST</div>
            <div style={{ fontSize: 'var(--text-md)', fontWeight: 'bold', color: 'var(--text-primary)' }}>{scenario.expectedCost || '₹1.8 Cr'}</div>
          </div>
          <div style={{ background: 'var(--surface-750)', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>ACTUAL COST</div>
            <div style={{ fontSize: 'var(--text-md)', fontWeight: 'bold', color: 'var(--text-primary)' }}>{scenario.actualCost || '₹3.2 Cr'}</div>
          </div>
          <div style={{ background: 'var(--surface-750)', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>DEVIATION</div>
            <div style={{ fontSize: 'var(--text-md)', fontWeight: 'bold', color: 'var(--status-critical)' }}>{scenario.deviation || '+77%'}</div>
          </div>
          <div style={{ background: 'var(--surface-750)', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>RISK SCORE</div>
            <div style={{ fontSize: 'var(--text-md)', fontWeight: 'bold', color: scenario.riskScore > 80 ? 'var(--status-critical)' : 'var(--status-warning)' }}>
              {scenario.riskScore} / 100
            </div>
          </div>
        </div>

        {/* 5 Required Detail Action Buttons Bar */}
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
            className={`btn btn-sm ${activeTab === 'evidence' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('evidence')}
          >
            <Eye size={14} /> View Evidence
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'explanation' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('explanation')}
          >
            <BrainCircuit size={14} /> AI Explanation
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'action' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('action')}
          >
            <Target size={14} /> Recommended Action
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'transactions' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('transactions')}
          >
            <DollarSign size={14} /> View Transactions
          </button>
          {onOpenProject && (
            <button
              className="btn btn-sm btn-secondary"
              onClick={() => onOpenProject(scenario)}
            >
              <ExternalLink size={14} /> Open Project
            </button>
          )}
        </div>

        {/* Tab Content Display */}
        <div style={{ background: 'var(--surface-750)', padding: 'var(--space-5)', borderRadius: 'var(--radius-lg)', minHeight: '200px' }}>
          {activeTab === 'evidence' && (
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--cyan)', marginBottom: 'var(--space-3)' }}>
                FORENSIC EVIDENCE TRAIL ({scenario.evidence?.length || 0} POINTS DETECTED)
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {(scenario.evidence || [
                  'Cost is 54% higher than 14 benchmark pipeline projects in identical topographical terrain.',
                  '₹1.15 Cr disbursed within a rapid 18-day window without concurrent physical verification geo-tags.'
                ]).map((point, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)', fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--cyan)', marginTop: '6px', flexShrink: 0 }} />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'explanation' && (
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--accent-purple-300)', marginBottom: 'var(--space-3)' }}>
                EXPLAINABLE AI (XAI) NEURAL DIAGNOSTIC REASONING
              </h4>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: 'var(--space-4)' }}>
                Our deep learning model flagged this project with {scenario.aiConfidence || '96%'} confidence by calculating vector deviations across cost velocity, geographical satellite overlap, and procurement pricing indices.
              </p>
              <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>Contributing Factors:</span>
                {(scenario.riskFactors || ['Cost Overrun (92%)', 'Rapid Drawdown Anomaly']).map((rf, rIdx) => (
                  <span key={rIdx} className="tag tag-purple">{rf}</span>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'action' && (
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--status-safe)', marginBottom: 'var(--space-3)' }}>
                RECOMMENDED VIGILANCE PROTOCOL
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
                <strong>Action Directive:</strong> {scenario.recommendedAction || 'Immediate stop-payment order on milestone tranche #4. Deploy district vigilance geo-survey with drone lidar mapping.'}
              </div>
            </div>
          )}

          {activeTab === 'transactions' && (
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: 'var(--space-3)' }}>
                PFMS DISBURSEMENT LEDGER
              </h4>
              <table className="payments-table" style={{ width: '100%', fontSize: 'var(--text-xs)' }}>
                <thead>
                  <tr>
                    <th>Milestone Voucher</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>PFMS Ref ID</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Initial Procurement Advance</td>
                    <td>{scenario.expectedCost || '₹1.2 Cr'}</td>
                    <td>2024-11-15</td>
                    <td><span className="pmt-status-tag cleared">Cleared</span></td>
                    <td><code>PFMS-AI-{scenario.id}</code></td>
                  </tr>
                  <tr>
                    <td>Phase 2 Financial Tranche</td>
                    <td>{scenario.actualCost || '₹1.8 Cr'}</td>
                    <td>2025-02-10</td>
                    <td><span className="pmt-status-tag pending">Under Audit</span></td>
                    <td><code>PFMS-AUDIT-9921</code></td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
