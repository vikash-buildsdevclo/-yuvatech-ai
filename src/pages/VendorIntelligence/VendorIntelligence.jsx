import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  HardHat,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  Clock,
  TrendingUp,
  AlertTriangle,
  FileText,
  Search,
  Filter,
  Layers,
  MapPin,
  GitCompare,
  ArrowRight,
  Eye,
  X,
  Sparkles,
  DollarSign,
  AlertOctagon,
  Scale,
  BrainCircuit,
  ExternalLink
} from 'lucide-react';
import PageHeader from '../../components/PageHeader/PageHeader';
import MetricCard from '../../components/MetricCard/MetricCard';
import ProjectDetailModal from '../../components/ProjectDetailModal/ProjectDetailModal';
import {
  sampleVendorsData,
  vendorCategories,
  calculateVendorOverview
} from '../../data/vendorsData';
import { masterProjectsData } from '../../data/masterProjectsData';
import { useApp } from '../../context/AppContext';
import './VendorIntelligence.css';

export default function VendorIntelligence() {
  const navigate = useNavigate();
  const { createCase, addAuditLog } = useApp();

  const [vendors, setVendors] = useState(sampleVendorsData);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All Types');
  const [searchTerm, setSearchTerm] = useState('');
  const [riskFilter, setRiskFilter] = useState('ALL'); // 'ALL' | 'CRITICAL' | 'MEDIUM' | 'LOW'
  const [compareList, setCompareList] = useState([]);
  const [showCompareModal, setShowCompareModal] = useState(false);
  const [selectedProjectForModal, setSelectedProjectForModal] = useState(null);

  // Overview stats
  const overview = useMemo(() => calculateVendorOverview(vendors), [vendors]);

  // Filtered Vendors
  const filteredVendors = useMemo(() => {
    return vendors.filter((v) => {
      const term = searchTerm.toLowerCase();
      const matchesSearch =
        !term ||
        v.name.toLowerCase().includes(term) ||
        v.id.toLowerCase().includes(term) ||
        v.primaryDistrict.toLowerCase().includes(term) ||
        v.state.toLowerCase().includes(term);

      const matchesCat = activeCategory === 'All Types' || v.category === activeCategory;
      const matchesRisk = riskFilter === 'ALL' || v.riskLevel === riskFilter;

      return matchesSearch && matchesCat && matchesRisk;
    });
  }, [vendors, searchTerm, activeCategory, riskFilter]);

  // Ranking lists
  const highRiskVendors = useMemo(
    () => [...vendors].sort((a, b) => b.aiRiskScore - a.aiRiskScore).slice(0, 3),
    [vendors]
  );
  const topPerformingVendors = useMemo(
    () => [...vendors].sort((a, b) => b.complianceScore - a.complianceScore).slice(0, 3),
    [vendors]
  );

  // Comparison toggle
  const toggleCompare = (vendor) => {
    if (compareList.some((v) => v.id === vendor.id)) {
      setCompareList(compareList.filter((v) => v.id !== vendor.id));
    } else {
      if (compareList.length >= 3) {
        alert('You can compare up to 3 vendors simultaneously.');
        return;
      }
      setCompareList([...compareList, vendor]);
    }
  };

  // Create Case against High Risk Vendor
  const handleCreateCaseAgainstVendor = (vendor) => {
    createCase?.({
      projectId: vendor.associatedProjects[0]?.id || 'VND-CLUSTER',
      projectName: `${vendor.name} — Vendor Risk Investigation`,
      state: vendor.state,
      district: vendor.primaryDistrict,
      riskScore: vendor.aiRiskScore,
      category: 'Vendor Risk',
      priority: vendor.aiRiskScore >= 80 ? 'CRITICAL' : 'HIGH',
      assignedOfficer: 'State Vigilance Cell',
      description: `Formal Vendor Investigation: ${vendor.name} (${vendor.id}). Cost Overrun: ${vendor.avgCostOverrun}%, Delay: ${vendor.avgDelayDays} days, Anomalies: ${vendor.paymentAnomalies}. AI Risk Reasons: ${vendor.aiRiskReasons.join('; ')}`,
      sourceAlert: `VENDOR-${vendor.id}`,
      sourceModule: 'Vendor Intelligence'
    });

    addAuditLog?.(
      'CASE_CREATED_AGAINST_VENDOR',
      `Opened formal inquiry case into contractor ${vendor.name} (${vendor.id})`,
      { vendorId: vendor.id }
    );

    setSelectedVendor(null);
    navigate('/case-management');
  };

  return (
    <div className="page-container vendor-intelligence-page">
      {/* Page Header */}
      <PageHeader
        title="Vendor & Implementing Agency Intelligence"
        subtitle="Forensic profiling of contractors, executing agencies, cost variation curves, bidding concentrations & anomaly detection."
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            {compareList.length >= 2 && (
              <button
                className="btn btn-primary"
                onClick={() => setShowCompareModal(true)}
              >
                <GitCompare size={16} /> Compare Selected ({compareList.length})
              </button>
            )}
            <button className="btn btn-secondary" onClick={() => navigate('/fraud-radar')}>
              <ShieldAlert size={16} /> Fraud Radar
            </button>
          </div>
        }
      />

      {/* Overview Metrics */}
      <div className="home-metrics-grid">
        <MetricCard
          icon={HardHat}
          label="Tracked Contractors & Agencies"
          value={overview.totalVendors}
          trend="up"
          trendValue="Empanelled"
          accent="purple"
          delay={0.1}
        />
        <MetricCard
          icon={AlertTriangle}
          label="High Risk Vendors"
          value={overview.highRiskVendors}
          trend="down"
          trendValue="Under Vigilance"
          accent="critical"
          delay={0.2}
        />
        <MetricCard
          icon={CheckCircle2}
          label="Top Performing Vendors"
          value={overview.topPerforming}
          trend="up"
          trendValue=">90% Compliance"
          accent="safe"
          delay={0.3}
        />
        <MetricCard
          icon={DollarSign}
          label="Total Billed Capital"
          value={`₹${overview.totalBilled} Cr`}
          trend="up"
          trendValue={`of ₹${overview.totalSanctioned} Cr`}
          accent="cyan"
          delay={0.4}
        />
        <MetricCard
          icon={Clock}
          label="Average Contractor Delay"
          value={`${overview.avgDelay} Days`}
          trend="up"
          trendValue="Across All Sectors"
          accent="warning"
          delay={0.5}
        />
        <MetricCard
          icon={AlertOctagon}
          label="Payment Anomalies Flagged"
          value={overview.totalAnomalies}
          trend="up"
          trendValue="Treasury Mismatches"
          accent="critical"
          delay={0.6}
        />
      </div>

      {/* Vendor Rankings Grid (High Risk vs Top Performing) */}
      <div className="grid-2-cols" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: 'var(--space-4)', margin: 'var(--space-4) 0' }}>
        {/* High Risk Vendors */}
        <div className="card vendor-ranking-card">
          <div className="card-header-flex">
            <div>
              <h3 className="card-title"><ShieldAlert size={18} color="var(--status-critical)" /> High Risk Contractors Under Vigilance</h3>
              <p className="card-subtitle">Contractors with high cost escalation, payment anomalies or delay patterns</p>
            </div>
          </div>

          <div className="ranking-list">
            {highRiskVendors.map((v) => (
              <div key={v.id} className="ranking-item high-risk-item" onClick={() => setSelectedVendor(v)}>
                <div className="rank-head">
                  <div>
                    <span className="vendor-type-tag">{v.type}</span>
                    <h4 className="vendor-name-link">{v.name}</h4>
                    <small className="vendor-location"><MapPin size={11} /> {v.primaryDistrict}, {v.state}</small>
                  </div>
                  <div className="rank-score-box crit">
                    <span className="score-num">{v.aiRiskScore}</span>
                    <small>AI Risk</small>
                  </div>
                </div>
                <div className="rank-meta-row">
                  <span>Cost Overrun: <strong className="text-critical">+{v.avgCostOverrun}%</strong></span>
                  <span>Delay: <strong className="text-critical">{v.avgDelayDays}d</strong></span>
                  <span>Anomalies: <strong className="text-critical">{v.paymentAnomalies}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performing Vendors */}
        <div className="card vendor-ranking-card">
          <div className="card-header-flex">
            <div>
              <h3 className="card-title"><ShieldCheck size={18} color="var(--status-safe)" /> Top Performing & Compliant Vendors</h3>
              <p className="card-subtitle">Exemplary contractors with zero cost overruns and on-time milestone handovers</p>
            </div>
          </div>

          <div className="ranking-list">
            {topPerformingVendors.map((v) => (
              <div key={v.id} className="ranking-item top-safe-item" onClick={() => setSelectedVendor(v)}>
                <div className="rank-head">
                  <div>
                    <span className="vendor-type-tag safe-tag">{v.type}</span>
                    <h4 className="vendor-name-link">{v.name}</h4>
                    <small className="vendor-location"><MapPin size={11} /> {v.primaryDistrict}, {v.state}</small>
                  </div>
                  <div className="rank-score-box safe">
                    <span className="score-num">{v.complianceScore}%</span>
                    <small>Compliance</small>
                  </div>
                </div>
                <div className="rank-meta-row">
                  <span>Completed Works: <strong className="text-safe">{v.completedProjects}</strong></span>
                  <span>Avg Delay: <strong className="text-safe">{v.avgDelayDays}d</strong></span>
                  <span>Cost Variance: <strong className="text-safe">+{v.avgCostOverrun}%</strong></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Controls & Filter Panel */}
      <div className="vendor-controls-panel">
        <div className="vendor-search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search vendors by name, ID, sector, district, or state..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="vendor-search-input"
          />
        </div>

        <div className="vendor-filter-row">
          <div className="category-tabs">
            {vendorCategories.map((cat) => (
              <button
                key={cat}
                className={`cat-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="risk-filter-pills">
            {['ALL', 'CRITICAL', 'MEDIUM', 'LOW'].map((lvl) => (
              <button
                key={lvl}
                className={`risk-pill-btn ${riskFilter === lvl ? 'active' : ''}`}
                onClick={() => setRiskFilter(lvl)}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Vendors Table / Grid */}
      <div className="card vendor-registry-card">
        <div className="card-header-flex">
          <div>
            <h3 className="card-title">Contractor & Agency Intelligence Registry</h3>
            <p className="card-subtitle">Showing {filteredVendors.length} analyzed implementing partners</p>
          </div>
        </div>

        <div className="table-responsive">
          <table className="states-live-table">
            <thead>
              <tr>
                <th>Vendor / Agency Name</th>
                <th>Category</th>
                <th>Projects (Done/Total)</th>
                <th>Sanctioned (Cr)</th>
                <th>Cost Overrun</th>
                <th>Avg Delay</th>
                <th>Compliance</th>
                <th>AI Risk Score</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredVendors.map((v) => {
                const isCompared = compareList.some((item) => item.id === v.id);

                return (
                  <tr key={v.id}>
                    <td>
                      <div className="vendor-cell-info">
                        <strong className="v-name-main">{v.name}</strong>
                        <small className="v-meta-sub">{v.id} • {v.primaryDistrict}, {v.state}</small>
                      </div>
                    </td>
                    <td><span className="vendor-badge-cat">{v.category}</span></td>
                    <td><strong>{v.completedProjects}</strong> / {v.totalProjects}</td>
                    <td>₹{v.totalSanctionedCr} Cr</td>
                    <td>
                      <span className={v.avgCostOverrun > 10 ? 'text-critical' : 'text-safe'}>
                        +{v.avgCostOverrun}%
                      </span>
                    </td>
                    <td>
                      <span className={v.avgDelayDays > 30 ? 'text-critical' : 'text-safe'}>
                        {v.avgDelayDays} Days
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${v.complianceScore >= 85 ? 'badge-safe' : 'badge-warning'}`}>
                        {v.complianceScore}%
                      </span>
                    </td>
                    <td>
                      <span className={`risk-score-pill ${v.aiRiskScore > 70 ? 'crit' : v.aiRiskScore > 40 ? 'warn' : 'safe'}`}>
                        {v.aiRiskScore}/100 {v.riskLevel}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <button
                          className="btn btn-ghost btn-xs"
                          onClick={() => setSelectedVendor(v)}
                        >
                          View
                        </button>
                        <button
                          className={`btn btn-xs ${isCompared ? 'btn-primary' : 'btn-ghost'}`}
                          onClick={() => toggleCompare(v)}
                          title="Add to Vendor Comparison"
                        >
                          {isCompared ? '✓ Compare' : '+ Compare'}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Vendor Profile & Forensic Dossier Modal */}
      <AnimatePresence>
        {selectedVendor && (
          <div className="modal-backdrop" onClick={() => setSelectedVendor(null)}>
            <motion.div
              className="modal-container vendor-dossier-modal"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
            >
              <div className="modal-header">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span className="asset-id-badge">{selectedVendor.id}</span>
                    <span className={`risk-score-pill ${selectedVendor.aiRiskScore > 70 ? 'crit' : 'safe'}`}>
                      {selectedVendor.riskLevel} RISK ({selectedVendor.aiRiskScore}/100)
                    </span>
                  </div>
                  <h3 className="modal-title">{selectedVendor.name}</h3>
                  <p className="modal-subtitle">{selectedVendor.type} • {selectedVendor.primaryDistrict}, {selectedVendor.state}</p>
                </div>
                <button className="btn-icon" onClick={() => setSelectedVendor(null)}>
                  <X size={18} />
                </button>
              </div>

              <div className="modal-body vendor-dossier-body">
                {/* 4 Core Intelligence Analysis Cards */}
                <div className="vendor-patterns-grid">
                  <div className="pattern-box">
                    <span className="pattern-lbl">Cost Escalation Pattern:</span>
                    <p className="pattern-val">{selectedVendor.costPattern}</p>
                  </div>
                  <div className="pattern-box">
                    <span className="pattern-lbl">Execution Delay Pattern:</span>
                    <p className="pattern-val">{selectedVendor.delayPattern}</p>
                  </div>
                  <div className="pattern-box">
                    <span className="pattern-lbl">Milestone Billing Pattern:</span>
                    <p className="pattern-val">{selectedVendor.paymentPattern}</p>
                  </div>
                  <div className="pattern-box">
                    <span className="pattern-lbl">Geographic Concentration:</span>
                    <p className="pattern-val">{selectedVendor.geographicReach.join(', ')}</p>
                  </div>
                </div>

                {/* AI Risk Reasons & Anomaly Detection */}
                <div className="ai-reasons-card">
                  <h4 className="ai-reasons-head"><BrainCircuit size={16} /> AI Forensic Risk Reasons & Findings</h4>
                  <ul className="reasons-list">
                    {selectedVendor.aiRiskReasons.map((reason, i) => (
                      <li key={i}>{reason}</li>
                    ))}
                  </ul>
                  {selectedVendor.repeatedAnomalies.length > 0 && (
                    <div className="repeated-anomalies-box">
                      <strong>Flagged Incidents on Record:</strong>
                      <ul>
                        {selectedVendor.repeatedAnomalies.map((anom, i) => (
                          <li key={i} className="text-critical">{anom}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Associated Projects Table */}
                <div className="vendor-projects-section">
                  <h4 className="v-section-head">Associated Scheme Packages ({selectedVendor.associatedProjects.length})</h4>
                  <div className="table-responsive">
                    <table className="states-live-table">
                      <thead>
                        <tr>
                          <th>Project ID & Name</th>
                          <th>Cost (Cr)</th>
                          <th>Status</th>
                          <th>Risk Score</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedVendor.associatedProjects.map((p) => (
                          <tr key={p.id}>
                            <td>
                              <strong>{p.name}</strong>
                              <small style={{ display: 'block', color: 'var(--text-tertiary)' }}>{p.id}</small>
                            </td>
                            <td>₹{p.costCr} Cr</td>
                            <td>
                              <span className={`badge ${p.status === 'Completed' ? 'badge-safe' : 'badge-warning'}`}>
                                {p.status}
                              </span>
                            </td>
                            <td>
                              <span className={`risk-score-pill ${p.risk > 70 ? 'crit' : 'safe'}`}>
                                {p.risk}/100
                              </span>
                            </td>
                            <td>
                              <button
                                className="btn btn-ghost btn-xs"
                                onClick={() => {
                                  const targetProj = masterProjectsData.find((mp) => mp.id === p.id) || masterProjectsData[0];
                                  setSelectedProjectForModal(targetProj);
                                }}
                              >
                                View Dossier
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Actions Bar */}
                <div className="dossier-actions-bar">
                  <div className="left-links">
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        setSelectedVendor(null);
                        navigate('/fraud-radar');
                      }}
                    >
                      <ShieldAlert size={14} /> Open in Fraud Radar
                    </button>
                  </div>
                  <div className="right-actions">
                    {selectedVendor.aiRiskScore >= 60 && (
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleCreateCaseAgainstVendor(selectedVendor)}
                      >
                        <AlertOctagon size={14} /> Initiate Case Management Inquiry
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Side-by-Side Vendor Comparison Modal */}
      <AnimatePresence>
        {showCompareModal && compareList.length >= 2 && (
          <div className="modal-backdrop" onClick={() => setShowCompareModal(false)}>
            <motion.div
              className="modal-container vendor-compare-modal"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
            >
              <div className="modal-header">
                <div>
                  <h3 className="modal-title">Vendor & Implementing Agency Comparative Matrix</h3>
                  <p className="modal-subtitle">Comparing {compareList.length} contractors side-by-side</p>
                </div>
                <button className="btn-icon" onClick={() => setShowCompareModal(false)}>
                  <X size={18} />
                </button>
              </div>

              <div className="modal-body">
                <div className="compare-grid-cols" style={{ display: 'grid', gridTemplateColumns: `repeat(${compareList.length}, 1fr)`, gap: 'var(--space-3)' }}>
                  {compareList.map((v) => (
                    <div key={v.id} className="compare-vendor-col">
                      <div className="comp-head">
                        <span className="v-badge">{v.id}</span>
                        <h4>{v.name}</h4>
                        <small>{v.type}</small>
                      </div>

                      <div className="comp-stats-list">
                        <div className="comp-stat-row">
                          <span>AI Risk Score:</span>
                          <strong className={v.aiRiskScore > 70 ? 'text-critical' : 'text-safe'}>{v.aiRiskScore}/100</strong>
                        </div>
                        <div className="comp-stat-row">
                          <span>Compliance Score:</span>
                          <strong>{v.complianceScore}%</strong>
                        </div>
                        <div className="comp-stat-row">
                          <span>Total Sanctioned:</span>
                          <strong>₹{v.totalSanctionedCr} Cr</strong>
                        </div>
                        <div className="comp-stat-row">
                          <span>Completed Works:</span>
                          <strong>{v.completedProjects} / {v.totalProjects}</strong>
                        </div>
                        <div className="comp-stat-row">
                          <span>Avg Cost Overrun:</span>
                          <strong className={v.avgCostOverrun > 10 ? 'text-critical' : 'text-safe'}>+{v.avgCostOverrun}%</strong>
                        </div>
                        <div className="comp-stat-row">
                          <span>Avg Delay Days:</span>
                          <strong className={v.avgDelayDays > 30 ? 'text-critical' : 'text-safe'}>{v.avgDelayDays} Days</strong>
                        </div>
                        <div className="comp-stat-row">
                          <span>Payment Anomalies:</span>
                          <strong className={v.paymentAnomalies > 0 ? 'text-critical' : 'text-safe'}>{v.paymentAnomalies}</strong>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Linked Project Detail Modal */}
      {selectedProjectForModal && (
        <ProjectDetailModal
          isOpen={!!selectedProjectForModal}
          onClose={() => setSelectedProjectForModal(null)}
          project={selectedProjectForModal}
        />
      )}
    </div>
  );
}
