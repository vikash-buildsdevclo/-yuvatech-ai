import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  Search,
  Filter,
  Layers,
  Image as ImageIcon,
  Map,
  List,
  Eye,
  Calendar,
  X,
  Sparkles,
  Vote,
  Compass,
  ArrowRight,
  ExternalLink,
  Shield
} from 'lucide-react';
import { masterProjectsData } from '../../data/masterProjectsData';
import { uniqueStates, all28StatesData } from '../../data/demoData';
import './PublicTransparency.css';

export default function PublicTransparency() {
  const navigate = useNavigate();

  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [filterState, setFilterState] = useState('');
  const [filterDistrict, setFilterDistrict] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'map'
  const [selectedPublicProject, setSelectedPublicProject] = useState(null);

  const categories = [
    'Education',
    'Healthcare',
    'Road Infrastructure',
    'Drinking Water',
    'Sanitation',
    'Community Assets',
    'Sports Infrastructure',
    'Digital Infrastructure'
  ];

  // Sanitized Public Projects (Strip all internal risk scores, officer names, fraud flags, sensitive bank refs)
  const publicProjects = useMemo(() => {
    return masterProjectsData.map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description,
      state: p.state,
      district: p.district,
      mpName: p.mpName || 'Parliamentary Representative',
      house: p.house || 'Lok Sabha',
      category: p.category,
      sanctionAmountLakhs: p.sanctionAmount || 250,
      sanctionAmountCr: (p.sanctionAmount ? p.sanctionAmount / 100 : p.costCr || 2.5).toFixed(2),
      expenditureLakhs: p.expenditure || 180,
      utilizationPct: p.fundUtilization || p.utilization || 75,
      progress: p.progress || 80,
      status: p.status || 'Completed',
      startDate: p.startDate || '15-Apr-2025',
      completionDate: p.expectedCompletionDate || '30-Nov-2025',
      locationAddress: p.geoLocation?.address || `${p.district}, ${p.state}`,
      lat: p.geoLocation?.lat || 23.18,
      lng: p.geoLocation?.lng || 79.98,
      publicPhoto: 'https://images.unsplash.com/photo-1541888946425-d0fbb180c5f5?w=600&auto=format&fit=crop&q=60'
    }));
  }, []);

  // Filtered public projects
  const filteredProjects = useMemo(() => {
    return publicProjects.filter((p) => {
      const term = searchTerm.toLowerCase();
      const matchesSearch =
        !term ||
        p.name.toLowerCase().includes(term) ||
        p.district.toLowerCase().includes(term) ||
        p.state.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term);

      const matchesState = !filterState || p.state === filterState;
      const matchesDistrict = !filterDistrict || p.district.toLowerCase() === filterDistrict.toLowerCase();
      const matchesCategory = !filterCategory || p.category === filterCategory;

      return matchesSearch && matchesState && matchesDistrict && matchesCategory;
    });
  }, [publicProjects, searchTerm, filterState, filterDistrict, filterCategory]);

  // Aggregate Public Stats
  const publicStats = useMemo(() => {
    const total = filteredProjects.length;
    const completed = filteredProjects.filter((p) => p.status === 'Completed').length;
    const inProgress = filteredProjects.filter((p) => p.status === 'In Progress').length;
    const totalFundsSanctioned = filteredProjects.reduce((acc, p) => acc + parseFloat(p.sanctionAmountCr), 0).toFixed(1);
    const avgProgress = Math.round(filteredProjects.reduce((acc, p) => acc + p.progress, 0) / (total || 1));

    return { total, completed, inProgress, totalFundsSanctioned, avgProgress };
  }, [filteredProjects]);

  return (
    <div className="public-portal-root">
      {/* Citizen Portal Top Banner */}
      <header className="public-portal-header">
        <div className="public-header-container">
          <div className="gov-brand-left">
            <div className="national-emblem-badge">
              <Shield size={24} color="#f59e0b" />
            </div>
            <div>
              <div className="gov-india-text">YUVATECH-AI • CITIZEN TRANSPARENCY PORTAL</div>
              <h1 className="portal-main-heading">MPLADS Public Development Works Registry</h1>
              <p className="portal-sub-text">
                Public transparency portal for viewing verified Member of Parliament Local Area Development Scheme (MPLADS) works and progress in your constituency.
              </p>
            </div>
          </div>

          <div className="public-header-actions">
            <Link to="/" className="btn btn-secondary btn-sm">
              Official Authority Login →
            </Link>
          </div>
        </div>
      </header>

      <main className="public-portal-content">
        {/* Public Overview Metrics */}
        <div className="public-metrics-grid">
          <div className="pub-metric-card">
            <span className="pub-card-lbl">Public Works Tracked</span>
            <strong className="pub-card-val text-purple">{publicStats.total}</strong>
            <small>Sanctioned community projects</small>
          </div>
          <div className="pub-metric-card">
            <span className="pub-card-lbl">Delivered & Completed</span>
            <strong className="pub-card-val text-safe">{publicStats.completed}</strong>
            <small>Active citizen assets</small>
          </div>
          <div className="pub-metric-card">
            <span className="pub-card-lbl">Works in Execution</span>
            <strong className="pub-card-val text-warning">{publicStats.inProgress}</strong>
            <small>Under progress on ground</small>
          </div>
          <div className="pub-metric-card">
            <span className="pub-card-lbl">Total Public Capital</span>
            <strong className="pub-card-val text-cyan">₹{publicStats.totalFundsSanctioned} Cr</strong>
            <small>Sanctioned across constituencies</small>
          </div>
          <div className="pub-metric-card">
            <span className="pub-card-lbl">Average Completion Pacing</span>
            <strong className="pub-card-val text-safe">{publicStats.avgProgress}%</strong>
            <small>Physical delivery rate</small>
          </div>
        </div>

        {/* Citizen Search & Filter Controls */}
        <div className="public-search-card">
          <div className="pub-search-row">
            <div className="pub-search-box">
              <Search size={18} className="pub-search-icon" />
              <input
                type="text"
                placeholder="Search works by name, village, school, hospital, or district..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pub-search-input"
              />
              {searchTerm && (
                <button className="pub-clear-btn" onClick={() => setSearchTerm('')}>
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="view-mode-toggle">
              <button
                className={`mode-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
              >
                <List size={15} /> List View
              </button>
              <button
                className={`mode-btn ${viewMode === 'map' ? 'active' : ''}`}
                onClick={() => setViewMode('map')}
              >
                <Map size={15} /> Map View
              </button>
            </div>
          </div>

          <div className="pub-filters-row">
            <select
              className="pub-filter-select"
              value={filterState}
              onChange={(e) => {
                setFilterState(e.target.value);
                setFilterDistrict('');
              }}
            >
              <option value="">All States (28 States & UTs)</option>
              {uniqueStates.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>

            <select
              className="pub-filter-select"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="">All Sectors / Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            {(filterState || filterCategory || searchTerm) && (
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setFilterState('');
                  setFilterCategory('');
                  setFilterDistrict('');
                  setSearchTerm('');
                }}
              >
                Clear All Filters
              </button>
            )}
          </div>
        </div>

        {/* View Mode: List View or Map View */}
        {viewMode === 'list' ? (
          <div className="public-projects-grid">
            {filteredProjects.map((project) => (
              <div key={project.id} className="public-proj-card">
                <div className="pub-card-head">
                  <span className="pub-category-badge">{project.category}</span>
                  <span className={`pub-status-pill ${project.status === 'Completed' ? 'done' : 'ongoing'}`}>
                    {project.status}
                  </span>
                </div>

                <h3 className="pub-proj-title">{project.name}</h3>
                <p className="pub-location-line">
                  <MapPin size={13} color="var(--cyan)" /> {project.district}, {project.state}
                </p>

                {/* Progress Bar */}
                <div className="pub-progress-section">
                  <div className="pub-progress-labels">
                    <span>Physical Progress</span>
                    <strong>{project.progress}%</strong>
                  </div>
                  <div className="pub-progress-track">
                    <div
                      className="pub-progress-fill"
                      style={{
                        width: `${project.progress}%`,
                        background: project.progress === 100 ? 'var(--status-safe)' : 'var(--cyan)'
                      }}
                    />
                  </div>
                </div>

                {/* Meta details */}
                <div className="pub-meta-grid">
                  <div className="pub-meta-col">
                    <small>Sanctioned Amount</small>
                    <strong>₹{project.sanctionAmountCr} Cr</strong>
                  </div>
                  <div className="pub-meta-col">
                    <small>Constituency</small>
                    <strong>{project.mpName}</strong>
                  </div>
                </div>

                <button
                  className="btn btn-secondary btn-sm pub-details-btn"
                  onClick={() => setSelectedPublicProject(project)}
                >
                  <Eye size={14} /> View Public Work Details
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="public-map-viewport-card">
            <div className="map-view-header">
              <h4>Geographic Distribution of Sanctioned Community Assets</h4>
              <p>Showing GPS-tagged civic assets across Parliamentary Constituencies</p>
            </div>
            <div className="public-map-grid-preview">
              {filteredProjects.map((p) => (
                <div
                  key={p.id}
                  className="map-pin-item-card"
                  onClick={() => setSelectedPublicProject(p)}
                >
                  <div className="pin-head">
                    <MapPin size={16} color="var(--status-safe)" />
                    <strong>{p.name}</strong>
                  </div>
                  <div className="pin-meta">
                    <span>{p.district}, {p.state}</span>
                    <span className="pin-cost">₹{p.sanctionAmountCr} Cr</span>
                  </div>
                  <small className="pin-coord">GPS: {p.lat}°N, {p.lng}°E • {p.progress}% Complete</small>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Public Project Details Modal */}
      <AnimatePresence>
        {selectedPublicProject && (
          <div className="modal-backdrop" onClick={() => setSelectedPublicProject(null)}>
            <motion.div
              className="modal-container public-project-modal"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
            >
              <div className="modal-header">
                <div>
                  <span className="pub-category-badge">{selectedPublicProject.category}</span>
                  <h3 className="modal-title" style={{ marginTop: '4px' }}>{selectedPublicProject.name}</h3>
                  <p className="modal-subtitle">
                    Location: <strong>{selectedPublicProject.locationAddress}</strong>
                  </p>
                </div>
                <button className="btn-icon" onClick={() => setSelectedPublicProject(null)}>
                  <X size={18} />
                </button>
              </div>

              <div className="modal-body public-dossier-body">
                {/* Photo & GPS preview */}
                <div className="public-modal-photo-wrap">
                  <img
                    src={selectedPublicProject.publicPhoto}
                    alt={selectedPublicProject.name}
                    className="public-modal-img"
                  />
                  <div className="public-gps-tag">
                    <MapPin size={12} /> GPS Geotag: {selectedPublicProject.lat}°N, {selectedPublicProject.lng}°E
                  </div>
                </div>

                {/* Description */}
                {selectedPublicProject.description && (
                  <p className="public-desc-text">{selectedPublicProject.description}</p>
                )}

                {/* Key Civic Info Table */}
                <div className="public-civic-info-table">
                  <div className="civic-row">
                    <span>Parliamentary Constituency:</span>
                    <strong>{selectedPublicProject.mpName} ({selectedPublicProject.house})</strong>
                  </div>
                  <div className="civic-row">
                    <span>Administrative District:</span>
                    <strong>{selectedPublicProject.district}, {selectedPublicProject.state}</strong>
                  </div>
                  <div className="civic-row">
                    <span>Sanctioned Capital:</span>
                    <strong className="text-cyan">₹{selectedPublicProject.sanctionAmountCr} Cr (₹{selectedPublicProject.sanctionAmountLakhs} Lakhs)</strong>
                  </div>
                  <div className="civic-row">
                    <span>Physical Execution Progress:</span>
                    <strong className="text-safe">{selectedPublicProject.progress}% Completed</strong>
                  </div>
                  <div className="civic-row">
                    <span>Public Status:</span>
                    <strong className={selectedPublicProject.status === 'Completed' ? 'text-safe' : 'text-warning'}>
                      {selectedPublicProject.status}
                    </strong>
                  </div>
                  <div className="civic-row">
                    <span>Commenced Date:</span>
                    <strong>{selectedPublicProject.startDate}</strong>
                  </div>
                  <div className="civic-row">
                    <span>Target Handover Date:</span>
                    <strong>{selectedPublicProject.completionDate}</strong>
                  </div>
                </div>

                <div className="public-modal-footer">
                  <button className="btn btn-primary" onClick={() => setSelectedPublicProject(null)}>
                    Close Work Dossier
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
