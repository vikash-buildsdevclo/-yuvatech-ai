import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ShieldAlert,
  TrendingUp,
  AlertTriangle,
  Building,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  FileText,
  Flame,
  Zap,
  Layers,
  MapPin,
  FileSpreadsheet,
  BarChart3,
  Scale,
  Lock,
  ChevronRight,
  ShieldCheck,
  AlertOctagon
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
  Cell,
  PieChart,
  Pie
} from 'recharts';
import MetricCard from '../../../components/MetricCard/MetricCard';
import ChartCard, { CustomTooltip, ChartTabs } from '../../../components/ChartCard/ChartCard';
import { all28StatesData, monthlyTrend } from '../../../data/demoData';
import { masterProjectsData } from '../../../data/masterProjectsData';
import { useApp } from '../../../context/AppContext';

export default function MinistryCommandCenter() {
  const navigate = useNavigate();
  const { cases, addAuditLog } = useApp();
  const [activeTrendTab, setActiveTrendTab] = useState('fraud');

  // National metrics calculation
  const totalAllocated = all28StatesData.reduce((acc, s) => acc + s.fundAllocated, 0);
  const totalSpent = all28StatesData.reduce((acc, s) => acc + s.fundSpent, 0);
  const nationalUtilization = Number(((totalSpent / totalAllocated) * 100).toFixed(1));
  const totalWorks = all28StatesData.reduce((acc, s) => acc + s.projects, 0);
  const highRiskStates = all28StatesData.filter((s) => s.aiRiskScore >= 65).sort((a, b) => b.aiRiskScore - a.aiRiskScore);
  const topPerformingStates = [...all28StatesData].sort((a, b) => b.fundUtilization - a.fundUtilization).slice(0, 5);
  const lowestPerformingStates = [...all28StatesData].sort((a, b) => a.fundUtilization - b.fundUtilization).slice(0, 5);

  const highRiskProjects = masterProjectsData.filter((p) => p.riskScore >= 75);
  const criticalCases = (cases || []).filter((c) => c.priority === 'CRITICAL' || c.severity === 'CRITICAL' || c.status === 'ESCALATED');

  // Multi-vector Trend Data (Fraud, Delay, Compliance)
  const nationalTrendData = [
    { month: 'Oct 25', fraudAnomalies: 24, delayIndex: 42, complianceRate: 91 },
    { month: 'Nov 25', fraudAnomalies: 19, delayIndex: 38, complianceRate: 93 },
    { month: 'Dec 25', fraudAnomalies: 28, delayIndex: 45, complianceRate: 89 },
    { month: 'Jan 26', fraudAnomalies: 14, delayIndex: 31, complianceRate: 95 },
    { month: 'Feb 26', fraudAnomalies: 9,  delayIndex: 26, complianceRate: 97 },
    { month: 'Mar 26', fraudAnomalies: 6,  delayIndex: 22, complianceRate: 98 }
  ];

  const handleAction = (title, type) => {
    addAuditLog?.('MINISTRY_DIRECTIVE', `Issued national ministerial directive: ${title}`, { type });
    alert(`Ministerial Directive Dispatched: ${title}`);
  };

  return (
    <div className="ministry-command-center">
      {/* Banner / Header */}
      <div className="authority-hero-banner ministry-banner">
        <div className="hero-banner-content">
          <div className="banner-badge-row">
            <span className="command-tag">
              <Zap size={14} className="pulse-icon" /> MoSPI TIER 1 COMMAND
            </span>
            <span className="data-scope-pill">JURISDICTION: ALL INDIA (28 STATES & 8 UTs)</span>
          </div>
          <h2 className="authority-hero-title">NATIONAL MPLADS COMMAND CENTER</h2>
          <p className="authority-hero-sub">
            All-India AI Surveillance, Central Fund Pacing, Forensic Cross-State Anomaly Radar & Cabinet Action Directives.
          </p>
        </div>
        <div className="hero-actions-cluster">
          <button className="btn btn-primary" onClick={() => navigate('/early-warning')}>
            <AlertTriangle size={16} /> Live Warnings ({highRiskProjects.length})
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/case-management')}>
            <FileText size={16} /> National Cases ({criticalCases.length})
          </button>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="home-metrics-grid">
        <MetricCard
          icon={Building}
          label="Total National Allocation"
          value={`₹${Math.round(totalAllocated).toLocaleString()} Cr`}
          trend="up"
          trendValue="FY 2025-26"
          accent="purple"
          delay={0.1}
        />
        <MetricCard
          icon={TrendingUp}
          label="National Expenditure"
          value={`₹${Math.round(totalSpent).toLocaleString()} Cr`}
          trend="up"
          trendValue="+14.2% YoY"
          accent="cyan"
          delay={0.2}
        />
        <MetricCard
          icon={CheckCircle2}
          label="All-India Utilization Rate"
          value={`${nationalUtilization}%`}
          trend="up"
          trendValue="National Benchmark"
          accent="safe"
          delay={0.3}
        />
        <MetricCard
          icon={ShieldAlert}
          label="High Risk Projects"
          value={highRiskProjects.length}
          trend="down"
          trendValue="Under Vigilance"
          accent="critical"
          delay={0.4}
        />
        <MetricCard
          icon={AlertOctagon}
          label="Critical Cases Escalated"
          value={criticalCases.length}
          trend="up"
          trendValue="Action Pending"
          accent="warning"
          delay={0.5}
        />
        <MetricCard
          icon={Layers}
          label="Total Active Works"
          value={totalWorks.toLocaleString()}
          accent="cyan"
          delay={0.6}
        />
      </div>

      {/* Multi-Vector Trend & Heatmap Grid */}
      <div className="home-charts-grid">
        <ChartCard
          title="National Multi-Vector Risk & Pacing Trajectory"
          subtitle="Multi-dimensional MPLADS risk & progress monitoring across all 28 States"
          actions={
            <ChartTabs
              tabs={[
                { label: 'Fraud Anomalies', value: 'fraud' },
                { label: 'Project Delay Index', value: 'delay' },
                { label: 'Compliance Rate %', value: 'compliance' }
              ]}
              active={activeTrendTab}
              onChange={setActiveTrendTab}
            />
          }
          delay={0.7}
        >
          <ResponsiveContainer width="100%" height={290}>
            {activeTrendTab === 'fraud' ? (
              <AreaChart data={nationalTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorFraud" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--status-critical)" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="var(--status-critical)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="var(--text-tertiary)" fontSize={12} />
                <YAxis stroke="var(--text-tertiary)" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="fraudAnomalies" name="Detected Anomalies" stroke="var(--status-critical)" strokeWidth={2.5} fill="url(#colorFraud)" />
              </AreaChart>
            ) : activeTrendTab === 'delay' ? (
              <BarChart data={nationalTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="var(--text-tertiary)" fontSize={12} />
                <YAxis stroke="var(--text-tertiary)" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="delayIndex" name="Delay Index (Avg Days)" fill="var(--status-warning)" radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : (
              <LineChart data={nationalTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="var(--text-tertiary)" fontSize={12} />
                <YAxis domain={[80, 100]} stroke="var(--text-tertiary)" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="complianceRate" name="Statutory Compliance %" stroke="var(--status-safe)" strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            )}
          </ResponsiveContainer>
        </ChartCard>

        {/* National Risk Heatmap / Matrix */}
        <div className="card command-section-card">
          <div className="card-header-flex">
            <div>
              <h3 className="card-title"><Flame size={18} color="var(--status-critical)" /> National Risk Heatmap (High Risk States)</h3>
              <p className="card-subtitle">States requiring immediate ministerial intervention or statutory audit review</p>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/states')}>
              View All 28 States <ChevronRight size={14} />
            </button>
          </div>
          <div className="heatmap-state-grid">
            {highRiskStates.slice(0, 6).map((st) => (
              <div key={st.code} className="heatmap-state-pill">
                <div className="heatmap-head">
                  <span className="state-code-badge">{st.code}</span>
                  <span className="risk-score-badge crit">{st.aiRiskScore}/100 Risk</span>
                </div>
                <h4 className="heatmap-state-name">{st.name}</h4>
                <div className="heatmap-meta">
                  <span>Util: <strong>{st.fundUtilization}%</strong></span>
                  <span>Pending: <strong>{st.pendingWorks} works</strong></span>
                </div>
                <div className="mini-progress-track">
                  <div className="mini-progress-fill" style={{ width: `${st.aiRiskScore}%`, background: 'var(--status-critical)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* State Ranking (Top vs Lowest) & High Risk Districts */}
      <div className="grid-2-cols" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--space-4)', margin: 'var(--space-5) 0' }}>
        {/* State Performance Ranking */}
        <div className="card command-section-card">
          <h3 className="card-title"><BarChart3 size={18} color="var(--accent-purple)" /> All-India State Ranking (Fund Utilization)</h3>
          <div className="rankings-table-wrap">
            <table className="states-live-table">
              <thead>
                <tr>
                  <th>Rank & State</th>
                  <th>Allocated (Cr)</th>
                  <th>Expenditure</th>
                  <th>Utilization</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {topPerformingStates.map((st, i) => (
                  <tr key={st.code}>
                    <td>
                      <strong>#{i + 1} {st.name}</strong>
                    </td>
                    <td>₹{st.fundAllocated}</td>
                    <td>₹{st.fundSpent}</td>
                    <td><strong className="text-safe">{st.fundUtilization}%</strong></td>
                    <td><span className="badge badge-safe">Top Tier</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* High Risk Districts Surveillance */}
        <div className="card command-section-card">
          <h3 className="card-title"><MapPin size={18} color="var(--status-warning)" /> Critical District Hotspots</h3>
          <div className="district-hotspots-list">
            {[
              { district: 'Bhopal', state: 'Madhya Pradesh', issue: 'Contractor Payment Anomaly', risk: 88, works: 42 },
              { district: 'Patna', state: 'Bihar', issue: 'Cost Overrun in Drainage Works', risk: 84, works: 58 },
              { district: 'Varanasi', state: 'Uttar Pradesh', issue: 'Repeated Work Delay Violations', risk: 79, works: 36 },
              { district: 'Darbhanga', state: 'Bihar', issue: 'Missing Geotag & Utilization Certificate', risk: 82, works: 29 }
            ].map((d, i) => (
              <div key={i} className="district-hotspot-card">
                <div className="hotspot-header">
                  <div>
                    <strong>{d.district}</strong> <span className="hotspot-state">({d.state})</span>
                    <p className="hotspot-issue">{d.issue}</p>
                  </div>
                  <span className="risk-score-pill crit">{d.risk}/100</span>
                </div>
                <div className="hotspot-footer">
                  <small>{d.works} Monitored Projects in District</small>
                  <button className="btn btn-ghost btn-xs" onClick={() => navigate(`/projects?district=${d.district}`)}>
                    Inspect Projects →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pending Critical Actions & Cabinet Directives */}
      <div className="card command-section-card pending-actions-section">
        <div className="card-header-flex">
          <div>
            <h3 className="card-title"><Scale size={18} color="var(--cyan)" /> Pending Ministerial Critical Actions</h3>
            <p className="card-subtitle">Directives requiring authorization by Ministry of Statistics & Programme Implementation</p>
          </div>
        </div>
        <div className="critical-actions-grid">
          <div className="critical-action-item">
            <div className="action-meta">
              <span className="badge badge-critical">IMMEDIATE ACTION</span>
              <h4>Freeze Tranche-2 for Jabalpur Sector-4 Road Package</h4>
              <p>AI Risk Engine detected 89% risk score with ₹1.85 Cr unexplained billing deviation.</p>
            </div>
            <button className="btn btn-danger btn-sm" onClick={() => handleAction('Fund Freeze: Jabalpur Sector-4', 'FREEZE_FUNDS')}>
              <Lock size={14} /> Authorize Fund Freeze
            </button>
          </div>

          <div className="critical-action-item">
            <div className="action-meta">
              <span className="badge badge-warning">STATUTORY NOTICE</span>
              <h4>Issue 15-Day Show Cause Notice to MPRRDA Executing Division</h4>
              <p>Failure to submit statutory Utilization Certificate for 3 quarters in Bhopal division.</p>
            </div>
            <button className="btn btn-warning btn-sm" onClick={() => handleAction('Show Cause: MPRRDA Bhopal', 'SHOW_CAUSE')}>
              <FileText size={14} /> Issue Notice
            </button>
          </div>

          <div className="critical-action-item">
            <div className="action-meta">
              <span className="badge badge-safe">SPECIAL AUDIT</span>
              <h4>Order CAG Special Forensic Audit on Drainage Works Cluster</h4>
              <p>Suspicion of duplicate work sanctioning across adjacent municipal wards.</p>
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => handleAction('CAG Audit: Drainage Cluster', 'CAG_AUDIT')}>
              <ShieldCheck size={14} /> Order Forensic Audit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
