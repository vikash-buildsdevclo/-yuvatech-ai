import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  FileText,
  TrendingUp,
  Download,
  MapPin,
  ExternalLink
} from 'lucide-react';
import Modal from '../Modal/Modal';
import RiskBadge from '../RiskBadge/RiskBadge';
import { generateXAIExplanation } from '../../utils/xaiEngine';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import './ExplainableRiskPanel.css';

export default function ExplainableRiskPanel({ isOpen, onClose, project, allProjects = [] }) {
  const { createCase } = useApp();
  const navigate = useNavigate();

  const xaiData = useMemo(() => {
    if (!project) return null;
    return generateXAIExplanation(project, allProjects);
  }, [project, allProjects]);

  if (!project || !xaiData) return null;

  const getCategoryColor = (cat) => {
    switch (cat) {
      case 'CRITICAL':
        return '#ef4444';
      case 'HIGH':
        return '#f97316';
      case 'MEDIUM':
        return '#eab308';
      default:
        return '#10b981';
    }
  };

  const getActionLabel = (cat) => {
    switch (cat) {
      case 'CRITICAL':
        return 'Immediate Action Required';
      case 'HIGH':
        return 'Investigation Required';
      case 'MEDIUM':
        return 'Review Documents';
      default:
        return 'Routine Monitoring';
    }
  };

  const handleExportXAI = () => {
    const reportText = `
YUVATECH-AI — EXPLAINABLE AI (XAI) RISK DOSSIER
========================================================
Project Name: ${project.name || project.project}
Project ID: ${project.id || 'N/A'}
District/State: ${project.district || 'N/A'}, ${project.state || 'N/A'}

AI RISK METRICS:
- Overall Risk Score: ${xaiData.overallRiskScore}/100
- AI Confidence: ${xaiData.confidenceScore}
- Risk Category: ${xaiData.riskCategory} (${getActionLabel(xaiData.riskCategory)})

WHY WAS THIS PROJECT FLAGGED?
${xaiData.riskFactors.map((f, i) => `
${i + 1}. [${f.severity}] ${f.title}
   - Reason: ${f.reason}
   - Actual Value: ${f.actualValue}
   - Expected Value: ${f.expectedValue}
   - Evidence: ${f.evidence}
   - Action Directive: ${f.recommendedAction}
`).join('')}

PRIMARY AUDIT DIRECTIVE:
${xaiData.recommendation}

Report Generated: ${new Date().toLocaleString()}
    `.trim();

    const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `XAI-Risk-Dossier-${project.id || 'PROJECT'}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="EXPLAINABLE AI (XAI) — RISK & ANOMALY DIAGNOSTIC"
      size="lg"
    >
      <div className="xai-panel-container">
        {/* Hero Header Banner */}
        <div className="xai-hero-card">
          <div className="xai-hero-left">
            <div className="xai-tags-strip">
              <span className="tag tag-cyan">{project.id || 'PRJ-XAI'}</span>
              <span className="tag tag-purple">{project.category || 'Forensic Audit'}</span>
              <span className="xai-loc-pill">
                <MapPin size={12} /> {project.district}, {project.state}
              </span>
            </div>
            <h2 className="xai-project-name">{project.name || project.project}</h2>
            <div className="xai-meta-line">
              <span>Vendor: <strong>{project.vendor || 'Nodal Contractor'}</strong></span>
            </div>
          </div>

          <div className="xai-hero-right">
            <div className="xai-score-badge-box">
              <span className="xai-score-num" style={{ color: getCategoryColor(xaiData.riskCategory) }}>
                {xaiData.overallRiskScore}%
              </span>
              <span className="xai-score-lbl">AI RISK SCORE</span>
            </div>
            <div className="xai-category-pill" style={{ background: `${getCategoryColor(xaiData.riskCategory)}20`, color: getCategoryColor(xaiData.riskCategory), borderColor: `${getCategoryColor(xaiData.riskCategory)}40` }}>
              <span>{xaiData.riskCategory}</span>
              <small>({getActionLabel(xaiData.riskCategory)})</small>
            </div>
            <div className="xai-confidence-chip">
              <BrainCircuit size={13} color="var(--cyan)" />
              <span>Confidence: <strong>{xaiData.confidenceScore}</strong></span>
            </div>
          </div>
        </div>

        {/* Section Title */}
        <div className="xai-section-header">
          <ShieldAlert size={18} color="var(--cyan)" />
          <h3>WHY WAS THIS PROJECT FLAGGED?</h3>
        </div>

        {/* Risk Factors Cards List */}
        <div className="xai-factors-list">
          {xaiData.riskFactors.map((factor, idx) => (
            <motion.div
              key={factor.id || idx}
              className={`xai-factor-card sev-${factor.severity.toLowerCase()}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <div className="xai-factor-top">
                <div className="xai-factor-title">
                  <span className="factor-num">#{idx + 1}</span>
                  <h4>{factor.title}</h4>
                </div>
                <span className={`sev-badge badge-${factor.severity.toLowerCase()}`}>
                  {factor.severity} SEVERITY
                </span>
              </div>

              <p className="xai-factor-reason">{factor.reason}</p>

              {/* Data Values Comparison Table */}
              <div className="xai-values-comparison">
                <div className="val-box actual-box">
                  <span className="v-label">ACTUAL OBSERVED VALUE</span>
                  <span className="v-val text-critical">{factor.actualValue}</span>
                </div>
                <div className="val-box expected-box">
                  <span className="v-label">DISTRICT BENCHMARK / EXPECTED</span>
                  <span className="v-val text-safe">{factor.expectedValue}</span>
                </div>
              </div>

              {/* Evidence Box */}
              <div className="xai-evidence-note">
                <strong>Forensic Evidence:</strong> {factor.evidence}
              </div>

              {/* Tactical Action Directive */}
              <div className="xai-action-line">
                <CheckCircle2 size={14} color="var(--cyan)" />
                <span><strong>Recommended Action:</strong> {factor.recommendedAction}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Recommendation Banner */}
        <div className="xai-overall-recommendation-box">
          <BrainCircuit size={22} color="var(--cyan)" className="icon-spin-subtle" />
          <div>
            <strong>AI VIGILANCE DIRECTIVE:</strong>
            <p>{xaiData.recommendation}</p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="xai-modal-footer">
          <button className="btn btn-secondary btn-sm" onClick={handleExportXAI}>
            <Download size={14} /> Export XAI Risk Dossier
          </button>
          <button
            className="btn btn-primary btn-sm"
            style={{ background: '#4f46e5' }}
            onClick={() => {
              createCase({
                projectId: project.id || 'MP-GEN-2025-001',
                projectName: project.name || project.project || 'Flagged AI Risk Investigation',
                state: project.state || 'Madhya Pradesh',
                district: project.district || 'Bhopal',
                riskScore: xaiData.overallRiskScore || project.riskScore || 80,
                category: xaiData.riskCategory === 'CRITICAL' ? 'Payment Fraud' : 'Cost Overrun',
                priority: xaiData.riskCategory || 'HIGH',
                assignedOfficer: 'District Monitoring Officer',
                description: `Case initialized from Explainable AI Diagnostic. Directive: ${xaiData.recommendation}. Overall Risk: ${xaiData.overallRiskScore}/100.`,
                sourceAlert: `XAI-${project.id || Date.now()}`,
                sourceModule: 'Explainable AI'
              });
              onClose();
              navigate('/case-management');
            }}
          >
            <FileText size={14} /> Create Investigation Case
          </button>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>
            Close Diagnostic
          </button>
        </div>
      </div>
    </Modal>
  );
}
