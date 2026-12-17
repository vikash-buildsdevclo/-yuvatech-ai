import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowRight,
  FileText,
  MapPin,
  GitCompare,
  ShieldAlert,
  ChevronRight,
  ShieldCheck,
  Layers,
  Sparkles
} from 'lucide-react';
import {
  BarChart,
  Bar,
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
import { masterProjectsData } from '../../../data/masterProjectsData';
import { useApp } from '../../../context/AppContext';

export default function StateNodalDashboard() {
  const navigate = useNavigate();
  const { cases, currentRole } = useApp();
  const stateScope = currentRole?.stateScope || 'Madhya Pradesh';

  // State-filtered projects
  const stateProjects = masterProjectsData.filter((p) => p.state === stateScope);
  const totalAllocated = stateProjects.reduce((acc, p) => acc + (p.costCr || p.allocatedCr || 2.5), 0);
  const totalSpent = stateProjects.reduce((acc, p) => acc + (p.spentCr || 1.8), 0);
  const stateUtilization = Number(((totalSpent / totalAllocated) * 100).toFixed(1));
  const completedWorks = stateProjects.filter((p) => p.status === 'Completed').length;
  const inProgressWorks = stateProjects.filter((p) => p.status === 'In Progress').length;
  const delayedWorks = stateProjects.filter((p) => p.status === 'Delayed').length;

  // District comparison data for Madhya Pradesh
  const districtComparison = [
    { district: 'Indore', allocation: 42.5, expenditure: 39.1, utilization: 92.0, completed: 88, delayed: 4, risk: 24 },
    { district: 'Bhopal', allocation: 48.0, expenditure: 40.8, utilization: 85.0, completed: 92, delayed: 14, risk: 68 },
    { district: 'Jabalpur', allocation: 36.5, expenditure: 31.4, utilization: 86.0, completed: 74, delayed: 8, risk: 42 },
    { district: 'Gwalior', allocation: 34.0, expenditure: 26.5, utilization: 78.0, completed: 62, delayed: 12, risk: 56 },
    { district: 'Ujjain', allocation: 28.0, expenditure: 23.8, utilization: 85.0, completed: 54, delayed: 5, risk: 32 },
    { district: 'Sagar', allocation: 24.5, expenditure: 18.1, utilization: 74.0, completed: 41, delayed: 15, risk: 62 },
    { district: 'Rewa', allocation: 22.0, expenditure: 15.8, utilization: 72.0, completed: 38, delayed: 18, risk: 71 }
  ];

  // State escalated cases
  const stateCases = (cases || []).filter((c) => c.state === stateScope || c.status === 'ESCALATED');

  // Sector breakdown
  const sectorData = [
    { name: 'Road Infrastructure', value: 38, color: '#6366f1' },
    { name: 'Drinking Water', value: 24, color: '#06b6d4' },
    { name: 'Education & Schools', value: 18, color: '#10b981' },
    { name: 'Community Halls', value: 12, color: '#f59e0b' },
    { name: 'Healthcare', value: 8, color: '#ec4899' }
  ];

  return (
    <div className="state-nodal-dashboard">
      {/* Banner */}
      <div className="authority-hero-banner state-banner">
        <div className="hero-banner-content">
          <div className="banner-badge-row">
            <span className="command-tag state-tag">
              <Building2 size={14} /> STATE NODAL CELL (TIER 2)
            </span>
            <span className="data-scope-pill">JURISDICTION: STATE OF {stateScope.toUpperCase()} (52 DISTRICTS)</span>
          </div>
          <h2 className="authority-hero-title">STATE NODAL MONITORING CENTER ({stateScope})</h2>
          <p className="authority-hero-sub">
            Inter-District Performance Benchmark, State Planning Sanctions, Escalated Case Adjudication & Statutory Compliance Oversight.
          </p>
        </div>
        <div className="hero-actions-cluster">
          <button className="btn btn-secondary" onClick={() => navigate('/compare')}>
            <GitCompare size={16} /> Inter-District Compare
          </button>
          <button className="btn btn-primary" onClick={() => navigate('/case-management')}>
            <FileText size={16} /> Escalated Cases ({stateCases.length})
          </button>
        </div>
      </div>

      {/* State Metric KPIs */}
      <div className="home-metrics-grid">
        <MetricCard
          icon={Building2}
          label={`${stateScope} Allocation`}
          value={`₹${totalAllocated.toFixed(1)} Cr`}
          trend="up"
          trendValue="State Total"
          accent="purple"
          delay={0.1}
        />
        <MetricCard
          icon={TrendingUp}
          label="State Expenditure"
          value={`₹${totalSpent.toFixed(1)} Cr`}
          trend="up"
          trendValue="+11.4% Pacing"
          accent="cyan"
          delay={0.2}
        />
        <MetricCard
          icon={CheckCircle2}
          label="State Utilization Rate"
          value={`${stateUtilization}%`}
          trend="up"
          trendValue="Across 52 Districts"
          accent="safe"
          delay={0.3}
        />
        <MetricCard
          icon={CheckCircle2}
          label="Works Completed"
          value={completedWorks}
          trend="up"
          trendValue="Handed Over"
          accent="safe"
          delay={0.4}
        />
        <MetricCard
          icon={Clock}
          label="Delayed Projects"
          value={delayedWorks}
          trend="down"
          trendValue="Review Mandated"
          accent="warning"
          delay={0.5}
        />
        <MetricCard
          icon={ShieldAlert}
          label="Escalated State Cases"
          value={stateCases.length}
          trend="up"
          trendValue="Requires Sanction"
          accent="critical"
          delay={0.6}
        />
      </div>

      {/* District Comparison & Sector Distribution */}
      <div className="home-charts-grid">
        <ChartCard
          title="Inter-District Fund Utilization (%) & Risk Distribution"
          subtitle="Comparative analysis across key districts in Madhya Pradesh"
          delay={0.7}
        >
          <ResponsiveContainer width="100%" height={290}>
            <BarChart data={districtComparison} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="district" stroke="var(--text-tertiary)" fontSize={12} />
              <YAxis domain={[0, 100]} stroke="var(--text-tertiary)" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="utilization" name="Fund Utilization %" fill="var(--accent-purple)" radius={[4, 4, 0, 0]}>
                {districtComparison.map((d, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={d.utilization >= 85 ? 'var(--status-safe)' : d.utilization >= 75 ? 'var(--status-warning)' : 'var(--status-critical)'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Sectoral Breakdown */}
        <ChartCard
          title="State Sectoral Allocation Breakdown"
          subtitle="Distribution of sanctioned capital across priority civic sectors"
          delay={0.8}
        >
          <ResponsiveContainer width="100%" height={290}>
            <PieChart>
              <Pie
                data={sectorData}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={95}
                paddingAngle={4}
                dataKey="value"
                nameKey="name"
              >
                {sectorData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* District Table Breakdown */}
      <div className="card command-section-card" style={{ marginTop: 'var(--space-4)' }}>
        <div className="card-header-flex">
          <div>
            <h3 className="card-title">District Performance & Risk Matrix ({stateScope})</h3>
            <p className="card-subtitle">Comprehensive operational metrics across administrative divisions</p>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('/projects')}>
            View State Projects ({stateProjects.length}) <ChevronRight size={14} />
          </button>
        </div>

        <div className="table-responsive">
          <table className="states-live-table">
            <thead>
              <tr>
                <th>District</th>
                <th>Sanctioned (Cr)</th>
                <th>Expended (Cr)</th>
                <th>Utilization</th>
                <th>Completed</th>
                <th>Delayed</th>
                <th>AI Risk</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {districtComparison.map((d) => (
                <tr key={d.district}>
                  <td>
                    <strong>{d.district}</strong>
                  </td>
                  <td>₹{d.allocation} Cr</td>
                  <td>₹{d.expenditure} Cr</td>
                  <td>
                    <span className={`badge ${d.utilization >= 85 ? 'badge-safe' : 'badge-warning'}`}>
                      {d.utilization}%
                    </span>
                  </td>
                  <td><span className="text-safe">{d.completed}</span></td>
                  <td><span className="text-critical">{d.delayed}</span></td>
                  <td>
                    <span className={`risk-score-pill ${d.risk > 65 ? 'crit' : d.risk > 40 ? 'warn' : 'safe'}`}>
                      {d.risk}/100
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-ghost btn-xs"
                      onClick={() => navigate(`/projects?district=${d.district}`)}
                    >
                      Audit
                    </button>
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
