import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  Legend
} from 'recharts';
import {
  CalendarClock,
  TrendingUp,
  AlertTriangle,
  Clock,
  DollarSign,
  Zap,
  ArrowRight,
  ShieldAlert,
  Compass,
  CheckCircle2,
  FileSearch,
  Sparkles,
  Layers,
  Building2,
  Calendar,
  AlertOctagon,
  ChevronRight,
  ChevronDown,
  Filter,
  Eye,
  Target,
  BrainCircuit
} from 'lucide-react';
import PageHeader from '../../components/PageHeader/PageHeader';
import RiskBadge from '../../components/RiskBadge/RiskBadge';
import ExportButton from '../../components/ExportButton/ExportButton';
import FilterPanel from '../../components/FilterPanel/FilterPanel';
import ExplainableRiskPanel from '../../components/ExplainableRiskPanel/ExplainableRiskPanel';
import {
  predictiveStatsMaster,
  masterFuturecastProjects
} from '../../data/predictiveData';
import { uniqueStates } from '../../data/demoData';
import './ProjectFuturecast.css';

export default function ProjectFuturecast() {
  const [activeTab, setActiveTab] = useState('flow'); // 'flow' | 'delay' | 'cost' | 'horizon'
  const [xaiTarget, setXaiTarget] = useState(null);

  // Filter criteria

  // Filter criteria
  const [pendingFilters, setPendingFilters] = useState({
    state: '',
    district: '',
    category: '',
    riskLevel: '',
  });

  const [appliedFilters, setAppliedFilters] = useState({
    state: '',
    district: '',
    category: '',
    riskLevel: '',
  });

  const [isDirty, setIsDirty] = useState(false);
  const [selectedProject, setSelectedProject] = useState(masterFuturecastProjects[0]);

  // Derived available districts
  const availableDistricts = useMemo(() => {
    let filtered = masterFuturecastProjects;
    if (pendingFilters.state) {
      filtered = filtered.filter((p) => p.state === pendingFilters.state);
    }
    return [...new Set(filtered.map((p) => p.district).filter(Boolean))].sort();
  }, [pendingFilters.state]);

  const filterConfig = [
    {
      key: 'state',
      label: 'State',
      placeholder: 'All States (28 States)',
      options: [
        { label: 'All States', value: '' },
        ...uniqueStates.map((st) => ({ label: st, value: st })),
      ],
    },
    {
      key: 'district',
      label: 'District',
      placeholder: 'All Districts',
      options: [
        { label: 'All Districts', value: '' },
        ...availableDistricts.map((d) => ({ label: d, value: d })),
      ],
    },
    {
      key: 'category',
      label: 'Category',
      placeholder: 'All Categories',
      options: [
        { label: 'All Categories', value: '' },
        { label: 'Healthcare', value: 'Healthcare' },
        { label: 'Road Infrastructure', value: 'Road Infrastructure' },
        { label: 'Drinking Water', value: 'Drinking Water' },
        { label: 'Education', value: 'Education' },
        { label: 'Sanitation', value: 'Sanitation' },
        { label: 'Community Assets', value: 'Community Assets' },
        { label: 'Sports Infrastructure', value: 'Sports Infrastructure' },
        { label: 'Digital Infrastructure', value: 'Digital Infrastructure' },
      ],
    },
    {
      key: 'riskLevel',
      label: 'Risk Level',
      placeholder: 'All Risk Levels',
      options: [
        { label: 'All Risk Levels', value: '' },
        { label: 'CRITICAL', value: 'CRITICAL' },
        { label: 'HIGH', value: 'HIGH' },
      ],
    },
  ];

  const handleFilterChange = (key, val) => {
    setPendingFilters((prev) => {
      const next = { ...prev, [key]: val };
      if (key === 'state') next.district = '';
      return next;
    });
    setIsDirty(true);
  };

  const handleApplyFilters = () => {
    setAppliedFilters({ ...pendingFilters });
    setIsDirty(false);
  };

  const handleClearFilters = () => {
    const empty = { state: '', district: '', category: '', riskLevel: '' };
    setPendingFilters(empty);
    setAppliedFilters(empty);
    setIsDirty(false);
  };

  const handleRemoveChip = (key) => {
    const next = { ...appliedFilters, [key]: '' };
    if (key === 'state') next.district = '';
    setPendingFilters(next);
    setAppliedFilters(next);
  };

  // Filter predictive records
  const filteredProjects = useMemo(() => {
    return masterFuturecastProjects.filter((p) => {
      if (appliedFilters.state && p.state !== appliedFilters.state) return false;
      if (appliedFilters.district && p.district !== appliedFilters.district) return false;
      if (appliedFilters.category && p.category !== appliedFilters.category) return false;
      if (appliedFilters.riskLevel && p.riskLevel !== appliedFilters.riskLevel) return false;
      return true;
    });
  }, [appliedFilters]);

  // Keep selected project updated if filter changes
  const activeSelected = useMemo(() => {
    if (filteredProjects.length === 0) return masterFuturecastProjects[0];
    if (filteredProjects.some((p) => p.id === selectedProject.id)) return selectedProject;
    return filteredProjects[0];
  }, [filteredProjects, selectedProject]);

  return (
    <div className="page-container futurecast-page">
      <PageHeader
        title="PROJECT FUTURECAST"
        subtitle="AI-Powered Predictive Intelligence — Visual Prediction Flow, Future Timelines, Risk Forecast Horizons, and 60+ Unique Project Futurecasts."
        actions={<ExportButton data={filteredProjects} filename="mplads-predictive-futurecast-report" />}
      />

      {/* Hero Overview Card */}
      <div className="futurecast-hero-card">
        <div className="futurecast-hero-header">
          <div>
            <div className="futurecast-engine-pill">
              <Sparkles size={14} /> Autonomous Predictive Futurecast v3.0 Active
            </div>
            <h2 className="futurecast-title">
              Visual Prediction Flow & Future Risk Timelines
            </h2>
            <p className="futurecast-subtitle">
              60+ unique predictive records evaluating ground telemetry, PERT execution curves, contractor reliability, and multi-horizon risk trajectories.
            </p>
          </div>

          <div className="futurecast-telemetry-badge-group">
            <div className="futurecast-badge-card">
              <span className="fc-badge-label">PREDICTIVE RECORDS</span>
              <span className="fc-badge-val" style={{ color: 'var(--cyan)' }}>
                {filteredProjects.length}
              </span>
            </div>
            <div className="futurecast-badge-card">
              <span className="fc-badge-label">CRITICAL DELAYS</span>
              <span className="fc-badge-val" style={{ color: 'var(--status-critical)' }}>
                {filteredProjects.filter((p) => p.riskLevel === 'CRITICAL').length}
              </span>
            </div>
            <div className="futurecast-badge-card">
              <span className="fc-badge-label">TOTAL ESCALATION</span>
              <span className="fc-badge-val" style={{ color: 'var(--status-warning)' }}>
                ₹{filteredProjects.reduce((acc, p) => acc + (p.excessCostCr || 0.5), 0).toFixed(1)} Cr
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="futurecast-module-tabs">
          <button
            className={`fc-tab-btn ${activeTab === 'flow' ? 'active' : ''}`}
            onClick={() => setActiveTab('flow')}
          >
            <Zap size={16} /> 1. Visual Prediction Flow
          </button>
          <button
            className={`fc-tab-btn ${activeTab === 'delay' ? 'active' : ''}`}
            onClick={() => setActiveTab('delay')}
          >
            <CalendarClock size={16} /> 2. Delay & Cost Predictions ({filteredProjects.length})
          </button>
          <button
            className={`fc-tab-btn ${activeTab === 'cost' ? 'active' : ''}`}
            onClick={() => setActiveTab('cost')}
          >
            <TrendingUp size={16} /> 3. Capital Overrun Escalation
          </button>
          <button
            className={`fc-tab-btn ${activeTab === 'horizon' ? 'active' : ''}`}
            onClick={() => setActiveTab('horizon')}
          >
            <Compass size={16} /> 4. Future Risk Timelines (Today → 180 Days)
          </button>
        </div>
      </div>

      {/* Filter Panel */}
      <div style={{ background: 'var(--surface-800)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-3)', color: 'var(--cyan)', fontSize: 'var(--text-xs)', fontWeight: 'bold', textTransform: 'uppercase' }}>
          <Filter size={14} /> FILTER PREDICTIVE FUTURECASTS
        </div>
        <FilterPanel
          filters={filterConfig}
          pendingFilters={pendingFilters}
          activeFilters={appliedFilters}
          onChange={handleFilterChange}
          onApply={handleApplyFilters}
          onClear={handleClearFilters}
          onRemoveChip={handleRemoveChip}
          isDirty={isDirty}
        />
      </div>

      {/* MODULE 1: VISUAL PREDICTION FLOW */}
      {activeTab === 'flow' && (
        <div className="fc-section-container">
          <div style={{ marginBottom: 'var(--space-4)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'bold', color: 'var(--text-primary)' }}>
              Project Prediction Pipeline Flow: <span style={{ color: 'var(--cyan)' }}>{activeSelected.projectName}</span>
            </h3>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
              Select any project from list below to view its flow
            </span>
          </div>

          {/* 6-Step Visual Flow Cards */}
          <div className="prediction-flow-row">
            {activeSelected.timelineFlow.map((step, fIdx) => (
              <React.Fragment key={fIdx}>
                <div className={`flow-step-card flow-step-${step.status}`}>
                  <div className="flow-step-num">0{fIdx + 1}</div>
                  <div className="flow-step-title">{step.stage}</div>
                  <div className="flow-step-detail">{step.detail}</div>
                </div>
                {fIdx < activeSelected.timelineFlow.length - 1 && (
                  <div className="flow-arrow-separator">
                    <ArrowRight size={18} color="var(--cyan)" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Detailed Selected Project Futurecast Snapshot */}
          <div className="active-flow-snapshot-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
              <div>
                <span className="fc-card-id">{activeSelected.id} • {activeSelected.location}</span>
                <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 'bold', color: 'var(--text-primary)', marginTop: '2px' }}>
                  {activeSelected.projectName}
                </h2>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginTop: '2px' }}>
                  Sanction: <strong>{activeSelected.mp}</strong> • Category: <strong>{activeSelected.category}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
                <RiskBadge level={activeSelected.riskLevel === 'CRITICAL' ? 'critical' : 'high'} label={activeSelected.status} size="md" />
                <div className="fc-probability-tag">
                  Delay Probability: <strong>{activeSelected.delayProbability}%</strong>
                </div>
              </div>
            </div>

            <div className="fc-delay-metrics-grid">
              <div className="fc-metric-cell">
                <span className="fc-m-label">Current Progress</span>
                <span className="fc-m-val" style={{ color: 'var(--status-warning)' }}>{activeSelected.currentProgress}% (Target: {activeSelected.expectedProgress}%)</span>
              </div>
              <div className="fc-metric-cell">
                <span className="fc-m-label">Expected Completion</span>
                <span className="fc-m-val">{activeSelected.expectedCompletion}</span>
              </div>
              <div className="fc-metric-cell">
                <span className="fc-m-label">AI Predicted Completion</span>
                <span className="fc-m-val" style={{ color: 'var(--status-critical)' }}>{activeSelected.predictedCompletion}</span>
              </div>
              <div className="fc-metric-cell">
                <span className="fc-m-label">Predicted Cost Overrun</span>
                <span className="fc-m-val" style={{ color: 'var(--status-critical)' }}>₹{activeSelected.predictedFinalCostCr} Cr (+{activeSelected.escalationPct}%)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODULE 2: DELAY & COST PREDICTIONS LIST (60+ UNIQUE RECORDS) */}
      {(activeTab === 'delay' || activeTab === 'cost') && (
        <div className="fc-section-container">
          <div className="fc-delay-cards-list">
            {filteredProjects.map((proj, idx) => {
              const isSelected = activeSelected.id === proj.id;
              return (
                <motion.div
                  key={proj.id}
                  className={`fc-delay-card ${isSelected ? 'selected-fc-card' : ''}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(idx * 0.03, 0.3) }}
                  onClick={() => setSelectedProject(proj)}
                >
                  <div className="fc-delay-top">
                    <div>
                      <span className="fc-card-id">{proj.id} • {proj.location}</span>
                      <h3 className="fc-project-name">{proj.projectName}</h3>
                      <div className="fc-mp-info">MP: {proj.mp} • Category: <strong style={{ color: 'var(--cyan)' }}>{proj.category}</strong></div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                      <RiskBadge level={proj.riskLevel === 'CRITICAL' ? 'critical' : 'high'} label={proj.status} />
                      <div className="fc-probability-tag">
                        Delay Prob: <strong>{proj.delayProbability}%</strong>
                      </div>
                      <button
                        className="btn btn-primary btn-xs"
                        onClick={(e) => {
                          e.stopPropagation();
                          setXaiTarget({
                            id: proj.id,
                            name: proj.projectName,
                            district: proj.location?.split(',')[0] || 'Nodal District',
                            state: proj.location?.split(',')[1] || 'State',
                            category: proj.category,
                            riskScore: proj.delayProbability,
                            riskLevel: proj.riskLevel === 'CRITICAL' ? 'Critical' : 'High',
                            sanctionAmount: proj.sanctionAmountCr * 100,
                            expenditure: proj.predictedFinalCostCr * 100,
                            progress: proj.currentProgress,
                            status: proj.status,
                            vendor: 'Primary Infrastructure Contractor'
                          });
                        }}
                      >
                        <BrainCircuit size={13} /> Why Delayed? (XAI)
                      </button>
                    </div>
                  </div>

                  <div className="fc-delay-metrics-grid">
                    <div className="fc-metric-cell">
                      <span className="fc-m-label">Current / Target Progress</span>
                      <span className="fc-m-val">{proj.currentProgress}% / {proj.expectedProgress}%</span>
                    </div>
                    <div className="fc-metric-cell">
                      <span className="fc-m-label">AI Predicted Completion</span>
                      <span className="fc-m-val" style={{ color: 'var(--status-critical)' }}>
                        {proj.predictedCompletion} (+{proj.delayMonths} Mo)
                      </span>
                    </div>
                    <div className="fc-metric-cell">
                      <span className="fc-m-label">Sanction vs Predicted Cost</span>
                      <span className="fc-m-val" style={{ color: proj.excessCostCr > 0.5 ? 'var(--status-critical)' : 'var(--text-primary)' }}>
                        ₹{proj.sanctionAmountCr}Cr → ₹{proj.predictedFinalCostCr}Cr
                      </span>
                    </div>
                    <div className="fc-metric-cell">
                      <span className="fc-m-label">Overrun Escalation</span>
                      <span className="fc-m-val" style={{ color: 'var(--status-warning)' }}>
                        +₹{proj.excessCostCr} Cr ({proj.escalationPct}%)
                      </span>
                    </div>
                  </div>

                  {/* Future Timeline Progression Bar */}
                  <div className="fc-timeline-bar-container">
                    <div className="fc-timeline-header">
                      <span>Milestone Execution Timeline & AI Projection</span>
                      <span style={{ color: 'var(--cyan)' }}>Confidence: {proj.aiConfidence}</span>
                    </div>
                    <div className="fc-milestone-stages">
                      {proj.timelineStages.map((stg, sIdx) => (
                        <div key={sIdx} className={`fc-stage-box stage-${stg.status}`}>
                          <div className="fc-stg-name">{stg.name}</div>
                          <div className="fc-stg-dates">
                            <span>Planned: {stg.planned}</span>
                            {stg.actual && <span className="actual-tag">Done: {stg.actual}</span>}
                            {stg.forecast && <span className="forecast-tag">Forecast: {stg.forecast}</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODULE 4: FUTURE RISK TIMELINES (TODAY, 30 DAYS, 90 DAYS, 180 DAYS, PREDICTED COMPLETION) */}
      {activeTab === 'horizon' && (
        <div className="fc-section-container">
          <div className="fc-horizon-overview">
            <div className="fc-horizon-chart-card">
              <div className="fc-horizon-header">
                <div>
                  <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                    Future Risk Trajectory & Capital Burn: <span style={{ color: 'var(--cyan)' }}>{activeSelected.projectName}</span>
                  </h3>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    Tracking risk score changes and capital burn across: Today → 30 Days → 90 Days → 180 Days → Predicted Completion
                  </p>
                </div>
                <span className="tag tag-purple">Multi-Horizon AI Simulation</span>
              </div>

              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={activeSelected.riskHorizon} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRiskHorizon" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f47272" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#f47272" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--surface-600)" />
                  <XAxis dataKey="horizon" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                  <YAxis tickLine={false} axisLine={false} domain={[0, 100]} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="risk"
                    name="Predicted Risk Score"
                    stroke="#f47272"
                    strokeWidth={3}
                    fill="url(#colorRiskHorizon)"
                  />
                  <Line
                    type="monotone"
                    dataKey="costCr"
                    name="Capital Burn (₹ Cr)"
                    stroke="#22d3ee"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* 5 Timeline Milestone Tiles */}
            <div className="fc-horizon-steps-grid">
              {activeSelected.riskHorizon.map((hor, hIdx) => (
                <div key={hIdx} className="fc-horizon-tile">
                  <div className="fc-tile-phase">
                    <span>HORIZON {hIdx + 1}</span>
                    <Clock size={13} />
                  </div>
                  <div className="fc-tile-title">{hor.horizon}</div>
                  <div className="fc-tile-score-line">
                    <span className="fc-tile-score-val" style={{ color: hor.risk > 80 ? 'var(--status-critical)' : 'var(--status-warning)' }}>
                      {hor.risk}
                    </span>
                    <span className="fc-tile-score-sub">/ 100 Risk</span>
                  </div>
                  <div className="fc-tile-breakdown">
                    <div className="fc-tile-stat-row">
                      <span>Capital Burn:</span>
                      <strong style={{ color: 'var(--cyan)' }}>₹{hor.costCr} Cr</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* EXPLAINABLE RISK PANEL MODAL */}
      <ExplainableRiskPanel
        isOpen={Boolean(xaiTarget)}
        onClose={() => setXaiTarget(null)}
        project={xaiTarget}
      />
    </div>
  );
}
