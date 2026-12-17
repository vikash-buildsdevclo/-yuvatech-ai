import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BrainCircuit,
  Zap,
  CheckCircle2,
  AlertTriangle,
  FileSearch,
  ShieldCheck,
  TrendingDown,
  X,
  Compass,
  ArrowRight
} from 'lucide-react';
import './NationalAnalysisModal.css';

const nationalScanStages = [
  'ANALYZING 248,392 RECORDS',
  'DETECTING FINANCIAL ANOMALIES',
  'SCANNING PAYMENT NETWORKS',
  'IDENTIFYING DUPLICATE WORKS',
  'PREDICTING PROJECT DELAYS',
  'CHECKING COMPLIANCE',
  'GENERATING AI INSIGHTS',
];

export default function NationalAnalysisModal({ isOpen, onClose }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    let timer;
    if (isOpen) {
      setCurrentStepIndex(0);
      setIsFinished(false);

      const advance = (idx) => {
        if (idx < nationalScanStages.length) {
          timer = setTimeout(() => {
            setCurrentStepIndex(idx + 1);
            advance(idx + 1);
          }, 650);
        } else {
          timer = setTimeout(() => {
            setIsFinished(true);
          }, 500);
        }
      };

      timer = setTimeout(() => advance(0), 400);
    }
    return () => clearTimeout(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="national-modal-overlay">
      <motion.div
        className="national-modal-fullscreen"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.3 }}
      >
        {/* Top Header */}
        <div className="nat-modal-header">
          <div className="nat-modal-brand">
            <div className="nat-modal-logo">
              <BrainCircuit size={20} />
            </div>
            <div>
              <h2 className="nat-modal-title">National Risk & Compliance Screening</h2>
              <span className="nat-modal-sub">YUVATECH-AI Multi-Factor Diagnostic Engine</span>
            </div>
          </div>

          <button className="nat-modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Dynamic Content */}
        <div className="nat-modal-body">
          {!isFinished ? (
            /* SCANNING ANIMATION SCREEN */
            <div className="nat-scanning-view">
              <div className="nat-radar-circle-wrap">
                <div className="nat-radar-ripple ripple-1" />
                <div className="nat-radar-ripple ripple-2" />
                <div className="nat-radar-ripple ripple-3" />
                <div className="nat-radar-core">
                  <Zap size={36} color="var(--cyan)" />
                </div>
              </div>

              <div className="nat-scan-progress-box">
                <div className="nat-scan-step-title">
                  {nationalScanStages[Math.min(currentStepIndex, nationalScanStages.length - 1)]}
                </div>
                <div className="nat-scan-counter">
                  Neural Pipeline Step {Math.min(currentStepIndex + 1, nationalScanStages.length)} of {nationalScanStages.length}
                </div>

                <div className="nat-scan-track">
                  <div
                    className="nat-scan-fill"
                    style={{
                      width: `${((currentStepIndex + 1) / nationalScanStages.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              {/* Stage List Checkmarks */}
              <div className="nat-stages-mini-list">
                {nationalScanStages.map((stg, sIdx) => {
                  const isDone = sIdx < currentStepIndex;
                  const isCur = sIdx === currentStepIndex;
                  return (
                    <div
                      key={sIdx}
                      className={`nat-stage-pill ${isDone ? 'done' : isCur ? 'active' : ''}`}
                    >
                      <span className="dot" />
                      <span>{stg}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* AI ANALYSIS COMPLETE RESULTS DASHBOARD */
            <motion.div
              className="nat-results-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="nat-results-badge">
                <CheckCircle2 size={20} /> AI ANALYSIS COMPLETE
              </div>

              <h3 className="nat-results-heading">
                Nationwide Risk & Forensic Audit Synthesis
              </h3>
              <p className="nat-results-sub">
                Processed across 248,392 records in 788 parliamentary constituencies. Verified against GIS satellite telemetry and banking gateways.
              </p>

              {/* 4 Main Results KPI Tiles */}
              <div className="nat-results-kpi-grid">
                <div className="nat-kpi-tile kpi-warning">
                  <div className="nat-kpi-number">1,348</div>
                  <div className="nat-kpi-label">ANOMALIES DETECTED</div>
                  <div className="nat-kpi-desc">Flagged across BoQ, payment velocity & GIS</div>
                </div>

                <div className="nat-kpi-tile kpi-critical">
                  <div className="nat-kpi-number">247</div>
                  <div className="nat-kpi-label">CRITICAL PROJECTS</div>
                  <div className="nat-kpi-desc">Immediate stop-payment advisory issued</div>
                </div>

                <div className="nat-kpi-tile kpi-savings">
                  <div className="nat-kpi-number">₹86.4 Cr</div>
                  <div className="nat-kpi-label">POTENTIAL SAVINGS</div>
                  <div className="nat-kpi-desc">Recoverable from duplicate & over-budget works</div>
                </div>

                <div className="nat-kpi-tile kpi-delay">
                  <div className="nat-kpi-number">384</div>
                  <div className="nat-kpi-label">PROJECTS AT RISK OF DELAY</div>
                  <div className="nat-kpi-desc">Forecasted &gt;4 months schedule slippage</div>
                </div>
              </div>

              {/* Bottom Summary Takeaway */}
              <div className="nat-bottom-takeaway">
                <div className="nat-takeaway-item">
                  <ShieldCheck size={18} color="var(--status-safe)" />
                  <span>National Statutory Compliance Score: <strong>87%</strong></span>
                </div>
                <div className="nat-takeaway-item">
                  <Compass size={18} color="var(--cyan)" />
                  <span>AI Confidence Index: <strong>96.8%</strong> (Zero Algorithmic Bias)</span>
                </div>
                <div className="nat-takeaway-item">
                  <FileSearch size={18} color="var(--accent-purple-300)" />
                  <span>14 Confirmed Duplicate Geo-Polygon Sanctions Neutralized</span>
                </div>
              </div>

              <div className="nat-footer-actions">
                <button className="btn btn-primary" onClick={onClose}>
                  Explore Findings in AI Risk Lab <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
