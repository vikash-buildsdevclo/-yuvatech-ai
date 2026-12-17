import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldAlert,
  AlertTriangle,
  BrainCircuit,
  MapPin,
  Calendar,
  DollarSign,
  User,
  Building2,
  CheckCircle2,
  FileText,
  Clock,
  Layers,
  ArrowRight,
  Target,
  ExternalLink,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import Modal from '../Modal/Modal';
import RiskBadge from '../RiskBadge/RiskBadge';
import ExplainableRiskPanel from '../ExplainableRiskPanel/ExplainableRiskPanel';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';

export default function FraudDetailModal({ isOpen, onClose, fraudRecord, onOpenProject }) {
  const [activeTab, setActiveTab] = useState('summary');
  const [showXAI, setShowXAI] = useState(false);
  const { createCase } = useApp();
  const navigate = useNavigate();

  if (!fraudRecord) return null;

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title={`${fraudRecord.caseId || fraudRecord.id} — Fraud Intelligence Profile`}
        size="lg"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          {/* Hero Banner Header */}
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
                <span className="tag tag-critical">{fraudRecord.category}</span>
                <span className="tag tag-purple">{fraudRecord.status || 'Under Investigation'}</span>
                <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  Case ID: {fraudRecord.caseId || fraudRecord.id}
                </span>
              </div>

              <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--weight-bold)', color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>
                {fraudRecord.project}
              </h2>

              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                <span><MapPin size={13} style={{ display: 'inline', verticalAlign: 'middle' }} /> {fraudRecord.district}, {fraudRecord.state}</span>
                <span><Calendar size={13} style={{ display: 'inline', verticalAlign: 'middle' }} /> Flagged: {fraudRecord.detectionDate || '2025-02-14'}</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 'var(--space-2)' }}>
              <RiskBadge
                level={fraudRecord.riskScore > 80 ? 'critical' : 'high'}
                label={`Risk Score: ${fraudRecord.riskScore}/100`}
                size="md"
              />
              <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--cyan)', fontFamily: 'var(--font-mono)' }}>
                AI Confidence: <strong>{fraudRecord.aiConfidence || '96%'}</strong>
              </div>
              <button
                className="btn btn-primary btn-xs"
                style={{ marginTop: '4px' }}
                onClick={() => setShowXAI(true)}
              >
                <BrainCircuit size={13} /> Why Flagged? (Explainable AI)
              </button>
            </div>
          </div>

        {/* Amount Involved KPI Highlight */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'var(--space-3)',
            background: 'var(--surface-750)',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-lg)'
          }}
        >
          <div>
            <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>AMOUNT INVOLVED / AT RISK</div>
            <div style={{ fontSize: 'var(--text-xl)', fontWeight: 'bold', color: 'var(--status-critical)' }}>
              {fraudRecord.amountInvolved || `₹${fraudRecord.amountNum || 1.4} Cr`}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>CATEGORY CLASSIFICATION</div>
            <div style={{ fontSize: 'var(--text-md)', fontWeight: 'bold', color: 'var(--accent-purple-300)', marginTop: '2px' }}>
              {fraudRecord.category}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>SURVEILLANCE STATUS</div>
            <div style={{ fontSize: 'var(--text-md)', fontWeight: 'bold', color: 'var(--status-warning)', marginTop: '2px' }}>
              {fraudRecord.status || 'Under Investigation'}
            </div>
          </div>
        </div>

        {/* Tab Navigation for All 10 Required Sections */}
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
            Case Summary
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'why' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('why')}
          >
            Why AI Flagged
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'evidence' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('evidence')}
          >
            Evidence
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'pattern' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('pattern')}
          >
            Financial Pattern
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'factors' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('factors')}
          >
            Risk Factors
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'entities' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('entities')}
          >
            Projects & Vendors
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'timeline' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('timeline')}
          >
            Timeline & Map
          </button>
          <button
            className={`btn btn-sm ${activeTab === 'action' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab('action')}
          >
            Recommended Action
          </button>
        </div>

        {/* Tab Content Display Area */}
        <div style={{ background: 'var(--surface-750)', padding: 'var(--space-5)', borderRadius: 'var(--radius-lg)', minHeight: '220px' }}>
          {activeTab === 'summary' && (
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--cyan)', marginBottom: 'var(--space-2)' }}>
                CASE EXECUTIVE SUMMARY
              </h4>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: 'var(--space-4)' }}>
                {fraudRecord.summary || `Forensic neural surveillance identified irregular execution patterns in ${fraudRecord.project} in ${fraudRecord.district}, ${fraudRecord.state}. Potential fiscal exposure is estimated at ${fraudRecord.amountInvolved}.`}
              </p>
              <div style={{ background: 'var(--surface-800)', padding: 'var(--space-3) var(--space-4)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--cyan)' }}>
                <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>PRIMARY CLASSIFICATION:</span>
                <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                  {fraudRecord.category} Anomaly (Severity Index: {fraudRecord.riskScore}/100)
                </div>
              </div>
            </div>
          )}

          {activeTab === 'why' && (
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--accent-purple-300)', marginBottom: 'var(--space-3)' }}>
                WHY DID AI FLAG THIS CASE? (NEURAL REASONING)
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
                <strong>Model Signal:</strong> {fraudRecord.whyFlagged || 'Algorithmic rate curve escalated 2.4x standard state PWD rate index within an 18-day window.'}
              </div>
            </div>
          )}

          {activeTab === 'evidence' && (
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--status-critical)', marginBottom: 'var(--space-3)' }}>
                FORENSIC EVIDENCE TRAIL
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {(fraudRecord.evidence || [
                  'Cost is 54% higher than 14 benchmark pipeline projects in identical terrain.',
                  '₹1.15 Cr disbursed within a rapid 18-day window without concurrent physical verification geo-tags.'
                ]).map((point, pIdx) => (
                  <div key={pIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)', fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={15} color="var(--status-critical)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'pattern' && (
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>
                FINANCIAL PATTERN SIGNATURE
              </h4>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: 'var(--space-4)' }}>
                {fraudRecord.financialPattern || 'Rapid fund drawdown with 77% cost inflation signature.'}
              </p>
              <div style={{ background: 'var(--surface-800)', padding: 'var(--space-4)', borderRadius: 'var(--radius-md)', fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--cyan)' }}>
                Pattern Tag: {fraudRecord.category.toUpperCase().replace(/\s+/g, '_')}_PATTERN_V2
              </div>
            </div>
          )}

          {activeTab === 'factors' && (
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--status-warning)', marginBottom: 'var(--space-3)' }}>
                CONTRIBUTING RISK FACTORS
              </h4>
              <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                {(fraudRecord.riskFactors || ['Cost Overrun (92%)', 'Rapid Drawdown Anomaly']).map((rf, rIdx) => (
                  <span key={rIdx} className="tag tag-purple" style={{ padding: '6px 12px', fontSize: 'var(--text-xs)' }}>
                    {rf}
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'entities' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              <div>
                <h4 style={{ fontSize: 'var(--text-xs)', fontWeight: 'bold', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 'var(--space-2)' }}>
                  RELATED PROJECTS
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {(fraudRecord.relatedProjects || [fraudRecord.project]).map((rp, idx) => (
                    <div key={idx} style={{ background: 'var(--surface-800)', padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-sm)', fontSize: 'var(--text-xs)', color: 'var(--text-primary)' }}>
                      <Building2 size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '6px' }} />
                      {rp}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: 'var(--text-xs)', fontWeight: 'bold', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 'var(--space-2)' }}>
                  RELATED VENDORS / ENTITIES
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {(fraudRecord.relatedVendors || ['Regional Infrastructure Consortium']).map((rv, idx) => (
                    <div key={idx} style={{ background: 'var(--surface-800)', padding: 'var(--space-2) var(--space-3)', borderRadius: 'var(--radius-sm)', fontSize: 'var(--text-xs)', color: 'var(--status-warning)' }}>
                      <User size={13} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '6px' }} />
                      {rv}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'timeline' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 'var(--space-4)' }}>
              <div>
                <h4 style={{ fontSize: 'var(--text-xs)', fontWeight: 'bold', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 'var(--space-3)' }}>
                  EVENT CHRONOLOGY TIMELINE
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  {(fraudRecord.timeline || [
                    { date: '2024-11-10', event: 'Administrative Sanction Cleared' },
                    { date: '2025-02-14', event: 'AI Engine Flagged Anomaly' }
                  ]).map((tl, tIdx) => (
                    <div key={tIdx} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', fontSize: 'var(--text-xs)' }}>
                      <Clock size={14} color="var(--cyan)" />
                      <span style={{ color: 'var(--text-muted)', width: '85px' }}>{tl.date}</span>
                      <span style={{ color: 'var(--text-primary)' }}>{tl.event}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: 'var(--text-xs)', fontWeight: 'bold', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 'var(--space-3)' }}>
                  GIS MAP LOCATION
                </h4>
                <div
                  style={{
                    background: 'var(--surface-800)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: 'var(--space-4)',
                    fontSize: 'var(--text-xs)'
                  }}
                >
                  <MapPin size={18} color="var(--status-critical)" style={{ marginBottom: '6px' }} />
                  <div style={{ color: 'var(--text-primary)', fontWeight: 'bold' }}>
                    {fraudRecord.mapLocation?.address || `${fraudRecord.district}, ${fraudRecord.state}`}
                  </div>
                  <div style={{ color: 'var(--text-muted)', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                    Coordinates: Lat {fraudRecord.mapLocation?.lat || 25.47}, Lng {fraudRecord.mapLocation?.lng || 80.33}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'action' && (
            <div>
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--status-safe)', marginBottom: 'var(--space-3)' }}>
                RECOMMENDED VIGILANCE ACTION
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
                <strong>Directive:</strong> {fraudRecord.recommendedAction || 'Immediate stop-payment order on milestone tranche #4. Deploy district vigilance geo-survey with drone lidar mapping.'}
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: 'var(--space-4)', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    onClose();
                    navigate('/geo-map');
                  }}
                >
                  <MapPin size={14} style={{ marginRight: '4px' }} />
                  View on Geo Map
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    onClose();
                    navigate('/compliance-center');
                  }}
                >
                  <ShieldCheck size={14} style={{ marginRight: '4px' }} />
                  Check Compliance
                </button>
                <button
                  className="btn btn-primary"
                  style={{ background: '#4f46e5' }}
                  onClick={() => {
                    createCase({
                      projectId: fraudRecord.projectId || fraudRecord.id,
                      projectName: fraudRecord.project || fraudRecord.name || 'Flagged Fraud Investigation',
                      state: fraudRecord.state,
                      district: fraudRecord.district,
                      riskScore: fraudRecord.riskScore || 85,
                      category: fraudRecord.category || 'Payment Fraud',
                      priority: 'CRITICAL',
                      assignedOfficer: 'District Monitoring Officer',
                      description: `Case initialized from Fraud Radar. ${fraudRecord.findings || fraudRecord.summary || 'Irregular billing/execution anomalies detected.'}`,
                      sourceAlert: fraudRecord.caseId || fraudRecord.id,
                      sourceModule: 'Fraud Radar'
                    });
                    onClose();
                    navigate('/case-management');
                  }}
                >
                  <FileText size={15} style={{ marginRight: '6px' }} />
                  Create Investigation Case
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>

    <ExplainableRiskPanel
      isOpen={showXAI}
      onClose={() => setShowXAI(false)}
      project={fraudRecord}
    />
    </>
  );
}
