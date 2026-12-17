import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Share2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Search,
  Filter,
  ShieldAlert,
  AlertTriangle,
  Layers,
  HardHat,
  Building2,
  DollarSign,
  MapPin,
  UserCheck,
  BrainCircuit,
  Eye,
  FileText,
  AlertOctagon,
  Sparkles,
  Info,
  X,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import PageHeader from '../../components/PageHeader/PageHeader';
import ProjectDetailModal from '../../components/ProjectDetailModal/ProjectDetailModal';
import {
  NODE_TYPES,
  networkGraphData
} from '../../data/networkGraphData';
import { masterProjectsData } from '../../data/masterProjectsData';
import { useApp } from '../../context/AppContext';
import './FraudNetworkGraph.css';

export default function FraudNetworkGraph() {
  const navigate = useNavigate();
  const { createCase, addAuditLog } = useApp();

  const [selectedNode, setSelectedNode] = useState(networkGraphData.nodes[0]); // default selected
  const [activeTypeFilter, setActiveTypeFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [highlightCluster, setHighlightCluster] = useState(null); // cluster id
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [selectedProjectForModal, setSelectedProjectForModal] = useState(null);

  // Nodes map
  const nodesMap = useMemo(() => {
    const map = new Map();
    networkGraphData.nodes.forEach((n) => map.set(n.id, n));
    return map;
  }, []);

  // Filtered Nodes
  const filteredNodes = useMemo(() => {
    return networkGraphData.nodes.filter((node) => {
      const matchesType = activeTypeFilter === 'ALL' || node.type === activeTypeFilter;
      const term = searchTerm.toLowerCase();
      const matchesSearch =
        !term ||
        node.label.toLowerCase().includes(term) ||
        node.id.toLowerCase().includes(term) ||
        node.category.toLowerCase().includes(term);

      return matchesType && matchesSearch;
    });
  }, [activeTypeFilter, searchTerm]);

  // Filtered Links
  const visibleLinks = useMemo(() => {
    const nodeIds = new Set(filteredNodes.map((n) => n.id));
    return networkGraphData.links.filter(
      (link) => nodeIds.has(link.source) && nodeIds.has(link.target)
    );
  }, [filteredNodes]);

  // Node Click
  const handleNodeClick = (node, e) => {
    e?.stopPropagation();
    setSelectedNode(node);
  };

  // Pan / Drag Handlers
  const handleMouseDown = (e) => {
    if (e.target.tagName === 'svg' || e.target.id === 'graph-canvas-bg') {
      setIsDragging(true);
      setDragStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      setPanOffset({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const resetView = () => {
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
    setHighlightCluster(null);
  };

  // Connected neighbors for inspector
  const connectedNeighbors = useMemo(() => {
    if (!selectedNode) return [];
    const neighbors = [];
    networkGraphData.links.forEach((link) => {
      if (link.source === selectedNode.id) {
        const targetNode = nodesMap.get(link.target);
        if (targetNode) neighbors.push({ node: targetNode, link, direction: 'outgoing' });
      } else if (link.target === selectedNode.id) {
        const sourceNode = nodesMap.get(link.source);
        if (sourceNode) neighbors.push({ node: sourceNode, link, direction: 'incoming' });
      }
    });
    return neighbors;
  }, [selectedNode, nodesMap]);

  // Case creation from graph node
  const handleCreateCaseFromNode = (node) => {
    createCase?.({
      projectId: node.type === 'PROJECT' ? node.id : 'PRJ-MP-004',
      projectName: `${node.label} — Network Risk Investigation`,
      state: 'Madhya Pradesh',
      district: 'Bhopal',
      riskScore: node.riskScore || 85,
      category: node.type === 'VENDOR' ? 'Vendor Risk' : 'Payment Fraud',
      priority: node.riskScore >= 80 ? 'CRITICAL' : 'HIGH',
      assignedOfficer: 'State Vigilance Cell',
      description: `Formal Inquiry initiated from Fraud Network Graph for entity ${node.label} (${node.id}). Connected anomaly links and cross-project relationships detected.`,
      sourceAlert: `NETGRAPH-${node.id}`,
      sourceModule: 'Fraud Network Graph'
    });

    addAuditLog?.(
      'CASE_CREATED_FROM_GRAPH',
      `Opened case inquiry from network graph for node ${node.id} (${node.label})`,
      { nodeId: node.id }
    );

    navigate('/case-management');
  };

  return (
    <div className="page-container fraud-network-page">
      {/* Header */}
      <PageHeader
        title="Fraud Entity Network Graph"
        subtitle="Multi-entity relational intelligence detecting collusive bidding, duplicate voucher chains, officer overlaps & cross-district syndicates."
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button className="btn btn-secondary" onClick={() => navigate('/fraud-radar')}>
              <ShieldAlert size={16} /> Fraud Radar
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/vendor-intelligence')}>
              <HardHat size={16} /> Vendor Intelligence
            </button>
          </div>
        }
      />

      {/* AI Network Analysis Overview Banner */}
      <div className="card network-ai-banner">
        <div className="banner-title-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BrainCircuit size={18} className="text-cyan" />
            <h4 className="banner-main-title">AI Relational Network Surveillance Scores</h4>
          </div>
          <span className="cluster-alert-pill">
            <AlertOctagon size={13} /> {networkGraphData.aiScores.activeSuspiciousClusters} Suspicious Clusters Detected
          </span>
        </div>

        <div className="network-scores-grid">
          <div className="net-score-card">
            <span className="net-score-lbl">Network Risk Score</span>
            <span className="net-score-val text-critical">{networkGraphData.aiScores.networkRiskScore}/100</span>
            <small>Weighted entity topology</small>
          </div>
          <div className="net-score-card">
            <span className="net-score-lbl">Suspicious Link Score</span>
            <span className="net-score-val text-critical">{networkGraphData.aiScores.suspiciousConnectionScore}%</span>
            <small>Duplicate payment links</small>
          </div>
          <div className="net-score-card">
            <span className="net-score-lbl">Repeated Vendor Index</span>
            <span className="net-score-val text-warning">{networkGraphData.aiScores.repeatedVendorScore}%</span>
            <small>Single-bidder win frequency</small>
          </div>
          <div className="net-score-card">
            <span className="net-score-lbl">Payment Pattern Score</span>
            <span className="net-score-val text-critical">{networkGraphData.aiScores.paymentPatternScore}%</span>
            <small>Advance vs MB mismatch</small>
          </div>
        </div>

        {/* Suspicious Cluster Detection Banner */}
        <div className="clusters-selector-row">
          <span className="clusters-lbl">Highlight Detected High-Risk Clusters:</span>
          {networkGraphData.suspiciousClusters.map((cluster) => (
            <button
              key={cluster.id}
              className={`cluster-chip-btn ${highlightCluster === cluster.id ? 'active' : ''}`}
              onClick={() => setHighlightCluster(highlightCluster === cluster.id ? null : cluster.id)}
            >
              <AlertTriangle size={13} /> {cluster.name} ({cluster.riskScore}/100)
            </button>
          ))}
        </div>
      </div>

      {/* Main Network Interactive View & Inspector Sidebar */}
      <div className="network-main-layout">
        {/* Canvas & Controls Container */}
        <div
          className="network-canvas-container"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          {/* Top Control Bar */}
          <div className="canvas-controls-bar">
            {/* Search Box */}
            <div className="canvas-search-box">
              <Search size={14} className="search-icon" />
              <input
                type="text"
                placeholder="Search entities, contractors, vouchers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="canvas-search-input"
              />
              {searchTerm && (
                <button className="clear-btn" onClick={() => setSearchTerm('')}>
                  <X size={12} />
                </button>
              )}
            </div>

            {/* Type Filters */}
            <div className="node-type-filters">
              {['ALL', 'PROJECT', 'VENDOR', 'PAYMENT', 'AGENCY', 'OFFICER'].map((type) => (
                <button
                  key={type}
                  className={`type-filter-btn ${activeTypeFilter === type ? 'active' : ''}`}
                  onClick={() => setActiveTypeFilter(type)}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Zoom / Reset Controls */}
            <div className="zoom-actions-group">
              <button className="zoom-btn" onClick={() => setZoomLevel((z) => Math.min(2.0, z + 0.15))} title="Zoom In">
                <ZoomIn size={15} />
              </button>
              <button className="zoom-btn" onClick={() => setZoomLevel((z) => Math.max(0.5, z - 0.15))} title="Zoom Out">
                <ZoomOut size={15} />
              </button>
              <button className="zoom-btn" onClick={resetView} title="Reset Viewport">
                <RotateCcw size={15} />
              </button>
            </div>
          </div>

          {/* Interactive SVG Network Graph */}
          <svg
            className="network-svg-canvas"
            width="100%"
            height="560"
            id="graph-canvas-bg"
          >
            <defs>
              {/* Arrowhead marker for links */}
              <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="20" refY="4" orient="auto">
                <polygon points="0 0, 8 4, 0 8" fill="rgba(255,255,255,0.4)" />
              </marker>
              <marker id="arrowhead-crit" markerWidth="8" markerHeight="8" refX="22" refY="4" orient="auto">
                <polygon points="0 0, 8 4, 0 8" fill="var(--status-critical)" />
              </marker>
            </defs>

            <g
              transform={`translate(${panOffset.x}, ${panOffset.y}) scale(${zoomLevel})`}
              className="graph-viewport-group"
            >
              {/* Connection Links */}
              {visibleLinks.map((link, idx) => {
                const source = nodesMap.get(link.source);
                const target = nodesMap.get(link.target);
                if (!source || !target) return null;

                const isLinkSuspicious = link.isSuspicious;
                const isSelected = selectedNode && (source.id === selectedNode.id || target.id === selectedNode.id);

                return (
                  <g key={`link-${idx}`} className={`link-group ${isLinkSuspicious ? 'suspicious-link' : ''} ${isSelected ? 'highlighted-link' : ''}`}>
                    <line
                      x1={source.x}
                      y1={source.y}
                      x2={target.x}
                      y2={target.y}
                      stroke={isLinkSuspicious ? 'var(--status-critical)' : 'rgba(255,255,255,0.2)'}
                      strokeWidth={isSelected ? 3 : isLinkSuspicious ? 2 : 1.5}
                      strokeDasharray={isLinkSuspicious ? '6 4' : 'none'}
                      markerEnd={isLinkSuspicious ? 'url(#arrowhead-crit)' : 'url(#arrowhead)'}
                    />
                    {/* Link Label */}
                    <text
                      x={(source.x + target.x) / 2}
                      y={(source.y + target.y) / 2 - 6}
                      fill={isLinkSuspicious ? '#fca5a5' : 'rgba(255,255,255,0.5)'}
                      fontSize="9"
                      fontFamily="sans-serif"
                      textAnchor="middle"
                      className="link-text-label"
                    >
                      {link.label}
                    </text>
                  </g>
                );
              })}

              {/* Entity Nodes */}
              {filteredNodes.map((node) => {
                const isSelected = selectedNode?.id === node.id;
                const nodeConfig = NODE_TYPES[node.type] || NODE_TYPES.PROJECT;
                const isHighRisk = node.riskScore >= 75;

                return (
                  <g
                    key={node.id}
                    className={`node-group ${isSelected ? 'selected' : ''} ${isHighRisk ? 'high-risk-node' : ''}`}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={(e) => handleNodeClick(node, e)}
                    style={{ cursor: 'pointer' }}
                  >
                    {/* Outer Glow Ring for High Risk / Selected */}
                    {(isHighRisk || isSelected) && (
                      <circle
                        r={isSelected ? 32 : 26}
                        fill={isHighRisk ? 'rgba(239, 68, 68, 0.2)' : 'rgba(99, 102, 241, 0.25)'}
                        className="pulse-ring"
                      />
                    )}

                    {/* Main Node Circle */}
                    <circle
                      r={20}
                      fill={nodeConfig.color}
                      stroke={isSelected ? '#fff' : isHighRisk ? '#ef4444' : 'rgba(255,255,255,0.4)'}
                      strokeWidth={isSelected ? 3 : 1.5}
                      className="main-node-circle"
                    />

                    {/* Type / ID text inside circle */}
                    <text
                      y={4}
                      fill="#fff"
                      fontSize="9"
                      fontWeight="bold"
                      textAnchor="middle"
                      className="node-icon-text"
                    >
                      {node.type.slice(0, 3)}
                    </text>

                    {/* Node Name Label */}
                    <text
                      y={34}
                      fill="#fff"
                      fontSize="11"
                      fontWeight="600"
                      textAnchor="middle"
                      className="node-main-label"
                    >
                      {node.label.length > 20 ? `${node.label.slice(0, 18)}...` : node.label}
                    </text>

                    {/* Risk Badge */}
                    <rect
                      x={-18}
                      y={-30}
                      width={36}
                      height={14}
                      rx={3}
                      fill={isHighRisk ? '#ef4444' : node.riskScore > 40 ? '#f59e0b' : '#10b981'}
                    />
                    <text
                      y={-20}
                      fill="#fff"
                      fontSize="8"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {node.riskScore}/100
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>

          {/* Graph Legend */}
          <div className="graph-legend-strip">
            <span className="legend-head">Legend:</span>
            {Object.entries(NODE_TYPES).map(([type, config]) => (
              <span key={type} className="legend-item">
                <span className="legend-dot" style={{ background: config.color }} />
                {config.label}
              </span>
            ))}
            <span className="legend-item text-critical">
              <span className="legend-dash" /> Suspicious Link
            </span>
          </div>
        </div>

        {/* Node Inspector Side Panel */}
        {selectedNode && (
          <div className="node-inspector-panel">
            <div className="inspector-head">
              <div>
                <span
                  className="inspector-type-tag"
                  style={{
                    background: `${NODE_TYPES[selectedNode.type]?.color}25`,
                    color: NODE_TYPES[selectedNode.type]?.color,
                    border: `1px solid ${NODE_TYPES[selectedNode.type]?.color}50`
                  }}
                >
                  {selectedNode.type}
                </span>
                <h3 className="inspector-title">{selectedNode.label}</h3>
                <span className="inspector-id">{selectedNode.id} • {selectedNode.category}</span>
              </div>
              <div className={`inspector-risk-pill ${selectedNode.riskScore >= 75 ? 'crit' : 'safe'}`}>
                <strong>{selectedNode.riskScore}/100</strong>
                <small>Risk</small>
              </div>
            </div>

            {/* Entity Details list */}
            <div className="inspector-details-box">
              <h5 className="box-title">Entity Telemetry:</h5>
              <div className="details-rows-list">
                {Object.entries(selectedNode.details || {}).map(([key, val]) => (
                  <div key={key} className="detail-row">
                    <span className="detail-key">{key.replace(/([A-Z])/g, ' $1').toUpperCase()}:</span>
                    <strong className="detail-val">{String(val)}</strong>
                  </div>
                ))}
              </div>
            </div>

            {/* Connected Relational Neighbors */}
            <div className="inspector-neighbors-box">
              <h5 className="box-title">Connected Network Nodes ({connectedNeighbors.length}):</h5>
              <div className="neighbors-list">
                {connectedNeighbors.map((item, idx) => (
                  <div
                    key={idx}
                    className={`neighbor-card ${item.link.isSuspicious ? 'suspicious-edge' : ''}`}
                    onClick={() => setSelectedNode(item.node)}
                  >
                    <div className="neigh-head">
                      <span className="neigh-type">{item.node.type}</span>
                      <span className="neigh-relation">{item.link.label}</span>
                    </div>
                    <h6 className="neigh-name">{item.node.label}</h6>
                    <small className="neigh-risk">Risk Score: {item.node.riskScore}/100</small>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="inspector-actions">
              {selectedNode.type === 'PROJECT' && (
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    const proj = masterProjectsData.find((p) => p.id === selectedNode.id) || masterProjectsData[0];
                    setSelectedProjectForModal(proj);
                  }}
                >
                  <Eye size={14} /> Open Project Dossier
                </button>
              )}

              {selectedNode.type === 'VENDOR' && (
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => navigate('/vendor-intelligence')}
                >
                  <HardHat size={14} /> Open Vendor Profile
                </button>
              )}

              {selectedNode.riskScore >= 70 && (
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleCreateCaseFromNode(selectedNode)}
                >
                  <AlertOctagon size={14} /> Initiate Investigation Case
                </button>
              )}
            </div>
          </div>
        )}
      </div>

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
