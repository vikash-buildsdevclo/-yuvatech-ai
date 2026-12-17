import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Clock,
  MapPin,
  Camera,
  Calendar,
  Layers,
  Search,
  Filter,
  FileText,
  Eye,
  ArrowRight,
  ExternalLink,
  PlusCircle,
  BrainCircuit,
  SlidersHorizontal,
  X,
  Compass,
  Check,
  Building,
  Image as ImageIcon,
  Sparkles
} from 'lucide-react';
import PageHeader from '../../components/PageHeader/PageHeader';
import MetricCard from '../../components/MetricCard/MetricCard';
import ProjectDetailModal from '../../components/ProjectDetailModal/ProjectDetailModal';
import {
  sampleAssetsData,
  assetVerificationStatuses,
  calculateAssetStats
} from '../../data/assetsData';
import { masterProjectsData } from '../../data/masterProjectsData';
import { useApp } from '../../context/AppContext';
import './AssetVerification.css';

export default function AssetVerification() {
  const navigate = useNavigate();
  const { createCase, addAuditLog, addNotification } = useApp();

  const [assets, setAssets] = useState(sampleAssetsData);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [activeStatusFilter, setActiveStatusFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProjectForModal, setSelectedProjectForModal] = useState(null);
  const [activeImageTab, setActiveImageTab] = useState('after'); // 'before' | 'after' | 'compare'

  // Stats calculation
  const stats = useMemo(() => calculateAssetStats(assets), [assets]);

  // Filtered Assets
  const filteredAssets = useMemo(() => {
    return assets.filter((asset) => {
      const term = searchTerm.toLowerCase();
      const matchesSearch =
        !term ||
        asset.assetName.toLowerCase().includes(term) ||
        asset.id.toLowerCase().includes(term) ||
        asset.district.toLowerCase().includes(term) ||
        asset.state.toLowerCase().includes(term) ||
        asset.projectName.toLowerCase().includes(term);

      const matchesStatus =
        activeStatusFilter === 'ALL' || asset.verificationStatus === activeStatusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [assets, searchTerm, activeStatusFilter]);

  // Handle Verify Asset
  const handleVerifyAsset = (assetId) => {
    setAssets(
      assets.map((a) =>
        a.id === assetId
          ? {
              ...a,
              verificationStatus: 'VERIFIED',
              verificationScore: 98.0,
              checks: {
                ...a.checks,
                documentVerification: { passed: true, score: 98, details: 'Manually verified by Inspecting Authority' }
              }
            }
          : a
      )
    );

    addAuditLog?.(
      'ASSET_VERIFIED',
      `Asset ${assetId} passed statutory physical and GPS verification checks`,
      { assetId }
    );

    if (selectedAsset?.id === assetId) {
      setSelectedAsset((prev) => ({
        ...prev,
        verificationStatus: 'VERIFIED',
        verificationScore: 98.0
      }));
    }

    alert(`Asset ${assetId} successfully verified! Status updated on government ledger.`);
  };

  // Handle Create Case from Suspicious Asset
  const handleCreateCaseFromAsset = (asset) => {
    createCase?.({
      projectId: asset.projectId,
      projectName: asset.projectName,
      state: asset.state,
      district: asset.district,
      riskScore: Math.round(100 - asset.verificationScore),
      category: 'Asset Verification',
      priority: asset.verificationStatus === 'FAILED' ? 'CRITICAL' : 'HIGH',
      assignedOfficer: asset.assignedInspector || 'District Vigilance Inspector',
      description: `Asset Verification Flagged: ${asset.assetName} (${asset.id}). ${asset.aiFindings}`,
      sourceAlert: `ASSET-${asset.id}`,
      sourceModule: 'Asset Verification'
    });

    addAuditLog?.(
      'CASE_CREATED_FROM_ASSET',
      `Initiated formal investigation dossier for suspicious asset ${asset.id}`,
      { assetId: asset.id }
    );

    setSelectedAsset(null);
    navigate('/case-management');
  };

  // Handle Create Alert
  const handleCreateAlertFromAsset = (asset) => {
    addNotification?.({
      title: `Asset Anomaly Detected: ${asset.id}`,
      message: `${asset.assetName} in ${asset.district} failed GPS / Image check. Score: ${asset.verificationScore}/100.`,
      type: 'warning',
      category: 'Asset Verification',
      link: '/asset-verification'
    });

    addAuditLog?.(
      'ALERT_GENERATED',
      `Generated early warning alert for asset ${asset.id} (${asset.assetName})`,
      { assetId: asset.id }
    );

    alert(`Warning Alert generated for ${asset.id}! Broadcasted to District Collectorate & Vigilance.`);
  };

  return (
    <div className="page-container asset-verification-page">
      {/* Page Header */}
      <PageHeader
        title="Asset Verification System"
        subtitle="GPS-authenticated geo-tagged photo audits, computer vision verification & physical completion certification."
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button className="btn btn-secondary" onClick={() => navigate('/geo-map')}>
              <MapPin size={16} /> GIS Geo Map
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/compliance-center')}>
              <ShieldCheck size={16} /> Compliance Center
            </button>
          </div>
        }
      />

      {/* Asset Workflow Banner */}
      <div className="asset-workflow-card">
        <div className="workflow-title-row">
          <Sparkles size={16} className="workflow-sparkle" />
          <h4 className="workflow-title">MPLADS Statutory Asset Verification Workflow</h4>
        </div>
        <div className="workflow-stages-track">
          {[
            'PROJECT COMPLETED',
            'GEO-TAGGED PHOTO',
            'GPS VERIFICATION',
            'TIMESTAMP CHECK',
            'BEFORE / AFTER COMPARISON',
            'DOCUMENT VERIFICATION',
            'AI VERIFICATION',
            'VERIFIED / SUSPICIOUS'
          ].map((step, idx, arr) => (
            <div key={idx} className="workflow-step-node">
              <span className="step-number">{idx + 1}</span>
              <span className="step-text">{step}</span>
              {idx < arr.length - 1 && <span className="step-arrow">→</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Asset Dashboard KPI Metrics */}
      <div className="home-metrics-grid">
        <MetricCard
          icon={Layers}
          label="Total Tracked Assets"
          value={stats.total}
          trend="up"
          trendValue="Physical Works"
          accent="purple"
          delay={0.1}
        />
        <MetricCard
          icon={CheckCircle2}
          label="Verified Assets"
          value={stats.verified}
          trend="up"
          trendValue={`${Math.round((stats.verified / stats.total) * 100)}% Verified`}
          accent="safe"
          delay={0.2}
        />
        <MetricCard
          icon={Clock}
          label="Pending Verification"
          value={stats.pending}
          trend="up"
          trendValue="In Queue"
          accent="warning"
          delay={0.3}
        />
        <MetricCard
          icon={AlertTriangle}
          label="Suspicious Assets"
          value={stats.suspicious}
          trend="down"
          trendValue="Audit Flagged"
          accent="critical"
          delay={0.4}
        />
        <MetricCard
          icon={AlertOctagon}
          label="Failed Verification"
          value={stats.failed}
          trend="down"
          trendValue="Disallowed"
          accent="critical"
          delay={0.5}
        />
      </div>

      {/* Controls: Search & Status Filter Tabs */}
      <div className="asset-controls-panel">
        <div className="asset-search-box">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search assets by name, ID, project, district, or state..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="asset-search-input"
          />
          {searchTerm && (
            <button className="clear-search-btn" onClick={() => setSearchTerm('')}>
              <X size={14} />
            </button>
          )}
        </div>

        <div className="status-filter-tabs">
          {[
            { id: 'ALL', label: 'All Assets', count: stats.total },
            { id: 'VERIFIED', label: 'Verified', count: stats.verified },
            { id: 'PENDING', label: 'Pending', count: stats.pending },
            { id: 'SUSPICIOUS', label: 'Suspicious', count: stats.suspicious },
            { id: 'FAILED', label: 'Failed', count: stats.failed }
          ].map((tab) => (
            <button
              key={tab.id}
              className={`status-tab-btn ${activeStatusFilter === tab.id ? 'active' : ''}`}
              onClick={() => setActiveStatusFilter(tab.id)}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* Assets Grid */}
      <div className="assets-grid-layout">
        {filteredAssets.map((asset) => {
          const statusConfig = assetVerificationStatuses[asset.verificationStatus] || assetVerificationStatuses.PENDING;

          return (
            <motion.div
              key={asset.id}
              className="asset-card"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
            >
              {/* Asset Header */}
              <div className="asset-card-head">
                <div>
                  <span className="asset-id-badge">{asset.id}</span>
                  <h3 className="asset-title">{asset.assetName}</h3>
                  <span className="asset-proj-sub">{asset.projectName}</span>
                </div>
                <span
                  className="asset-status-pill"
                  style={{ background: statusConfig.bg, color: statusConfig.color, border: `1px solid ${statusConfig.color}40` }}
                >
                  {statusConfig.label}
                </span>
              </div>

              {/* Photo Preview & GPS Overlay */}
              <div className="asset-photo-preview-wrap">
                <img
                  src={asset.afterImage || asset.beforeImage}
                  alt={asset.assetName}
                  className="asset-main-photo"
                />
                <div className="gps-overlay-badge">
                  <MapPin size={12} /> {asset.gpsCoordinates.lat.toFixed(4)}°N, {asset.gpsCoordinates.lng.toFixed(4)}°E (±{asset.gpsCoordinates.accuracyMeters}m)
                </div>
                <div className="score-overlay-badge">
                  <BrainCircuit size={12} /> AI Score: {asset.verificationScore}%
                </div>
              </div>

              {/* Asset Meta Info */}
              <div className="asset-meta-rows">
                <div className="meta-row">
                  <span className="meta-lbl">Location:</span>
                  <span className="meta-val">{asset.projectLocation}</span>
                </div>
                <div className="meta-row">
                  <span className="meta-lbl">Sanction Amount:</span>
                  <span className="meta-val highlight-val">₹{asset.sanctionAmountCr} Cr</span>
                </div>
                <div className="meta-row">
                  <span className="meta-lbl">Uploaded Date:</span>
                  <span className="meta-val">{asset.uploadDate}</span>
                </div>
                <div className="meta-row">
                  <span className="meta-lbl">Inspector:</span>
                  <span className="meta-val">{asset.assignedInspector}</span>
                </div>
              </div>

              {/* Verification Checklist Summary */}
              <div className="checks-summary-pills">
                <span className={`check-mini-pill ${asset.checks.gpsVerification.passed ? 'passed' : 'failed'}`}>
                  GPS: {asset.checks.gpsVerification.passed ? 'PASS' : 'FAIL'}
                </span>
                <span className={`check-mini-pill ${asset.checks.timestampVerification.passed ? 'passed' : 'failed'}`}>
                  Timestamp: {asset.checks.timestampVerification.passed ? 'PASS' : 'FAIL'}
                </span>
                <span className={`check-mini-pill ${asset.checks.documentVerification.passed ? 'passed' : 'failed'}`}>
                  Docs: {asset.checks.documentVerification.passed ? 'PASS' : 'PENDING'}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="asset-card-actions">
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => setSelectedAsset(asset)}
                >
                  <Eye size={14} /> Full Verification Dossier
                </button>
                {asset.verificationStatus !== 'VERIFIED' && (
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => handleVerifyAsset(asset.id)}
                    title="Mark Asset as Verified"
                  >
                    <CheckCircle2 size={14} color="var(--status-safe)" /> Verify
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Asset Verification Full Dossier Modal */}
      <AnimatePresence>
        {selectedAsset && (
          <div className="modal-backdrop" onClick={() => setSelectedAsset(null)}>
            <motion.div
              className="modal-container asset-dossier-modal"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
            >
              {/* Modal Header */}
              <div className="modal-header">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span className="asset-id-badge">{selectedAsset.id}</span>
                    <span
                      className="asset-status-pill"
                      style={{
                        background: assetVerificationStatuses[selectedAsset.verificationStatus]?.bg,
                        color: assetVerificationStatuses[selectedAsset.verificationStatus]?.color
                      }}
                    >
                      {assetVerificationStatuses[selectedAsset.verificationStatus]?.label}
                    </span>
                  </div>
                  <h3 className="modal-title">{selectedAsset.assetName}</h3>
                  <p className="modal-subtitle">
                    Project: <strong>{selectedAsset.projectName}</strong> ({selectedAsset.projectId}) • {selectedAsset.district}, {selectedAsset.state}
                  </p>
                </div>
                <button className="btn-icon" onClick={() => setSelectedAsset(null)}>
                  <X size={18} />
                </button>
              </div>

              <div className="modal-body asset-dossier-body">
                {/* Visual Before / After Comparison */}
                <div className="dossier-images-section">
                  <div className="image-tabs-row">
                    <span className="images-section-title"><Camera size={16} /> Physical Evidence & Before/After Comparison</span>
                    <div className="image-switch-tabs">
                      <button
                        className={`img-tab ${activeImageTab === 'after' ? 'active' : ''}`}
                        onClick={() => setActiveImageTab('after')}
                      >
                        After Completion
                      </button>
                      <button
                        className={`img-tab ${activeImageTab === 'before' ? 'active' : ''}`}
                        onClick={() => setActiveImageTab('before')}
                      >
                        Before Work Started
                      </button>
                      <button
                        className={`img-tab ${activeImageTab === 'compare' ? 'active' : ''}`}
                        onClick={() => setActiveImageTab('compare')}
                      >
                        Side-by-Side
                      </button>
                    </div>
                  </div>

                  <div className="images-display-viewport">
                    {activeImageTab === 'compare' ? (
                      <div className="side-by-side-grid">
                        <div className="side-img-box">
                          <span className="img-label">PRE-CONSTRUCTION SITE</span>
                          <img src={selectedAsset.beforeImage} alt="Before work" className="comparison-img" />
                          <small className="img-sub">Baseline site survey</small>
                        </div>
                        <div className="side-img-box">
                          <span className="img-label after-label">COMPLETED ASSET</span>
                          <img src={selectedAsset.afterImage} alt="After work" className="comparison-img" />
                          <small className="img-sub">GPS Geotagged • {selectedAsset.uploadDate}</small>
                        </div>
                      </div>
                    ) : (
                      <div className="single-img-view">
                        <img
                          src={activeImageTab === 'before' ? selectedAsset.beforeImage : selectedAsset.afterImage}
                          alt={selectedAsset.assetName}
                          className="single-view-img"
                        />
                        <div className="single-img-caption">
                          <span>{activeImageTab === 'before' ? 'Pre-Construction Initial Ground Survey' : 'Completed Asset with Embedded GPS & EXIF Metadata'}</span>
                          <span>Timestamp: {selectedAsset.uploadDate}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* 6-Point Verification Checklist */}
                <div className="verification-checks-grid">
                  <h4 className="checks-heading"><ShieldCheck size={16} /> 6-Point Statutory Verification Matrix</h4>
                  
                  <div className="check-item-card">
                    <div className="check-head">
                      <span>1. GPS Coordinate Geofence Match</span>
                      <span className={`check-badge ${selectedAsset.checks.gpsVerification.passed ? 'pass' : 'fail'}`}>
                        {selectedAsset.checks.gpsVerification.passed ? 'PASSED (99%)' : 'FAILED (35%)'}
                      </span>
                    </div>
                    <p className="check-detail">{selectedAsset.checks.gpsVerification.details}</p>
                    <small className="coord-code">
                      GPS: {selectedAsset.gpsCoordinates.lat}°N, {selectedAsset.gpsCoordinates.lng}°E (Target: {selectedAsset.gpsCoordinates.sanctionedLat}°N, {selectedAsset.gpsCoordinates.sanctionedLng}°E)
                    </small>
                  </div>

                  <div className="check-item-card">
                    <div className="check-head">
                      <span>2. EXIF Timestamp & Day/Night Verification</span>
                      <span className={`check-badge ${selectedAsset.checks.timestampVerification.passed ? 'pass' : 'fail'}`}>
                        {selectedAsset.checks.timestampVerification.passed ? 'PASSED' : 'SUSPICIOUS'}
                      </span>
                    </div>
                    <p className="check-detail">{selectedAsset.checks.timestampVerification.details}</p>
                  </div>

                  <div className="check-item-card">
                    <div className="check-head">
                      <span>3. Measurement Book (MB) & Document Sign-off</span>
                      <span className={`check-badge ${selectedAsset.checks.documentVerification.passed ? 'pass' : 'pending'}`}>
                        {selectedAsset.checks.documentVerification.passed ? 'PASSED' : 'PENDING'}
                      </span>
                    </div>
                    <p className="check-detail">{selectedAsset.checks.documentVerification.details}</p>
                  </div>

                  <div className="check-item-card">
                    <div className="check-head">
                      <span>4. Multi-Angle Photo Availability</span>
                      <span className={`check-badge ${selectedAsset.checks.photoAvailability.passed ? 'pass' : 'fail'}`}>
                        {selectedAsset.checks.photoAvailability.passed ? 'PASSED' : 'INCOMPLETE'}
                      </span>
                    </div>
                    <p className="check-detail">{selectedAsset.checks.photoAvailability.details}</p>
                  </div>

                  <div className="check-item-card">
                    <div className="check-head">
                      <span>5. 100% Physical Milestone Handover</span>
                      <span className={`check-badge ${selectedAsset.checks.projectCompletionCheck.passed ? 'pass' : 'fail'}`}>
                        {selectedAsset.checks.projectCompletionCheck.passed ? 'CERTIFIED' : 'FAILED'}
                      </span>
                    </div>
                    <p className="check-detail">{selectedAsset.checks.projectCompletionCheck.details}</p>
                  </div>

                  <div className="check-item-card ai-check-card">
                    <div className="check-head">
                      <span>6. AI Computer Vision Verification Score</span>
                      <span className="check-badge ai-score-badge">
                        {selectedAsset.verificationScore}% CONFIDENCE
                      </span>
                    </div>
                    <p className="check-detail ai-text">{selectedAsset.aiFindings}</p>
                  </div>
                </div>

                {/* Cross-Module Quick Links & Actions */}
                <div className="dossier-actions-bar">
                  <div className="left-links">
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        const targetProj = masterProjectsData.find((p) => p.id === selectedAsset.projectId) || masterProjectsData[0];
                        setSelectedProjectForModal(targetProj);
                      }}
                    >
                      <Building size={14} /> Open Project Dossier
                    </button>
                    <button
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        setSelectedAsset(null);
                        navigate('/geo-map');
                      }}
                    >
                      <MapPin size={14} /> View in Geo Map
                    </button>
                  </div>

                  <div className="right-actions">
                    {selectedAsset.verificationStatus === 'SUSPICIOUS' || selectedAsset.verificationStatus === 'FAILED' ? (
                      <>
                        <button
                          className="btn btn-warning btn-sm"
                          onClick={() => handleCreateAlertFromAsset(selectedAsset)}
                        >
                          <AlertTriangle size={14} /> Create Alert
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleCreateCaseFromAsset(selectedAsset)}
                        >
                          <AlertOctagon size={14} /> Initiate Investigation Case
                        </button>
                      </>
                    ) : (
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => handleVerifyAsset(selectedAsset.id)}
                      >
                        <CheckCircle2 size={14} /> Certify & Verify Asset
                      </button>
                    )}
                  </div>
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
