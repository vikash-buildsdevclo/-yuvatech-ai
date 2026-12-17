import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Wallet,
  TrendingUp,
  AlertTriangle,
  AlertOctagon,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldAlert,
  Building,
  Layers,
  Sparkles,
  Calendar,
  Filter,
  BarChart3,
  Flame,
  FileText,
  DollarSign,
  Zap,
  Lock,
  ExternalLink,
  MapPin,
  Scale
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import PageHeader from '../../components/PageHeader/PageHeader';
import MetricCard from '../../components/MetricCard/MetricCard';
import ChartCard, { CustomTooltip, ChartTabs } from '../../components/ChartCard/ChartCard';
import {
  FUND_LIFECYCLE_STAGES,
  fundMetricsOverview,
  aiFundAnomalies,
  financialTrends,
  projectTrends,
  riskTrends,
  geographicTrends
} from '../../data/fundIntelligenceData';
import { uniqueStates } from '../../data/demoData';
import { useApp } from '../../context/AppContext';
import './FundIntelligence.css';

export default function FundIntelligence() {
  const navigate = useNavigate();
  const { addAuditLog } = useApp();

  // Active tabs
  const [activeTrendModule, setActiveTrendModule] = useState('financial'); // 'financial' | 'project' | 'risk' | 'geographic'
  const [financialSubTab, setFinancialSubTab] = useState('monthly'); // 'monthly' | 'quarterly' | 'yearly'
  const [selectedAnomaly, setSelectedAnomaly] = useState(aiFundAnomalies[0]);

  // Filters State
  const [filterState, setFilterState] = useState('');
  const [filterDistrict, setFilterDistrict] = useState('');
  const [filterYear, setFilterYear] = useState('2025-26');
  const [filterRiskLevel, setFilterRiskLevel] = useState('ALL');

  const handleAction = (title) => {
    addAuditLog?.('FUND_ACTION_TRIGGERED', `Triggered fund control directive: ${title}`);
    alert(`Fund Directive Authorized: ${title}`);
  };

  return (
    <div className="page-container fund-intelligence-page">
      {/* Page Header */}
      <PageHeader
        title="Fund Flow Intelligence & Advanced Trends"
        subtitle="End-to-end telemetry of public capital from Parliamentary Sanction to Asset Commissioning with AI Rush & Anomaly Radar."
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button className="btn btn-secondary" onClick={() => navigate('/early-warning')}>
              <AlertTriangle size={16} /> Early Warnings
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/compliance-center')}>
              <CheckCircle2 size={16} /> Compliance Center
            </button>
          </div>
        }
      />

      {/* Complete Fund Flow Journey Visual */}
      <div className="fund-journey-banner">
        <div className="journey-head">
          <Sparkles size={16} className="text-cyan" />
          <h4 className="journey-title">Complete 6-Stage Public Fund Flow Journey</h4>
        </div>
        <div className="journey-nodes-track">
          {FUND_LIFECYCLE_STAGES.map((st, idx, arr) => (
            <div key={st.id} className="journey-node-item">
              <div className="journey-node-box">
                <span className="node-num">{idx + 1}</span>
                <div className="node-text-col">
                  <strong>{st.label}</strong>
                  <small>{st.sub}</small>
                </div>
              </div>
              {idx < arr.length - 1 && <span className="node-arrow">→</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Core Fund Metrics */}
      <div className="home-metrics-grid">
        <MetricCard
          icon={Wallet}
          label="Sanctioned Capital"
          value={`₹${fundMetricsOverview.sanctionedAmountCr.toLocaleString()} Cr`}
          trend="up"
          trendValue="MoSPI Approved"
          accent="purple"
          delay={0.1}
        />
        <MetricCard
          icon={Building}
          label="Released to Escrow"
          value={`₹${fundMetricsOverview.releasedAmountCr.toLocaleString()} Cr`}
          trend="up"
          trendValue="Central PFMS"
          accent="cyan"
          delay={0.2}
        />
        <MetricCard
          icon={TrendingUp}
          label="Expended / Utilized"
          value={`₹${fundMetricsOverview.utilizedAmountCr.toLocaleString()} Cr`}
          trend="up"
          trendValue={`${fundMetricsOverview.fundUtilizationPct}% Utilization`}
          accent="safe"
          delay={0.3}
        />
        <MetricCard
          icon={Clock}
          label="Unspent Escrow Balance"
          value={`₹${fundMetricsOverview.remainingAmountCr.toLocaleString()} Cr`}
          trend="down"
          trendValue="Under Disbursement"
          accent="warning"
          delay={0.4}
        />
        <MetricCard
          icon={AlertOctagon}
          label="Suspicious Outflows"
          value={`₹${fundMetricsOverview.suspiciousTransactionsCr} Cr`}
          trend="up"
          trendValue={`${fundMetricsOverview.suspiciousTransactionsCount} Txns Flagged`}
          accent="critical"
          delay={0.5}
        />
        <MetricCard
          icon={CheckCircle2}
          label="Voucher Match Rate"
          value={`${fundMetricsOverview.matchedVoucherRate}%`}
          trend="up"
          trendValue="PFMS Matched"
          accent="safe"
          delay={0.6}
        />
      </div>

      {/* Year-End Fund Rush & AI Anomaly Radar Banner */}
      {selectedAnomaly && (
        <div className="card fund-rush-alert-card">
          <div className="rush-card-header">
            <div className="rush-head-left">
              <span className="rush-badge">
                <Flame size={14} /> {selectedAnomaly.riskLevel} RISK ANOMALY
              </span>
              <h3 className="rush-title">{selectedAnomaly.title}</h3>
              <span className="rush-sub">
                Detected on {selectedAnomaly.detectedDate} • State: <strong>{selectedAnomaly.state}</strong> (Districts: {selectedAnomaly.districts.join(', ')})
              </span>
            </div>
            <div className="rush-head-right">
              <span className="rush-amount">₹{selectedAnomaly.amountInvolvedCr} Cr Involved</span>
            </div>
          </div>

          <div className="rush-headline-banner">
            <AlertTriangle size={18} className="text-critical" />
            <span><strong>Detection Trigger:</strong> {selectedAnomaly.headline}</span>
          </div>

          {/* Timeline & Transaction Pattern */}
          <div className="rush-analysis-grid">
            {selectedAnomaly.timeline && (
              <div className="rush-timeline-box">
                <h5 className="box-heading">Q1 to Q4 Expenditure Escalation Timeline:</h5>
                <div className="timeline-bars-list">
                  {selectedAnomaly.timeline.map((t, idx) => (
                    <div key={idx} className="timeline-bar-row">
                      <div className="bar-labels">
                        <span>{t.date}</span>
                        <strong>{t.spentPct}% (₹{t.amountCr} Cr)</strong>
                      </div>
                      <div className="mini-bar-track">
                        <div
                          className="mini-bar-fill"
                          style={{
                            width: `${t.spentPct}%`,
                            background: t.spentPct > 40 ? 'var(--status-critical)' : t.spentPct > 15 ? 'var(--accent-purple)' : 'var(--cyan)'
                          }}
                        />
                      </div>
                      <small className="bar-desc">{t.desc}</small>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="rush-narrative-box">
              <div className="narrative-section">
                <h5 className="box-heading">AI Pattern Explanation:</h5>
                <p className="narrative-p">{selectedAnomaly.aiExplanation}</p>
              </div>

              <div className="narrative-section action-rec">
                <h5 className="box-heading">Recommended Action:</h5>
                <p className="narrative-p">{selectedAnomaly.recommendedAction}</p>
                <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                  <button className="btn btn-danger btn-sm" onClick={() => handleAction('Emergency Escrow Audit & Freeze')}>
                    <Lock size={14} /> Authorize Escrow Audit
                  </button>
                  <button className="btn btn-secondary btn-sm" onClick={() => navigate('/case-management')}>
                    <FileText size={14} /> Initiate Case Dossier
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Anomaly Selector Chips */}
          <div className="anomaly-selector-chips">
            <span className="chips-lbl">Other Flagged Fund Anomalies:</span>
            {aiFundAnomalies.map((anom) => (
              <button
                key={anom.id}
                className={`anom-chip-btn ${selectedAnomaly.id === anom.id ? 'active' : ''}`}
                onClick={() => setSelectedAnomaly(anom)}
              >
                {anom.type.replace(/_/g, ' ')} (₹{anom.amountInvolvedCr} Cr)
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Advanced Trend Analysis Section */}
      <div className="card advanced-trends-card">
        {/* Module Switcher Tabs */}
        <div className="trends-tabs-header">
          <div className="tabs-cluster">
            {[
              { id: 'financial', label: 'Financial Trends', icon: DollarSign },
              { id: 'project', label: 'Project Execution Trends', icon: BarChart3 },
              { id: 'risk', label: 'Fraud & Compliance Trends', icon: ShieldAlert },
              { id: 'geographic', label: 'Geographic Hotspots', icon: MapPin }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className={`trend-mod-tab ${activeTrendModule === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTrendModule(tab.id)}
                >
                  <Icon size={15} /> {tab.label}
                </button>
              );
            })}
          </div>

          {/* Filter Row */}
          <div className="trends-filter-inputs">
            <select
              className="trend-filter-select"
              value={filterYear}
              onChange={(e) => setFilterYear(e.target.value)}
            >
              <option value="2025-26">FY 2025-26</option>
              <option value="2024-25">FY 2024-25</option>
              <option value="2023-24">FY 2023-24</option>
            </select>

            <select
              className="trend-filter-select"
              value={filterState}
              onChange={(e) => setFilterState(e.target.value)}
            >
              <option value="">All India (28 States)</option>
              {uniqueStates.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Tab 1: Financial Trends */}
        {activeTrendModule === 'financial' && (
          <div className="trend-tab-content">
            <div className="sub-tabs-row">
              <span className="sub-tabs-title">Disbursement & Expenditure Pacing</span>
              <ChartTabs
                tabs={[
                  { label: 'Monthly Expenditure', value: 'monthly' },
                  { label: 'Quarterly Utilization', value: 'quarterly' },
                  { label: 'Year-on-Year Growth', value: 'yearly' }
                ]}
                active={financialSubTab}
                onChange={setFinancialSubTab}
              />
            </div>

            <div style={{ height: '320px', width: '100%', marginTop: '14px' }}>
              <ResponsiveContainer width="100%" height="100%">
                {financialSubTab === 'monthly' ? (
                  <AreaChart data={financialTrends.monthlyExpenditure} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorSpent" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--cyan)" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="var(--cyan)" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorAlloc" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--accent-purple)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="var(--accent-purple)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="month" stroke="var(--text-tertiary)" fontSize={12} />
                    <YAxis stroke="var(--text-tertiary)" fontSize={12} tickFormatter={(v) => `₹${v}Cr`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Area type="monotone" dataKey="allocated" name="Central Allocation (Cr)" stroke="var(--accent-purple)" strokeWidth={2} fill="url(#colorAlloc)" />
                    <Area type="monotone" dataKey="spent" name="Actual Expenditure (Cr)" stroke="var(--cyan)" strokeWidth={2.5} fill="url(#colorSpent)" />
                    <Line type="monotone" dataKey="projected" name="Paced Target" stroke="var(--status-warning)" strokeDasharray="4 4" />
                  </AreaChart>
                ) : financialSubTab === 'quarterly' ? (
                  <BarChart data={financialTrends.quarterlyUtilization} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="quarter" stroke="var(--text-tertiary)" fontSize={12} />
                    <YAxis stroke="var(--text-tertiary)" fontSize={12} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Bar dataKey="utilization" name="Actual Utilization %" fill="var(--accent-purple)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="target" name="Benchmark Target %" fill="var(--cyan)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                ) : (
                  <BarChart data={financialTrends.yearlyComparison} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="year" stroke="var(--text-tertiary)" fontSize={12} />
                    <YAxis stroke="var(--text-tertiary)" fontSize={12} tickFormatter={(v) => `₹${v}Cr`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Bar dataKey="allocated" name="Annual Allocation (Cr)" fill="var(--accent-purple)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="spent" name="Annual Expenditure (Cr)" fill="var(--status-safe)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Tab 2: Project Trends */}
        {activeTrendModule === 'project' && (
          <div className="trend-tab-content">
            <div className="grid-2-cols" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--space-4)' }}>
              <div>
                <h4 className="chart-box-title">Project Completion & Pacing Curve</h4>
                <div style={{ height: '260px', width: '100%' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={projectTrends.completionRateTrend} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="month" stroke="var(--text-tertiary)" fontSize={12} />
                      <YAxis stroke="var(--text-tertiary)" fontSize={12} domain={[0, 100]} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend />
                      <Line type="monotone" dataKey="completionRate" name="Physical Completion %" stroke="var(--status-safe)" strokeWidth={2.5} dot={{ r: 4 }} />
                      <Line type="monotone" dataKey="delayedPct" name="Delayed Works %" stroke="var(--status-critical)" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div>
                <h4 className="chart-box-title">Cost Overrun Distribution by Sector</h4>
                <div style={{ height: '260px', width: '100%' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={projectTrends.costOverrunTrend} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.05)" />
                      <XAxis type="number" stroke="var(--text-tertiary)" fontSize={11} tickFormatter={(v) => `+${v}%`} />
                      <YAxis dataKey="category" type="category" stroke="var(--text-tertiary)" fontSize={11} width={120} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="avgOverrunPct" name="Average Cost Overrun %" fill="var(--status-warning)" radius={[0, 4, 4, 0]}>
                        {projectTrends.costOverrunTrend.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.avgOverrunPct > 15 ? 'var(--status-critical)' : 'var(--status-warning)'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Risk Trends */}
        {activeTrendModule === 'risk' && (
          <div className="trend-tab-content">
            <h4 className="chart-box-title">Multi-Vector Fraud, Anomaly & Statutory Compliance Trend</h4>
            <div style={{ height: '290px', width: '100%', marginTop: '10px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={riskTrends.fraudAndCompliance} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" stroke="var(--text-tertiary)" fontSize={12} />
                  <YAxis yAxisId="left" stroke="var(--text-tertiary)" fontSize={12} />
                  <YAxis yAxisId="right" orientation="right" domain={[80, 100]} stroke="var(--text-tertiary)" fontSize={12} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Area yAxisId="left" type="monotone" dataKey="fraudAnomalies" name="Flagged Payment Anomalies" stroke="var(--status-critical)" fill="rgba(239, 68, 68, 0.2)" strokeWidth={2} />
                  <Area yAxisId="left" type="monotone" dataKey="criticalAlerts" name="Critical Case Alerts" stroke="var(--status-warning)" fill="rgba(245, 158, 11, 0.15)" strokeWidth={2} />
                  <Line yAxisId="right" type="monotone" dataKey="complianceScore" name="National Compliance Index %" stroke="var(--status-safe)" strokeWidth={3} dot={{ r: 4 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Tab 4: Geographic Trends */}
        {activeTrendModule === 'geographic' && (
          <div className="trend-tab-content">
            <div className="grid-2-cols" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--space-4)' }}>
              <div>
                <h4 className="chart-box-title">Highest Risk States (AI Surveillance)</h4>
                <div className="table-responsive">
                  <table className="states-live-table">
                    <thead>
                      <tr>
                        <th>State</th>
                        <th>Risk Score</th>
                        <th>Expenditure (Cr)</th>
                        <th>Fraud Alerts</th>
                      </tr>
                    </thead>
                    <tbody>
                      {geographicTrends.highRiskStates.map((st) => (
                        <tr key={st.state}>
                          <td><strong>{st.state}</strong></td>
                          <td>
                            <span className={`risk-score-pill ${st.riskScore > 70 ? 'crit' : 'warn'}`}>
                              {st.riskScore}/100
                            </span>
                          </td>
                          <td>₹{st.expenditureCr}</td>
                          <td><span className="text-critical">{st.fraudIncidents} Incidents</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h4 className="chart-box-title">Critical District Hotspots</h4>
                <div className="table-responsive">
                  <table className="states-live-table">
                    <thead>
                      <tr>
                        <th>District & State</th>
                        <th>AI Risk</th>
                        <th>Anomalies</th>
                        <th>Pending Works</th>
                      </tr>
                    </thead>
                    <tbody>
                      {geographicTrends.highRiskDistricts.map((d) => (
                        <tr key={d.district}>
                          <td>
                            <strong>{d.district}</strong>
                            <small style={{ display: 'block', color: 'var(--text-tertiary)' }}>{d.state}</small>
                          </td>
                          <td>
                            <span className="risk-score-pill crit">{d.riskScore}/100</span>
                          </td>
                          <td><span className="text-critical">{d.anomalies}</span></td>
                          <td>{d.pendingWorks} Works</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
