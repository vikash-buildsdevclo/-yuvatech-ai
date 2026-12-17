import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  MapPin,
  Trophy,
  Target,
  Activity,
  AlertTriangle,
  Building2,
  ChevronRight,
  TrendingDown,
  DollarSign,
  Layers,
  Sparkles,
  ArrowRight,
  FileSearch,
  CheckCircle2,
  FolderKanban,
  ExternalLink
} from 'lucide-react';
import PageHeader from '../../components/PageHeader/PageHeader';
import RiskBadge from '../../components/RiskBadge/RiskBadge';
import ExportButton from '../../components/ExportButton/ExportButton';
import ProjectDetailModal from '../../components/ProjectDetailModal/ProjectDetailModal';
import { statesInteractiveData } from '../../data/complianceData';
import { masterProjectsData } from '../../data/masterProjectsData';
import './States.css';

export default function States() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const queryState = searchParams.get('state');

  // Find initial state code
  const initialSelectedCode = queryState
    ? statesInteractiveData.find((s) => s.name.toLowerCase() === queryState.toLowerCase())?.code || 'MP'
    : 'MP';

  const [selectedStateCode, setSelectedStateCode] = useState(initialSelectedCode);
  const [districtCategoryFilter, setDistrictCategoryFilter] = useState('All');
  const [selectedDistrictModal, setSelectedDistrictModal] = useState(null);
  const [inspectedProject, setInspectedProject] = useState(null);

  const currentState =
    statesInteractiveData.find((s) => s.code === selectedStateCode) || statesInteractiveData[0];

  const filteredDistricts = currentState.districts.filter((d) => {
    if (districtCategoryFilter === 'All') return true;
    return d.category === districtCategoryFilter;
  });

  // Projects associated with currently selected state
  const stateProjects = useMemo(() => {
    return masterProjectsData.filter((p) => p.state.toLowerCase() === currentState.name.toLowerCase());
  }, [currentState]);

  // Projects associated with inspected district modal
  const districtProjects = useMemo(() => {
    if (!selectedDistrictModal) return [];
    return masterProjectsData.filter(
      (p) =>
        p.state.toLowerCase() === currentState.name.toLowerCase() &&
        p.district.toLowerCase() === selectedDistrictModal.name.toLowerCase()
    );
  }, [selectedDistrictModal, currentState]);

  return (
    <div className="page-container states-intelligence-page">
      <PageHeader
        title="DISTRICT & STATE INTELLIGENCE"
        subtitle="Interactive National Risk Map & District Level Heuristic Profiling — Explore state fund trajectories, district risk scores, and potential fiscal leakages."
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => navigate(`/projects?state=${encodeURIComponent(currentState.name)}`)}
            >
              <FolderKanban size={14} /> View All {currentState.name} Projects
            </button>
            <ExportButton data={statesInteractiveData} filename="mplads-state-district-data" />
          </div>
        }
      />

      {/* State & Risk Map Selector */}
      <div className="national-map-card">
        <div className="map-header-row">
          <div>
            <span className="tag tag-cyan">National Geo-Risk Surveillance</span>
            <h3 className="map-title">Interactive State Risk Matrix</h3>
          </div>
          <div className="map-risk-legend">
            <span className="legend-dot dot-safe">Low Risk (0-30)</span>
            <span className="legend-dot dot-warning">Moderate (31-60)</span>
            <span className="legend-dot dot-high">High (61-80)</span>
            <span className="legend-dot dot-critical">Critical (81-100)</span>
          </div>
        </div>

        {/* State Interactive Tabs / Tiles Map */}
        <div className="state-pills-grid">
          {statesInteractiveData.map((st) => {
            const isSelected = selectedStateCode === st.code;
            const riskClass =
              st.riskLevel === 'Low'
                ? 'risk-pill-low'
                : st.riskLevel === 'Moderate'
                ? 'risk-pill-mod'
                : st.riskLevel === 'High'
                ? 'risk-pill-high'
                : 'risk-pill-crit';

            return (
              <button
                key={st.code}
                className={`state-selection-pill ${riskClass} ${isSelected ? 'active' : ''}`}
                onClick={() => {
                  setSelectedStateCode(st.code);
                  setSearchParams({ state: st.name });
                }}
              >
                <div className="st-pill-top">
                  <span className="st-code">{st.code}</span>
                  <span className="st-risk-tag">{st.riskLevel}</span>
                </div>
                <div className="st-name">{st.name}</div>
                <div className="st-stat-line">
                  <span>₹{st.fundSpentCr} Cr spent</span>
                  <strong>{st.utilization}%</strong>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* State Overview & District Drilldown */}
      <div className="state-drilldown-layout">
        {/* Left: State Telemetry Banner */}
        <div className="state-summary-banner">
          <div className="st-summary-header">
            <div>
              <span className="tag tag-purple">Selected State Overview</span>
              <h2 className="st-large-name">{currentState.name}</h2>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                {currentState.totalProjects.toLocaleString()} Total Sanctioned Projects across {currentState.districts.length} Monitored Key Districts
              </p>
            </div>

            <RiskBadge
              level={currentState.riskLevel === 'Critical' ? 'critical' : currentState.riskLevel === 'High' ? 'high' : 'safe'}
              label={`${currentState.riskLevel} Risk (${currentState.riskScore}/100)`}
              size="md"
            />
          </div>

          <div className="st-kpi-grid">
            <div className="st-kpi-tile">
              <span className="st-kpi-k">Total Allocation</span>
              <span className="st-kpi-v">₹{currentState.fundAllocatedCr} Cr</span>
            </div>
            <div className="st-kpi-tile">
              <span className="st-kpi-k">Total Expenditure</span>
              <span className="st-kpi-v">₹{currentState.fundSpentCr} Cr</span>
            </div>
            <div className="st-kpi-tile">
              <span className="st-kpi-k">Fund Utilization</span>
              <span className="st-kpi-v" style={{ color: 'var(--status-safe)' }}>{currentState.utilization}%</span>
            </div>
            <div className="st-kpi-tile">
              <span className="st-kpi-k">Completed Works</span>
              <span className="st-kpi-v" style={{ color: 'var(--status-safe)' }}>{(currentState.completedProjects || Math.round(currentState.totalProjects * 0.85)).toLocaleString()}</span>
            </div>
            <div className="st-kpi-tile">
              <span className="st-kpi-k">Pending Works</span>
              <span className="st-kpi-v" style={{ color: 'var(--status-critical)' }}>{(currentState.pendingProjects || Math.round(currentState.totalProjects * 0.15)).toLocaleString()}</span>
            </div>
            <div className="st-kpi-tile">
              <span className="st-kpi-k">High Risk Works</span>
              <span className="st-kpi-v" style={{ color: 'var(--status-warning)' }}>{currentState.highRiskProjects || currentState.activeAnomalies} Works</span>
            </div>
          </div>
        </div>

        {/* Right: District Intelligence Section */}
        <div className="district-intelligence-section">
          <div className="district-filter-row">
            <div>
              <h3 className="section-title" style={{ margin: 0 }}>District Intelligence Ranking ({currentState.name})</h3>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginTop: '2px' }}>
                Click any district card below to inspect its dedicated dashboard, works breakdown & AI anomalies
              </p>
            </div>

            {/* Category Filter Chips */}
            <div className="district-filter-chips">
              {['All', 'Top Performing', 'High Risk', 'Low Fund Utilization'].map((cat) => (
                <button
                  key={cat}
                  className={`cat-chip ${districtCategoryFilter === cat ? 'active' : ''}`}
                  onClick={() => setDistrictCategoryFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* District Cards Grid */}
          <div className="districts-cards-grid">
            {filteredDistricts.map((dist, idx) => (
              <motion.div
                key={dist.id}
                className="district-card"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => setSelectedDistrictModal(dist)}
              >
                <div className="dist-card-top">
                  <div>
                    <span className="tag tag-cyan" style={{ fontSize: '10px' }}>{dist.category}</span>
                    <h4 className="dist-name">{dist.name} District</h4>
                    <span className="dist-id">{dist.id}</span>
                  </div>

                  <div className="dist-scores-stack">
                    <div className="dist-score-pill score-perf">
                      Perf: <strong>{dist.performanceScore}/100</strong>
                    </div>
                    <div className="dist-score-pill score-risk">
                      Risk: <strong>{dist.riskScore}/100</strong>
                    </div>
                  </div>
                </div>

                <div className="dist-stats-grid">
                  <div className="dist-stat-box">
                    <span className="dist-stat-k">Projects</span>
                    <span className="dist-stat-v">{dist.projects}</span>
                  </div>
                  <div className="dist-stat-box">
                    <span className="dist-stat-k">Fund Utilization</span>
                    <span className="dist-stat-v" style={{ color: 'var(--status-safe)' }}>{dist.utilization}%</span>
                  </div>
                  <div className="dist-stat-box">
                    <span className="dist-stat-k">AI Anomalies</span>
                    <span className="dist-stat-v" style={{ color: 'var(--status-critical)' }}>{dist.aiAnomalies}</span>
                  </div>
                  <div className="dist-stat-box">
                    <span className="dist-stat-k">Completed</span>
                    <span className="dist-stat-v" style={{ color: 'var(--status-safe)' }}>{dist.completedWorks || Math.round(dist.projects * 0.88)}</span>
                  </div>
                </div>

                <div className="dist-action-link">
                  <span>Open {dist.name} Intelligence Page</span>
                  <ChevronRight size={14} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* DISTRICT INTELLIGENCE PROFILE MODAL (Rich Dashboard with Projects & Charts) */}
      {selectedDistrictModal && (
        <div className="modal-overlay" onClick={() => setSelectedDistrictModal(null)}>
          <div className="modal modal-lg" onClick={(e) => e.stopPropagation()} style={{ padding: 'var(--space-6)', maxHeight: '85vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-4)' }}>
              <div>
                <span className="tag tag-purple">{currentState.name} • {selectedDistrictModal.id}</span>
                <h3 style={{ fontSize: 'var(--text-2xl)', fontWeight: 'bold', color: 'var(--text-primary)', marginTop: '4px' }}>
                  {selectedDistrictModal.name} District Intelligence
                </h3>
              </div>
              <RiskBadge
                level={selectedDistrictModal.riskScore > 75 ? 'critical' : selectedDistrictModal.riskScore > 50 ? 'high' : 'safe'}
                label={`Risk Score: ${selectedDistrictModal.riskScore}/100`}
                size="md"
              />
            </div>

            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: 'var(--space-5)' }}>
              {selectedDistrictModal.overview}
            </p>

            {/* 6 Key Telemetry KPIs for Selected District */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                gap: 'var(--space-3)',
                background: 'var(--surface-700)',
                padding: 'var(--space-4)',
                borderRadius: 'var(--radius-lg)',
                marginBottom: 'var(--space-5)',
              }}
            >
              <div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>DISTRICT PROJECTS</div>
                <div style={{ fontSize: 'var(--text-md)', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                  {selectedDistrictModal.projects} Works
                </div>
              </div>
              <div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>DISTRICT FUND</div>
                <div style={{ fontSize: 'var(--text-md)', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                  ₹{selectedDistrictModal.fundAllocatedCr} Cr
                </div>
              </div>
              <div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>EXPENDITURE</div>
                <div style={{ fontSize: 'var(--text-md)', fontWeight: 'bold', color: 'var(--cyan)' }}>
                  ₹{selectedDistrictModal.fundSpentCr} Cr
                </div>
              </div>
              <div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>FUND UTILIZATION</div>
                <div style={{ fontSize: 'var(--text-md)', fontWeight: 'bold', color: 'var(--status-safe)' }}>
                  {selectedDistrictModal.utilization}%
                </div>
              </div>
              <div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>COMPLETED WORKS</div>
                <div style={{ fontSize: 'var(--text-md)', fontWeight: 'bold', color: 'var(--status-safe)' }}>
                  {selectedDistrictModal.completedWorks || Math.round(selectedDistrictModal.projects * 0.88)}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>PENDING WORKS</div>
                <div style={{ fontSize: 'var(--text-md)', fontWeight: 'bold', color: 'var(--status-critical)' }}>
                  {selectedDistrictModal.pendingWorks || Math.round(selectedDistrictModal.projects * 0.12)}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>HIGH RISK PROJECTS</div>
                <div style={{ fontSize: 'var(--text-md)', fontWeight: 'bold', color: 'var(--status-warning)' }}>
                  {selectedDistrictModal.highRiskProjects || selectedDistrictModal.delays || 4} Works
                </div>
              </div>
              <div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>AI ANOMALIES</div>
                <div style={{ fontSize: 'var(--text-md)', fontWeight: 'bold', color: 'var(--status-critical)' }}>
                  {selectedDistrictModal.aiAnomalies} Cases
                </div>
              </div>
            </div>

            {/* District Associated Project List */}
            <div style={{ marginTop: 'var(--space-4)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
                <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                  Active Works in {selectedDistrictModal.name} District ({districtProjects.length > 0 ? districtProjects.length : 'Live Registry'} Works)
                </h4>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setSelectedDistrictModal(null);
                    navigate(`/projects?state=${encodeURIComponent(currentState.name)}&district=${encodeURIComponent(selectedDistrictModal.name)}`);
                  }}
                >
                  Inspect in Find Projects <ExternalLink size={12} />
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                {(districtProjects.length > 0 ? districtProjects : masterProjectsData.slice(0, 3)).map((proj) => (
                  <div
                    key={proj.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      background: 'var(--surface-800)',
                      padding: 'var(--space-3) var(--space-4)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--glass-border)',
                      cursor: 'pointer'
                    }}
                    onClick={() => setInspectedProject(proj)}
                  >
                    <div>
                      <div style={{ fontSize: '10px', color: 'var(--accent-purple-300)', fontWeight: 'bold' }}>{proj.id} • {proj.category}</div>
                      <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'bold', color: 'var(--text-primary)' }}>{proj.name}</div>
                      <div style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>Sanction: ₹{proj.sanctionAmount} L • Progress: {proj.progress}%</div>
                    </div>
                    <RiskBadge
                      level={proj.riskScore > 70 ? 'critical' : proj.riskScore > 40 ? 'high' : 'safe'}
                      label={`${proj.status} (${proj.riskScore}/100)`}
                      size="sm"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-3)', marginTop: 'var(--space-6)' }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setSelectedDistrictModal(null)}>
                Close
              </button>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => {
                  alert(`Dispatched District Vigilance Audit Pack for ${selectedDistrictModal.name} to State Nodal Officer.`);
                  setSelectedDistrictModal(null);
                }}
              >
                Export {selectedDistrictModal.name} Audit Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Project Intelligence Profile Modal */}
      <ProjectDetailModal
        isOpen={Boolean(inspectedProject)}
        onClose={() => setInspectedProject(null)}
        project={inspectedProject}
      />
    </div>
  );
}
