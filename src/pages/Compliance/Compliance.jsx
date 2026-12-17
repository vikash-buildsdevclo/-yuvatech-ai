import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  AlertTriangle,
  FileCheck2,
  FileX,
  BadgeAlert,
  Search,
  CheckCircle,
  Clock,
  Layers,
  Sparkles
} from 'lucide-react';
import PageHeader from '../../components/PageHeader/PageHeader';
import RiskBadge from '../../components/RiskBadge/RiskBadge';
import ExportButton from '../../components/ExportButton/ExportButton';
import {
  complianceStats,
  complianceChecksList,
  complianceHeatmapStates
} from '../../data/complianceData';
import './Compliance.css';

export default function Compliance() {
  const [selectedCheck, setSelectedCheck] = useState(complianceChecksList[0]);

  return (
    <div className="page-container compliance-page">
      <PageHeader
        title="COMPLIANCE CENTER"
        subtitle="National Statutory & Forensic Verification — Monitor sanction approvals, documentation validity, and asset geo-tagging compliance across all states."
        actions={<ExportButton data={complianceChecksList} filename="mplads-compliance-audit" />}
      />

      {/* Hero Overview */}
      <div className="compliance-hero-card">
        <div className="compliance-hero-left">
          <div className="compliance-tag-pill">
            <ShieldCheck size={14} /> National Statutory Audit Engine Active
          </div>
          <h2 className="compliance-hero-title">Continuous Guideline & Fund Verification</h2>
          <p className="compliance-hero-sub">
            Automated rule-based checking against Ministry of Statistics and Programme Implementation (MoSPI) MPLADS guidelines.
          </p>

          <div className="compliance-status-quad">
            <div className="quad-cell">
              <span className="quad-dot dot-safe" />
              <span>Compliant: <strong>{complianceStats.compliantPct}%</strong></span>
            </div>
            <div className="quad-cell">
              <span className="quad-dot dot-warning" />
              <span>Warning: <strong>{complianceStats.warningPct}%</strong></span>
            </div>
            <div className="quad-cell">
              <span className="quad-dot dot-critical" />
              <span>Violation: <strong>{complianceStats.violationPct}%</strong></span>
            </div>
            <div className="quad-cell">
              <span className="quad-dot" style={{ background: '#e11d48' }} />
              <span>Critical Violation: <strong>{complianceStats.criticalViolationPct}%</strong></span>
            </div>
          </div>
        </div>

        {/* Big Radial/Gauge Score */}
        <div className="compliance-gauge-box">
          <div className="compliance-gauge-circle">
            <svg width="150" height="150" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="48" fill="none" stroke="var(--surface-600)" strokeWidth="10" />
              <circle
                cx="60"
                cy="60"
                r="48"
                fill="none"
                stroke="var(--status-safe)"
                strokeWidth="10"
                strokeDasharray="301"
                strokeDashoffset={301 - (301 * complianceStats.nationalComplianceScore) / 100}
                strokeLinecap="round"
                transform="rotate(-90 60 60)"
              />
            </svg>
            <div className="compliance-score-val">
              <span>{complianceStats.nationalComplianceScore}%</span>
              <small>NATIONAL COMPLIANCE</small>
            </div>
          </div>
          <div className="compliance-score-note">
            Evaluated on {complianceStats.checksEvaluated.toLocaleString()} Total Audit Checks
          </div>
        </div>
      </div>

      {/* 6 Key Compliance Checks Grid */}
      <div className="compliance-checks-section">
        <h3 className="section-title">Mandatory Guideline Verification Modules</h3>
        <div className="compliance-checks-grid">
          {complianceChecksList.map((chk, idx) => (
            <motion.div
              key={chk.id}
              className={`compliance-check-card ${selectedCheck.id === chk.id ? 'active' : ''}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => setSelectedCheck(chk)}
            >
              <div className="chk-top">
                <div>
                  <span className="chk-id">{chk.id}</span>
                  <h4 className="chk-name">{chk.name}</h4>
                </div>
                <RiskBadge
                  level={chk.score > 85 ? 'safe' : chk.score > 79 ? 'warning' : 'critical'}
                  label={`${chk.score}%`}
                />
              </div>

              <p className="chk-desc">{chk.description}</p>

              <div className="chk-bar-wrapper">
                <div className="chk-bar-bg">
                  <div
                    className="chk-bar-fill"
                    style={{
                      width: `${chk.score}%`,
                      background: chk.score > 85 ? 'var(--status-safe)' : chk.score > 79 ? 'var(--status-warning)' : 'var(--status-critical)',
                    }}
                  />
                </div>
              </div>

              <div className="chk-stat-breakdown">
                <span>Pass: <strong style={{ color: 'var(--status-safe)' }}>{chk.compliant.toLocaleString()}</strong></span>
                <span>Flags: <strong style={{ color: 'var(--status-critical)' }}>{(chk.violation + chk.critical).toLocaleString()}</strong></span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* State-by-State Compliance Heatmap Table */}
      <div className="compliance-heatmap-section">
        <div className="heatmap-header">
          <div>
            <h3 className="section-title" style={{ margin: 0 }}>State-Wise Compliance Heatmap</h3>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginTop: '2px' }}>
              Granular evaluation across all 6 statutory stages
            </p>
          </div>
          <div className="heatmap-legend">
            <span className="legend-chip legend-safe">90%+ Compliant</span>
            <span className="legend-chip legend-warning">75%-89% Warning</span>
            <span className="legend-chip legend-critical">&lt;75% Critical</span>
          </div>
        </div>

        <div className="heatmap-table-container">
          <table className="heatmap-table">
            <thead>
              <tr>
                <th>State</th>
                <th>Sanction Approval</th>
                <th>Fund Authorization</th>
                <th>Progress Reports</th>
                <th>Payment Docs</th>
                <th>Work Completion</th>
                <th>Asset Verification</th>
                <th>Average Score</th>
              </tr>
            </thead>
            <tbody>
              {complianceHeatmapStates.map((st, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>{st.state}</td>
                  <td>
                    <span className={`heat-pill ${st.sanction >= 90 ? 'heat-safe' : st.sanction >= 75 ? 'heat-warn' : 'heat-crit'}`}>
                      {st.sanction}%
                    </span>
                  </td>
                  <td>
                    <span className={`heat-pill ${st.fund >= 90 ? 'heat-safe' : st.fund >= 75 ? 'heat-warn' : 'heat-crit'}`}>
                      {st.fund}%
                    </span>
                  </td>
                  <td>
                    <span className={`heat-pill ${st.progress >= 90 ? 'heat-safe' : st.progress >= 75 ? 'heat-warn' : 'heat-crit'}`}>
                      {st.progress}%
                    </span>
                  </td>
                  <td>
                    <span className={`heat-pill ${st.payment >= 90 ? 'heat-safe' : st.payment >= 75 ? 'heat-warn' : 'heat-crit'}`}>
                      {st.payment}%
                    </span>
                  </td>
                  <td>
                    <span className={`heat-pill ${st.completion >= 90 ? 'heat-safe' : st.completion >= 75 ? 'heat-warn' : 'heat-crit'}`}>
                      {st.completion}%
                    </span>
                  </td>
                  <td>
                    <span className={`heat-pill ${st.asset >= 90 ? 'heat-safe' : st.asset >= 75 ? 'heat-warn' : 'heat-crit'}`}>
                      {st.asset}%
                    </span>
                  </td>
                  <td>
                    <strong style={{ color: st.avg >= 90 ? 'var(--status-safe)' : st.avg >= 75 ? 'var(--status-warning)' : 'var(--status-critical)' }}>
                      {st.avg}%
                    </strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
