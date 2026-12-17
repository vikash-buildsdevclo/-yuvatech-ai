import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BrainCircuit,
  AlertTriangle,
  Zap,
  TrendingUp,
  Clock,
  ShieldCheck,
  ChevronRight,
  ChevronDown,
  Sparkles,
  CheckCircle2,
  FileSearch,
  Crosshair,
  Layers,
  Scale,
  RefreshCw,
  ExternalLink,
  Target,
  Search,
  RotateCcw,
  Eye,
  FileText,
  DollarSign,
  Building2,
  Filter
} from 'lucide-react';
import PageHeader from '../../components/PageHeader/PageHeader';
import MetricCard from '../../components/MetricCard/MetricCard';
import RiskBadge from '../../components/RiskBadge/RiskBadge';
import FilterPanel from '../../components/FilterPanel/FilterPanel';
import ExportButton from '../../components/ExportButton/ExportButton';
import ScenarioDetailModal from '../../components/ScenarioDetailModal/ScenarioDetailModal';
import ProjectDetailModal from '../../components/ProjectDetailModal/ProjectDetailModal';
import {
  masterScenarios,
  scanStagesList,
  computeDynamicStats,
  riskWeightsList,
  aiInsightsMasterList
} from '../../data/aiRiskData';
import { uniqueStates } from '../../data/demoData';
import { masterProjectsData } from '../../data/masterProjectsData';
import './AIRiskLab.css';

export default function AIRiskLab() {
  const [activeTab, setActiveTab] = useState('anomalies'); // 'anomalies' | 'score' | 'insights'

  // Filter controls state
  const [pendingFilters, setPendingFilters] = useState({
    state: '',
    district: '',
    project: '',
    category: '',
    house: '',
    term: '',
    riskLevel: '',
  });

  const [appliedFilters, setAppliedFilters] = useState({
    state: '',
    district: '',
    project: '',
    category: '',
    house: '',
    term: '',
    riskLevel: '',
  });

  const [isDirty, setIsDirty] = useState(false);

  // Scanning animation states
  const [isScanning, setIsScanning] = useState(false);
  const [scanStepIndex, setScanStepIndex] = useState(-1);
  const [scanCompleteBanner, setScanCompleteBanner] = useState(false);

  // Modals state
  const [selectedScenarioModal, setSelectedScenarioModal] = useState(null);
  const [selectedProjectModal, setSelectedProjectModal] = useState(null);
  const [selectedInsightModal, setSelectedInsightModal] = useState(null);
  const [expandedAnomalyId, setExpandedAnomalyId] = useState(null);

  // Available options derived from data
  const availableDistricts = useMemo(() => {
    let filtered = masterScenarios;
    if (pendingFilters.state) {
      filtered = filtered.filter((s) => s.state === pendingFilters.state);
    }
    const dists = [...new Set(filtered.map((s) => s.district).filter(Boolean))].sort();
    return dists;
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
        { label: 'Cost Overrun', value: 'Cost Overrun' },
        { label: 'Payment Anomaly', value: 'Payment Anomaly' },
        { label: 'Duplicate Work', value: 'Duplicate Work' },
        { label: 'Delay Risk', value: 'Delay Risk' },
        { label: 'Low Fund Utilization', value: 'Low Fund Utilization' },
        { label: 'Compliance Violation', value: 'Compliance Violation' },
        { label: 'Education', value: 'Education' },
        { label: 'Healthcare', value: 'Healthcare' },
        { label: 'Road Infrastructure', value: 'Road Infrastructure' },
        { label: 'Drinking Water', value: 'Drinking Water' },
        { label: 'Sanitation', value: 'Sanitation' },
        { label: 'Community Assets', value: 'Community Assets' },
        { label: 'Sports Infrastructure', value: 'Sports Infrastructure' },
        { label: 'Digital Infrastructure', value: 'Digital Infrastructure' },
      ],
    },
    {
      key: 'house',
      label: 'House',
      placeholder: 'Both Houses',
      options: [
        { label: 'Both Houses', value: '' },
        { label: 'Lok Sabha', value: 'Lok Sabha' },
        { label: 'Rajya Sabha', value: 'Rajya Sabha' },
      ],
    },
    {
      key: 'term',
      label: 'Term',
      placeholder: 'All Terms',
      options: [
        { label: 'All Terms', value: '' },
        { label: '18th Lok Sabha (2024-Present)', value: '18th Lok Sabha (2024-Present)' },
        { label: '17th Lok Sabha (2019-2024)', value: '17th Lok Sabha (2019-2024)' },
        { label: 'Current Rajya Sabha Term', value: 'Current Rajya Sabha Term' },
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
        { label: 'MODERATE', value: 'MODERATE' },
      ],
    },
  ];

  const handleFilterChange = (key, val) => {
    setPendingFilters((prev) => {
      const next = { ...prev, [key]: val };
      if (key === 'state') next.district = ''; // Reset district if state changes
      return next;
    });
    setIsDirty(true);
  };

  const handleApplyFilters = () => {
    setAppliedFilters({ ...pendingFilters });
    setIsDirty(false);
    // Re-run animation on filter change to highlight dynamic recalculation
    handleRunAnalysis();
  };

  const handleClearFilters = () => {
    const empty = { state: '', district: '', project: '', category: '', house: '', term: '', riskLevel: '' };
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

  // Filter master scenarios dynamically
  const filteredScenarios = useMemo(() => {
    return masterScenarios.filter((item) => {
      if (appliedFilters.state && item.state !== appliedFilters.state) return false;
      if (appliedFilters.district && item.district !== appliedFilters.district) return false;
      if (appliedFilters.category) {
        const cat = appliedFilters.category.toLowerCase();
        const itemCat = (item.category || '').toLowerCase();
        const itemType = (item.scenarioType || '').toLowerCase();
        if (!itemCat.includes(cat) && !itemType.includes(cat)) return false;
      }
      if (appliedFilters.house && item.house !== appliedFilters.house) return false;
      if (appliedFilters.term && item.term !== appliedFilters.term) return false;
      if (appliedFilters.riskLevel) {
        if (appliedFilters.riskLevel === 'CRITICAL' && item.severity !== 'CRITICAL') return false;
        if (appliedFilters.riskLevel === 'HIGH' && item.severity !== 'HIGH') return false;
        if (appliedFilters.riskLevel === 'MODERATE' && item.severity !== 'MODERATE') return false;
      }
      if (appliedFilters.project) {
        const pSearch = appliedFilters.project.toLowerCase();
        if (
          !item.projectName.toLowerCase().includes(pSearch) &&
          !item.id.toLowerCase().includes(pSearch)
        )
          return false;
      }
      return true;
    });
  }, [appliedFilters]);

  // Compute dynamic stats based on current applied filters
  const currentStats = useMemo(() => {
    const computed = computeDynamicStats(appliedFilters);
    // Adjust anomalies detected count & potential savings to match filtered scenarios length accurately
    if (filteredScenarios.length > 0 && filteredScenarios.length < masterScenarios.length) {
      const actualSavings = filteredScenarios.reduce((acc, s) => {
        const valStr = s.actualCost || '0';
        const match = valStr.match(/[\d.]+/);
        const val = match ? parseFloat(match[0]) : 1.5;
        return acc + val;
      }, 0);

      return {
        ...computed,
        anomaliesDetected: filteredScenarios.length,
        criticalCases: filteredScenarios.filter((s) => s.severity === 'CRITICAL').length,
        potentialSavingsCr: Number(actualSavings.toFixed(1)),
      };
    }
    return computed;
  }, [appliedFilters, filteredScenarios]);

  // Trigger RUN AI ANALYSIS scan animation sequence
  const handleRunAnalysis = () => {
    setIsScanning(true);
    setScanCompleteBanner(false);
    setScanStepIndex(0);
  };

  useEffect(() => {
    let timer;
    if (isScanning && scanStepIndex >= 0 && scanStepIndex < scanStagesList.length) {
      timer = setTimeout(() => {
        setScanStepIndex((prev) => prev + 1);
      }, 600); // 600ms per stage sequence
    } else if (isScanning && scanStepIndex >= scanStagesList.length) {
      setIsScanning(false);
      setScanCompleteBanner(true);
    }
    return () => clearTimeout(timer);
  }, [isScanning, scanStepIndex]);

  // Find linked master project when opening full dossier
  const handleOpenLinkedProject = (scenario) => {
    const matched = masterProjectsData.find(
      (p) => p.id === scenario.id || p.state === scenario.state || p.district === scenario.district
    );

    const projectToOpen = matched || {
      id: scenario.id,
      name: scenario.projectName,
      state: scenario.state,
      district: scenario.district,
      mpName: scenario.mp,
      category: scenario.category || 'Infrastructure',
      sanctionAmount: 180.0,
      expenditure: 140.0,
      remainingFund: 40.0,
      fundUtilization: 77.8,
      progress: 45,
      startDate: '2024-06-15',
      expectedCompletionDate: '2025-11-20',
      status: 'Delayed',
      riskScore: scenario.riskScore,
      riskLevel: scenario.severity === 'CRITICAL' ? 'High' : 'Moderate',
      aiConfidence: scenario.aiConfidence,
      vendor: 'Regional Infrastructure Consortium Ltd',
      geoLocation: { lat: 23.18, lng: 79.98, address: `${scenario.district}, ${scenario.state}` },
      paymentHistory: [
        { milestone: 'Phase 1 Civil Mobilization', amount: 90.0, date: '2024-08-10', status: 'Cleared', ref: `PFMS-${scenario.id}-01` },
        { milestone: 'Phase 2 Structural Tranche', amount: 50.0, date: '2025-01-15', status: 'Cleared', ref: `PFMS-${scenario.id}-02` },
      ],
      delayPrediction: { expectedDelayDays: 60, weatherRisk: 'Moderate', materialSupplyRisk: 'High', summary: scenario.primaryFlag },
      complianceStatus: { sanctionApproved: true, mbRecorded: false, geoTagVerified: false, piiCompliant: true },
    };

    setSelectedScenarioModal(null);
    setSelectedProjectModal(projectToOpen);
  };

  return (
    <div className="page-container risk-lab-container">
      <PageHeader
        title="AI RISK LAB"
        subtitle="Forensic neural surveillance engine evaluating 60+ real-world risk scenarios across all Indian States & Constituencies."
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <button
              id="btn-run-ai-analysis"
              className="run-ai-btn"
              onClick={handleRunAnalysis}
              disabled={isScanning}
            >
              <BrainCircuit
                size={18}
                className={isScanning ? 'dot-pulse' : ''}
                style={{ animation: isScanning ? 'spin 1.5s linear infinite' : 'none' }}
              />
              {isScanning ? 'Running Neural Audit...' : 'RUN AI ANALYSIS'}
            </button>
            <ExportButton data={filteredScenarios} filename="mplads-ai-risk-scenarios" />
          </div>
        }
      />

      {/* Hero Scanner Section */}
      <div className={`risk-hero-scanner ${isScanning ? 'scanning-active' : ''}`}>
        {isScanning && <div className="scanner-radar-line" />}
        <div className="risk-hero-content">
          <div className="risk-hero-text">
            <div className="risk-engine-badge">
              <Zap size={13} />
              YUVATECH-AI Risk Screening Engine v2.4 Active
            </div>
            <h2 className="risk-hero-title">Continuous Algorithmic Risk Surveillance</h2>
            <p className="risk-hero-subtitle">
              Evaluating nationwide sanctioned works through a 6-vector multi-layer risk model.
              Identifies cost overruns, payment anomalies, duplicate GIS works, delay horizons, low fund utilization, and statutory compliance violations.
            </p>
          </div>
        </div>

        {/* Dynamic 6-Stage RUN AI ANALYSIS Progression Sequence */}
        <AnimatePresence>
          {isScanning && (
            <motion.div
              className="analysis-progress-strip"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="analysis-status-text">
                <RefreshCw size={16} style={{ animation: 'spin 1s linear infinite' }} />
                <span>{scanStagesList[scanStepIndex] || 'Finalizing neural weights...'}</span>
              </div>

              <div className="analysis-stages-stepper">
                {scanStagesList.map((st, sIdx) => (
                  <div
                    key={sIdx}
                    className={`step-dot-chip ${
                      sIdx < scanStepIndex ? 'completed' : sIdx === scanStepIndex ? 'active' : 'pending'
                    }`}
                  >
                    <span className="step-dot-num">{sIdx + 1}</span>
                    <span className="step-dot-label">{st.replace('...', '')}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {scanCompleteBanner && !isScanning && (
            <motion.div
              className="analysis-progress-strip"
              style={{
                borderColor: 'var(--status-safe)',
                background: 'rgba(52, 211, 153, 0.12)',
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="analysis-status-text" style={{ color: 'var(--status-safe)' }}>
                <CheckCircle2 size={18} />
                <span>
                  AI ANALYSIS COMPLETE ({appliedFilters.state || 'All-India'}):{' '}
                  <strong>{currentStats.anomaliesDetected}</strong> anomalies detected |{' '}
                  <strong>{currentStats.criticalCases}</strong> critical cases |{' '}
                  <strong>₹{currentStats.potentialSavingsCr} Cr</strong> potential savings identified
                </span>
              </div>
              <button
                className="btn btn-sm btn-ghost"
                onClick={() => setScanCompleteBanner(false)}
                style={{ color: 'var(--text-secondary)' }}
              >
                Dismiss
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 4 Telemetry Stats Header Tiles (Dynamic) */}
        <div className="risk-telemetry-grid">
          <div className="risk-stat-tile">
            <div className="risk-stat-header">
              <span className="risk-stat-label">Records Analyzed</span>
              <FileSearch size={16} color="var(--accent-purple-300)" />
            </div>
            <div className="risk-stat-val" style={{ color: 'var(--text-primary)' }}>
              {currentStats.recordsAnalyzed.toLocaleString()}
            </div>
            <div className="risk-stat-pulse">
              <span className="dot dot-purple dot-pulse" /> {appliedFilters.state || 'Nationwide'} live telemetry
            </div>
          </div>

          <div className="risk-stat-tile">
            <div className="risk-stat-header">
              <span className="risk-stat-label">Patterns Evaluated</span>
              <BrainCircuit size={16} color="var(--cyan)" />
            </div>
            <div className="risk-stat-val" style={{ color: 'var(--cyan)' }}>
              {currentStats.patternsEvaluated.toLocaleString()}
            </div>
            <div className="risk-stat-pulse">
              <span className="dot dot-safe" /> 60 forensic scenarios active
            </div>
          </div>

          <div className="risk-stat-tile">
            <div className="risk-stat-header">
              <span className="risk-stat-label">High Risk / Anomalies</span>
              <AlertTriangle size={16} color="var(--status-warning)" />
            </div>
            <div className="risk-stat-val" style={{ color: 'var(--status-warning)' }}>
              {currentStats.anomaliesDetected}
            </div>
            <div className="risk-stat-pulse" style={{ color: 'var(--status-warning)' }}>
              <span className="dot dot-warning" /> Flagged for district inspection
            </div>
          </div>

          <div className="risk-stat-tile" style={{ borderColor: 'rgba(244, 114, 114, 0.3)' }}>
            <div className="risk-stat-header">
              <span className="risk-stat-label">Potential Savings</span>
              <ShieldCheck size={16} color="var(--status-critical)" />
            </div>
            <div className="risk-stat-val" style={{ color: 'var(--status-critical)' }}>
              ₹{currentStats.potentialSavingsCr} Cr
            </div>
            <div className="risk-stat-pulse" style={{ color: 'var(--status-critical)' }}>
              <span className="dot dot-critical dot-pulse" /> {currentStats.criticalCases} critical cases
            </div>
          </div>
        </div>
      </div>

      {/* Multi-Criteria Filter Panel for State, District, Project, Category, House, Term, Risk Level */}
      <div className="filter-card-wrapper" style={{ background: 'var(--surface-800)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-4)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-3)', color: 'var(--accent-purple-300)', fontSize: 'var(--text-xs)', fontWeight: 'bold', textTransform: 'uppercase' }}>
          <Filter size={14} /> FILTER SCENARIOS & RE-RUN AI ANALYSIS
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

      {/* Navigation Tabs */}
      <div className="risk-tabs-header">
        <div className="risk-nav-buttons">
          <button
            className={`risk-nav-btn ${activeTab === 'anomalies' ? 'active' : ''}`}
            onClick={() => setActiveTab('anomalies')}
          >
            <AlertTriangle size={15} />
            Anomaly Scenarios ({filteredScenarios.length})
          </button>
          <button
            className={`risk-nav-btn ${activeTab === 'score' ? 'active' : ''}`}
            onClick={() => setActiveTab('score')}
          >
            <Scale size={15} />
            Risk Scoring Engine
          </button>
          <button
            className={`risk-nav-btn ${activeTab === 'insights' ? 'active' : ''}`}
            onClick={() => setActiveTab('insights')}
          >
            <Sparkles size={15} />
            AI Insights ({aiInsightsMasterList.length})
          </button>
        </div>
        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
          Model Accuracy: <strong style={{ color: 'var(--status-safe)' }}>{currentStats.modelAccuracy}%</strong>
        </div>
      </div>

      {/* TAB 1: ANOMALY SCENARIOS LIST (WITH CLICKABLE RESULTS) */}
      {activeTab === 'anomalies' && (
        <div className="anomalies-container">
          {filteredScenarios.length > 0 ? (
            filteredScenarios.map((item, idx) => {
              const isExpanded = expandedAnomalyId === item.id;
              return (
                <motion.div
                  key={item.id}
                  className="anomaly-card"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(idx * 0.03, 0.3) }}
                >
                  <div className="anomaly-top-bar">
                    <div className="anomaly-title-area">
                      <div className="anomaly-id-tag" style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center' }}>
                        <span className="clickable-badge" onClick={() => setSelectedScenarioModal(item)}>
                          {item.id}
                        </span>
                        <span>•</span>
                        <span
                          className="clickable-link"
                          onClick={() => handleFilterChange('district', item.district)}
                          title="Click to filter by District"
                        >
                          {item.location || `${item.district}, ${item.state}`}
                        </span>
                        <span>•</span>
                        <span className="tag tag-purple">{item.scenarioType || 'Cost Overrun'}</span>
                      </div>

                      <div
                        className="anomaly-project-title clickable-title"
                        onClick={() => setSelectedScenarioModal(item)}
                      >
                        {item.projectName}
                      </div>

                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginTop: '2px' }}>
                        Sanctioned by <strong>{item.mp}</strong> ({item.house || 'Lok Sabha'})
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                      <span
                        className="clickable-badge"
                        onClick={() => setSelectedScenarioModal(item)}
                      >
                        <RiskBadge
                          level={item.severity === 'CRITICAL' ? 'critical' : item.severity === 'HIGH' ? 'high' : 'medium'}
                          label={item.severity}
                          size="md"
                        />
                      </span>

                      <div
                        style={{
                          padding: '4px 10px',
                          background: 'rgba(124, 77, 255, 0.1)',
                          border: '1px solid rgba(124, 77, 255, 0.25)',
                          borderRadius: 'var(--radius-full)',
                          fontSize: 'var(--text-xs)',
                          color: 'var(--accent-purple-300)',
                          fontWeight: 'var(--weight-semibold)',
                        }}
                      >
                        Confidence: {item.aiConfidence}
                      </div>

                      <button
                        className="btn btn-ghost btn-xs"
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedAnomalyId(isExpanded ? null : item.id);
                        }}
                      >
                        {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                      </button>
                    </div>
                  </div>

                  {/* Primary Anomaly Flag Alert Strip */}
                  <div
                    className="anomaly-flag-strip clickable-strip"
                    onClick={() => setSelectedScenarioModal(item)}
                  >
                    <AlertTriangle size={15} color="var(--status-critical)" />
                    <span><strong>Primary Flag:</strong> {item.primaryFlag}</span>
                  </div>

                  {/* Metrics Strip */}
                  <div className="anomaly-metrics-strip">
                    <div className="anomaly-metric-box">
                      <span className="anomaly-metric-key">Expected Cost</span>
                      <span className="anomaly-metric-val">{item.expectedCost}</span>
                    </div>
                    <div className="anomaly-metric-box">
                      <span className="anomaly-metric-key">Actual Cost</span>
                      <span className="anomaly-metric-val">{item.actualCost}</span>
                    </div>
                    <div className="anomaly-metric-box">
                      <span className="anomaly-metric-key">Deviation</span>
                      <span className="anomaly-metric-val" style={{ color: 'var(--status-critical)' }}>
                        {item.deviation}
                      </span>
                    </div>
                    <div className="anomaly-metric-box">
                      <span className="anomaly-metric-key">Risk Score</span>
                      <span className="anomaly-metric-val" style={{ color: item.riskScore > 80 ? 'var(--status-critical)' : 'var(--status-warning)' }}>
                        {item.riskScore} / 100
                      </span>
                    </div>
                  </div>

                  {/* Quick Action Bar for Modal Triggers */}
                  <div className="anomaly-quick-actions">
                    <button
                      className="btn btn-xs btn-secondary"
                      onClick={() => setSelectedScenarioModal(item)}
                    >
                      <Eye size={12} /> View Evidence & Full Dossier
                    </button>
                    <button
                      className="btn btn-xs btn-ghost"
                      onClick={() => handleOpenLinkedProject(item)}
                    >
                      <ExternalLink size={12} /> Open Project Ledger
                    </button>
                  </div>

                  {/* EXPLAINABLE AI EXPANDABLE DRAWER */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        className="xai-explanation-drawer"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                      >
                        <div className="xai-header">
                          <Crosshair size={15} />
                          WHY DID AI FLAG THIS ANOMALY? (EXPLAINABLE AI REASONING)
                        </div>

                        <div className="xai-evidence-list">
                          {item.evidence.map((point, pIdx) => (
                            <div key={pIdx} className="xai-evidence-item">
                              <span className="xai-bullet" />
                              <span>{point}</span>
                            </div>
                          ))}
                        </div>

                        <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-4)' }}>
                          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Contributing Factors:</span>
                          {item.riskFactors.map((rf, rfIdx) => (
                            <span key={rfIdx} className="tag tag-purple">
                              {rf}
                            </span>
                          ))}
                        </div>

                        <div className="xai-action-recommendation">
                          <Target size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                          <div>
                            <strong>Recommended Vigilance Action:</strong> {item.recommendedAction}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          ) : (
            <div style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--text-muted)', background: 'var(--surface-800)', borderRadius: 'var(--radius-xl)' }}>
              No anomaly scenarios match the current filter selection. Try clearing filters.
            </div>
          )}
        </div>
      )}

      {/* TAB 2: RISK SCORING SYSTEM & FORMULA BREAKDOWN */}
      {activeTab === 'score' && (
        <div className="risk-score-overview-grid">
          {/* Left: Animated Radial Risk Meter */}
          <div className="risk-gauge-card">
            <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--weight-bold)', color: 'var(--text-primary)' }}>
              {appliedFilters.state ? `${appliedFilters.state} AI Risk Score` : 'National AI Composite Risk Index'}
            </h3>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginTop: '4px' }}>
              Dynamic weighted risk score evaluated across 60+ screening scenarios
            </p>

            <div className="radial-meter-container">
              <svg width="200" height="200" viewBox="0 0 160 160">
                <circle
                  cx="80"
                  cy="80"
                  r="65"
                  fill="none"
                  stroke="var(--surface-600)"
                  strokeWidth="12"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="65"
                  fill="none"
                  stroke="url(#riskGradient)"
                  strokeWidth="12"
                  strokeDasharray="408"
                  strokeDashoffset={408 - (408 * currentStats.overallRiskScore) / 100}
                  strokeLinecap="round"
                  transform="rotate(-90 80 80)"
                  style={{ transition: 'stroke-dashoffset 1.5s ease-out' }}
                />
                <defs>
                  <linearGradient id="riskGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#f47272" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="radial-score-center">
                <span className="radial-score-value" style={{ color: currentStats.overallRiskScore > 75 ? 'var(--status-critical)' : 'var(--status-warning)' }}>
                  {currentStats.overallRiskScore}
                </span>
                <span className="radial-score-label">OUT OF 100</span>
              </div>
            </div>

            <div className="risk-level-tag risk-level-high">
              <AlertTriangle size={15} />
              {currentStats.overallRiskScore > 80 ? 'CRITICAL RISK LEVEL (81-100)' : 'HIGH RISK LEVEL (61-80)'}
            </div>

            <div className="risk-scale-legend">
              <span style={{ color: 'var(--status-safe)' }}>0-30 LOW</span>
              <span style={{ color: 'var(--status-warning)' }}>31-60 MODERATE</span>
              <span style={{ color: 'var(--status-critical)', fontWeight: 'bold' }}>61-80 HIGH</span>
              <span style={{ color: '#ef4444' }}>81-100 CRITICAL</span>
            </div>
          </div>

          {/* Right: Weighted Risk Components Breakdown */}
          <div className="risk-breakdown-card">
            <div>
              <div className="breakdown-header">
                <span className="breakdown-header-title">Composite Risk Weighting Formula</span>
                <span className="breakdown-formula-note">∑(Factor Severity × Vector Weight)</span>
              </div>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginBottom: 'var(--space-6)' }}>
                Evaluates project performance dynamically across cost escalation, payment surges, GIS overlaps, delay horizons, utilization dormancy, and statutory compliance.
              </p>

              <div className="weights-list">
                {riskWeightsList.map((w) => (
                  <div key={w.key} className="weight-item-row">
                    <div className="weight-meta-line">
                      <span className="weight-title">
                        <span className="dot" style={{ background: w.color }} />
                        {w.name} ({w.weight}%)
                      </span>
                      <span>
                        Factor Severity: <strong style={{ color: w.color }}>{w.score}/100</strong>
                      </span>
                    </div>
                    <div className="weight-bar-bg">
                      <div
                        className="weight-bar-fill"
                        style={{
                          width: `${w.score}%`,
                          background: w.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                marginTop: 'var(--space-6)',
                padding: 'var(--space-4)',
                background: 'var(--surface-750)',
                borderRadius: 'var(--radius-md)',
                fontSize: 'var(--text-xs)',
                color: 'var(--text-tertiary)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-3)',
              }}
            >
              <Layers size={18} color="var(--accent-purple-300)" />
              <div>
                <strong>Explainable AI Protocol:</strong> Prevents black-box algorithmic bias while providing verifiable evidence trails to District Magistrates, MoSPI, and CAG auditors.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: REALISTIC AI INSIGHTS */}
      {activeTab === 'insights' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-5)' }}>
            <div>
              <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--weight-bold)', color: 'var(--text-primary)' }}>
                Systemic Patterns Discovered by Neural Cluster Analysis
              </h3>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginTop: '2px' }}>
                Unsupervised clustering and graph neural network insights across Indian constituencies
              </p>
            </div>
            <div className="tag tag-cyan">20 Pattern Models Active</div>
          </div>

          <div className="insights-grid">
            {aiInsightsMasterList.map((ins, idx) => (
              <motion.div
                key={ins.id}
                className="ai-insight-card"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03 }}
              >
                <div>
                  <div className="insight-category-bar">
                    <span
                      style={{
                        fontSize: 'var(--text-2xs)',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--cyan)',
                        textTransform: 'uppercase',
                      }}
                    >
                      {ins.category}
                    </span>
                    <span
                      className={`tag ${
                        ins.urgency === 'CRITICAL' ? 'tag-critical' : ins.urgency === 'HIGH' ? 'tag-warning' : 'tag-purple'
                      }`}
                    >
                      {ins.urgency}
                    </span>
                  </div>

                  <h4
                    className="insight-title clickable-title"
                    onClick={() => setSelectedInsightModal(ins)}
                  >
                    {ins.title}
                  </h4>
                  <p className="insight-description">{ins.description}</p>
                </div>

                <div>
                  <div className="insight-footer-meta">
                    <div>
                      <span style={{ color: 'var(--text-muted)' }}>Confidence: </span>
                      <strong style={{ color: 'var(--accent-purple-300)' }}>{ins.confidence}</strong>
                    </div>
                    <div>
                      <span style={{ color: 'var(--text-muted)' }}>Impact: </span>
                      <strong style={{ color: 'var(--status-critical)' }}>{ins.impact}</strong>
                    </div>
                  </div>

                  <button
                    className="btn btn-secondary btn-sm"
                    style={{ width: '100%', marginTop: 'var(--space-3)' }}
                    onClick={() => setSelectedInsightModal(ins)}
                  >
                    Explore Pattern <ExternalLink size={12} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Scenario Detail Modal (Triggered when clicking any anomaly result) */}
      {selectedScenarioModal && (
        <ScenarioDetailModal
          isOpen={Boolean(selectedScenarioModal)}
          onClose={() => setSelectedScenarioModal(null)}
          scenario={selectedScenarioModal}
          onOpenProject={handleOpenLinkedProject}
        />
      )}

      {/* Full Project Detail Dossier Modal */}
      {selectedProjectModal && (
        <ProjectDetailModal
          isOpen={Boolean(selectedProjectModal)}
          onClose={() => setSelectedProjectModal(null)}
          project={selectedProjectModal}
        />
      )}

      {/* Insight Pattern Modal */}
      {selectedInsightModal && (
        <div className="modal-overlay" onClick={() => setSelectedInsightModal(null)}>
          <div className="modal modal-md" onClick={(e) => e.stopPropagation()} style={{ padding: 'var(--space-6)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
              <span className="tag tag-cyan">{selectedInsightModal.category}</span>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{selectedInsightModal.id}</span>
            </div>

            <h3 style={{ fontSize: 'var(--text-xl)', color: 'var(--text-primary)', marginBottom: 'var(--space-3)' }}>
              {selectedInsightModal.title}
            </h3>

            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: 'var(--space-5)' }}>
              {selectedInsightModal.description}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 'var(--space-3)',
                background: 'var(--surface-700)',
                padding: 'var(--space-4)',
                borderRadius: 'var(--radius-md)',
                marginBottom: 'var(--space-6)',
              }}
            >
              <div>
                <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>AI CONFIDENCE</div>
                <div style={{ fontSize: 'var(--text-lg)', fontWeight: 'bold', color: 'var(--cyan)' }}>
                  {selectedInsightModal.confidence}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>FISCAL IMPACT</div>
                <div style={{ fontSize: 'var(--text-lg)', fontWeight: 'bold', color: 'var(--status-critical)' }}>
                  {selectedInsightModal.impact}
                </div>
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>AFFECTED ENTITIES</div>
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)', marginTop: '2px' }}>
                  {selectedInsightModal.affectedEntities}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-3)' }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setSelectedInsightModal(null)}>
                Close
              </button>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  alert(`Vigilance notice issued for ${selectedInsightModal.title}`);
                  setSelectedInsightModal(null);
                }}
              >
                Issue Vigilance Notice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
