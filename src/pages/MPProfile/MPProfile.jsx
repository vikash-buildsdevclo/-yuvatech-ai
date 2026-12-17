import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import {
  MapPin,
  Building,
  Flag,
  ArrowLeft,
  Award,
  Layers,
  Search,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Clock,
  BrainCircuit,
  TrendingUp,
  FolderKanban,
  FileCheck
} from 'lucide-react';
import MetricCard from '../../components/MetricCard/MetricCard';
import ChartCard, { CustomTooltip } from '../../components/ChartCard/ChartCard';
import EmptyState from '../../components/EmptyState/EmptyState';
import RiskBadge from '../../components/RiskBadge/RiskBadge';
import ProjectDetailModal from '../../components/ProjectDetailModal/ProjectDetailModal';
import { masterMpsData } from '../../data/masterMpsData';
import { masterProjectsData } from '../../data/masterProjectsData';
import './MPProfile.css';

const PIE_COLORS = ['#7c4dff', '#22d3ee', '#34d399', '#f59e0b', '#f47272', '#60a5fa', '#a78bfa', '#f43f5e'];

const NATIONAL_BENCHMARKS = {
  utilization: 84.6,
  completionRate: 80.8,
  avgPerformanceScore: 78.4,
  avgRiskScore: 36.2
};

export default function MPProfile() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  const [projectSearch, setProjectSearch] = useState('');
  const [projectStatusFilter, setProjectStatusFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Find MP from masterMpsData
  const mp = useMemo(() => {
    return masterMpsData.find((m) => m.id === id || m.id?.toLowerCase() === id?.toLowerCase());
  }, [id]);

  // Find Projects corresponding to this MP (or state fallback)
  const mpProjects = useMemo(() => {
    if (!mp) return [];
    const directMatches = masterProjectsData.filter(
      (p) =>
        p.mpName?.toLowerCase().includes(mp.name.toLowerCase()) ||
        mp.name.toLowerCase().includes(p.mpName?.toLowerCase() || '') ||
        (p.state?.toLowerCase() === mp.state.toLowerCase() && p.district?.toLowerCase() === mp.district?.toLowerCase())
    );

    if (directMatches.length >= 3) return directMatches;

    // Fallback: match state-level projects or sample
    const stateMatches = masterProjectsData.filter((p) => p.state?.toLowerCase() === mp.state.toLowerCase());
    return stateMatches.length > 0 ? stateMatches : masterProjectsData.slice(0, 5);
  }, [mp]);

  // Filtered projects for list tab
  const filteredProjects = useMemo(() => {
    return mpProjects.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(projectSearch.toLowerCase()) ||
        p.id.toLowerCase().includes(projectSearch.toLowerCase()) ||
        p.category.toLowerCase().includes(projectSearch.toLowerCase()) ||
        p.district.toLowerCase().includes(projectSearch.toLowerCase());
      const matchesStatus =
        projectStatusFilter === 'all' ||
        p.status.toLowerCase().replace(/\s+/g, '-') === projectStatusFilter.toLowerCase();
      return matchesSearch && matchesStatus;
    });
  }, [mpProjects, projectSearch, projectStatusFilter]);

  if (!mp) {
    return (
      <div className="page-container">
        <EmptyState
          title="MP Profile Not Found"
          description={`No record found matching the parliamentarian identifier "${id}".`}
        />
      </div>
    );
  }

  // Derived Metrics & Calculations
  const categoryData = Object.entries(mp.categories || {}).map(([name, value]) => ({
    name,
    value
  }));

  const trendData = (mp.fundTrend || [2.0, 2.8, 3.5, 3.9, 4.2, 4.6]).map((val, idx) => ({
    month: `M${idx + 1} (${['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'][idx] || `M${idx + 1}`})`,
    expenditure: val,
    allocated: Number(((mp.allocated / 6) * (idx + 1)).toFixed(2))
  }));

  const completionRate = mp.totalWorks > 0 ? Math.round((mp.completedWorks / mp.totalWorks) * 100) : 0;
  const utilizationDelta = (mp.utilization - NATIONAL_BENCHMARKS.utilization).toFixed(1);
  const completionDelta = (completionRate - NATIONAL_BENCHMARKS.completionRate).toFixed(1);
  const perfDelta = (mp.performanceScore - NATIONAL_BENCHMARKS.avgPerformanceScore).toFixed(1);

  const handleOpenProject = (project) => {
    setSelectedProject(project);
    setIsDetailModalOpen(true);
  };

  return (
    <div className="page-container profile-layout">
      {/* Top Breadcrumb */}
      <div className="profile-breadcrumbs">
        <Link to="/mp-intelligence" className="back-link">
          <ArrowLeft size={16} /> Back to MP Intelligence Directory
        </Link>
        <span className="breadcrumb-separator">/</span>
        <span className="breadcrumb-current">{mp.name}</span>
      </div>

      {/* Main Profile Header Card */}
      <div className="profile-header-card">
        <div className="profile-header-main">
          <div className="profile-avatar-large">
            {mp.avatar || mp.name.split(' ').map((n) => n[0]).join('').substring(0, 2)}
          </div>
          <div className="profile-info">
            <div className="profile-header-badges">
              <span className="house-pill">{mp.house}</span>
              <span className="term-pill">{mp.term}</span>
              <span className="party-pill">{mp.party}</span>
            </div>
            <h1 className="profile-name">{mp.name}</h1>
            <div className="profile-meta">
              <span>
                <MapPin size={16} /> {mp.constituency ? `${mp.constituency}, ` : ''}{mp.state}
              </span>
              <span>
                <Building size={16} /> District: {mp.district || mp.constituency}
              </span>
              <span>
                <Flag size={16} /> Parliamentary Party: {mp.party}
              </span>
            </div>
          </div>
        </div>

        {/* Scores & Key Intelligence Badges */}
        <div className="profile-header-scores">
          <div className="score-box performance-box">
            <div className="score-box-top">
              <Award size={18} className="score-icon" />
              <span className="score-label">Performance Score</span>
            </div>
            <div className="score-value-row">
              <span className="score-number">{mp.performanceScore}</span>
              <span className="score-max">/100</span>
            </div>
            <span className={`score-status ${mp.performanceScore >= 85 ? 'status-excellent' : mp.performanceScore >= 70 ? 'status-good' : 'status-moderate'}`}>
              {mp.performanceScore >= 85 ? 'Tier 1 Exemplary' : mp.performanceScore >= 70 ? 'Solid Delivery' : 'Needs Optimization'}
            </span>
          </div>

          <div className="score-box risk-box">
            <div className="score-box-top">
              <BrainCircuit size={18} className="score-icon" />
              <span className="score-label">AI Risk Assessment</span>
            </div>
            <div className="score-value-row">
              <span className="score-number risk-number">{mp.riskScore}</span>
              <span className="score-max">/100</span>
            </div>
            <div className="risk-badge-wrapper">
              <RiskBadge score={mp.riskScore} />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="profile-tabs-bar">
        {[
          { id: 'overview', label: 'Profile Overview & Analytics', icon: Layers },
          { id: 'projects', label: `Projects & Works (${mp.totalWorks})`, icon: FolderKanban },
          { id: 'districts', label: 'District Performance Breakdown', icon: MapPin },
          { id: 'benchmark', label: 'National Average Comparison', icon: TrendingUp }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              className={`profile-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Profile Overview & Analytics */}
      {activeTab === 'overview' && (
        <div className="profile-tab-content">
          {/* 6 Fund Performance & Work KPIs */}
          <div className="profile-metrics-grid">
            <MetricCard
              label="Fund Allocation"
              value={`₹${mp.allocated} Cr`}
              change={`${mp.term} Total`}
              changeType="neutral"
              accent="purple"
            />
            <MetricCard
              label="Total Expenditure"
              value={`₹${mp.expenditure} Cr`}
              change={`₹${(mp.allocated - mp.expenditure).toFixed(2)} Cr Remaining`}
              changeType="neutral"
              accent="cyan"
            />
            <MetricCard
              label="Fund Utilization"
              value={`${mp.utilization}%`}
              change={`${Number(utilizationDelta) >= 0 ? '+' : ''}${utilizationDelta}% vs National Avg`}
              changeType={Number(utilizationDelta) >= 0 ? 'positive' : 'negative'}
              accent={mp.utilization >= 85 ? 'safe' : mp.utilization >= 70 ? 'cyan' : 'warning'}
            />
            <MetricCard
              label="Total Projects"
              value={mp.totalWorks}
              change="Sanctioned Works"
              changeType="neutral"
              accent="purple"
            />
            <MetricCard
              label="Completed Works"
              value={mp.completedWorks}
              change={`${completionRate}% Completion Rate`}
              changeType="positive"
              accent="safe"
            />
            <MetricCard
              label="Pending Works"
              value={mp.pendingWorks}
              change={`${100 - completionRate}% Active Pipeline`}
              changeType={mp.pendingWorks > 50 ? 'negative' : 'neutral'}
              accent={mp.pendingWorks > 50 ? 'danger' : 'warning'}
            />
          </div>

          {/* AI Intelligence Insights Highlight */}
          <div className="ai-insight-banner">
            <div className="ai-insight-icon">
              <Sparkles size={22} />
            </div>
            <div className="ai-insight-body">
              <div className="ai-insight-header">
                <h4>AI Intelligence & Sentinel Analysis</h4>
                <span className="ai-confidence-pill">Engine Confidence: 94.8%</span>
              </div>
              <p className="ai-insight-text">{mp.aiInsights}</p>
            </div>
          </div>

          {/* Charts Row: Project Distribution & Fund Utilization Trajectory */}
          <div className="profile-charts-grid">
            <ChartCard
              title="Project Category Distribution"
              subtitle="Breakdown of recommended works across developmental sectors"
            >
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    formatter={(value) => <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard
              title="Fund Utilization & Expenditure Trajectory"
              subtitle="Cumulative monthly capital clearance (Last 6 Months in ₹ Crores)"
            >
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={trendData} margin={{ top: 10, right: 15, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="month" tickLine={false} stroke="var(--text-tertiary)" fontSize={11} />
                  <YAxis tickLine={false} stroke="var(--text-tertiary)" fontSize={11} tickFormatter={(val) => `₹${val}Cr`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="expenditure"
                    name="Expenditure"
                    stroke="#22d3ee"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#expGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>

          {/* Quick Snapshot: Works & District Preview */}
          <div className="profile-dual-columns">
            {/* Works Progress Breakdown */}
            <div className="profile-panel-card">
              <div className="panel-header">
                <FileCheck size={18} className="panel-icon" />
                <h3>Works Execution Progress</h3>
              </div>
              <div className="works-progress-summary">
                <div className="progress-bar-container">
                  <div className="progress-labels">
                    <span>Overall Completion Rate</span>
                    <span className="progress-pct">{completionRate}%</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${completionRate}%`,
                        backgroundColor: completionRate >= 80 ? 'var(--status-safe)' : completionRate >= 60 ? 'var(--cyan)' : 'var(--status-warning)'
                      }}
                    />
                  </div>
                </div>

                <div className="works-status-cards">
                  <div className="work-subcard completed">
                    <div className="subcard-icon"><CheckCircle2 size={16} /></div>
                    <div>
                      <div className="subcard-val">{mp.completedWorks}</div>
                      <div className="subcard-lbl">Completed Works</div>
                    </div>
                  </div>
                  <div className="work-subcard pending">
                    <div className="subcard-icon"><Clock size={16} /></div>
                    <div>
                      <div className="subcard-val">{mp.pendingWorks}</div>
                      <div className="subcard-lbl">Ongoing / Pending</div>
                    </div>
                  </div>
                  <div className="work-subcard total">
                    <div className="subcard-icon"><Layers size={16} /></div>
                    <div>
                      <div className="subcard-val">{mp.totalWorks}</div>
                      <div className="subcard-lbl">Total Recommendations</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* District Performance Breakdown */}
            <div className="profile-panel-card">
              <div className="panel-header">
                <MapPin size={18} className="panel-icon" />
                <h3>District Block Execution Scores</h3>
              </div>
              <div className="district-scores-list">
                {(mp.districtPerformance && mp.districtPerformance.length > 0
                  ? mp.districtPerformance
                  : [
                    { name: `${mp.district || mp.constituency} Central Block`, score: mp.performanceScore, works: Math.round(mp.totalWorks * 0.6) },
                    { name: `${mp.district || mp.constituency} Rural Sub-division`, score: Math.max(50, mp.performanceScore - 8), works: Math.round(mp.totalWorks * 0.4) }
                  ]
                ).map((dist, idx) => (
                  <div key={idx} className="district-score-item">
                    <div className="district-info-row">
                      <span className="district-name">{dist.name}</span>
                      <span className="district-score-badge">{dist.score}/100 Score</span>
                    </div>
                    <div className="district-progress-track">
                      <div
                        className="district-progress-fill"
                        style={{
                          width: `${dist.score}%`,
                          backgroundColor: dist.score >= 85 ? 'var(--status-safe)' : dist.score >= 70 ? 'var(--cyan)' : 'var(--status-warning)'
                        }}
                      />
                    </div>
                    <div className="district-meta-row">
                      <span>{dist.works} Sanctioned Works</span>
                      <span>Target: On Schedule</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Project List */}
      {activeTab === 'projects' && (
        <div className="profile-tab-content">
          <div className="projects-tab-header">
            <div className="projects-tab-title">
              <h3>Sanctioned Projects & Field Works</h3>
              <p>Active and archived development investments under MP recommendation</p>
            </div>
            <div className="projects-tab-controls">
              <div className="projects-search-box">
                <Search size={15} />
                <input
                  type="text"
                  placeholder="Search project name, category..."
                  value={projectSearch}
                  onChange={(e) => setProjectSearch(e.target.value)}
                />
              </div>
              <select
                className="projects-status-select"
                value={projectStatusFilter}
                onChange={(e) => setProjectStatusFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="delayed">Delayed</option>
                <option value="under-audit">Under Audit</option>
              </select>
            </div>
          </div>

          <div className="mp-projects-table-wrapper">
            <table className="mp-projects-table">
              <thead>
                <tr>
                  <th>Project ID & Name</th>
                  <th>Category</th>
                  <th>District / Location</th>
                  <th>Sanction Amount</th>
                  <th>Progress</th>
                  <th>Status</th>
                  <th>Risk Score</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredProjects.length > 0 ? (
                  filteredProjects.map((proj) => (
                    <tr key={proj.id} onClick={() => handleOpenProject(proj)} className="mp-project-row">
                      <td>
                        <div className="project-cell-name">
                          <span className="project-id-tag">{proj.id}</span>
                          <span className="project-title-text">{proj.name}</span>
                        </div>
                      </td>
                      <td>
                        <span className="category-cell-pill">{proj.category}</span>
                      </td>
                      <td>{proj.district}, {proj.state}</td>
                      <td className="amount-cell">₹{proj.sanctionAmount} L</td>
                      <td>
                        <div className="progress-cell-wrapper">
                          <div className="progress-pct-text">{proj.progress}%</div>
                          <div className="mini-progress-track">
                            <div className="mini-progress-fill" style={{ width: `${proj.progress}%` }} />
                          </div>
                        </div>
                      </td>
                      <td>
                        <span
                          className={`status-chip ${proj.status === 'Completed'
                              ? 'completed'
                              : proj.status === 'In Progress'
                                ? 'in-progress'
                                : proj.status === 'Delayed'
                                  ? 'delayed'
                                  : 'audit'
                            }`}
                        >
                          {proj.status}
                        </span>
                      </td>
                      <td>
                        <RiskBadge score={proj.riskScore} />
                      </td>
                      <td>
                        <button
                          className="view-project-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenProject(proj);
                          }}
                        >
                          View Details <ChevronRight size={14} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="empty-projects-cell">
                      No matching projects found for current filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: District Performance Breakdown */}
      {activeTab === 'districts' && (
        <div className="profile-tab-content">
          <div className="district-tab-wrapper">
            <div className="district-intro-banner">
              <MapPin size={22} className="district-banner-icon" />
              <div>
                <h3>Constituency District & Block Distribution</h3>
                <p>Telemetry mapping of sanctioned expenditure and completion turnaround across all administrative blocks in {mp.constituency || mp.state}.</p>
              </div>
            </div>

            <div className="district-cards-grid">
              {(mp.districtPerformance && mp.districtPerformance.length > 0
                ? mp.districtPerformance
                : [
                  { name: `${mp.district || mp.constituency} Urban`, score: mp.performanceScore, works: Math.round(mp.totalWorks * 0.55) },
                  { name: `${mp.district || mp.constituency} Rural Block North`, score: Math.max(50, mp.performanceScore - 6), works: Math.round(mp.totalWorks * 0.25) },
                  { name: `${mp.district || mp.constituency} Rural Block South`, score: Math.max(45, mp.performanceScore - 12), works: Math.round(mp.totalWorks * 0.20) }
                ]
              ).map((dist, idx) => (
                <div key={idx} className="district-detail-card">
                  <div className="dist-card-header">
                    <h4>{dist.name}</h4>
                    <span className={`dist-badge ${dist.score >= 80 ? 'badge-safe' : 'badge-warning'}`}>
                      {dist.score}/100 Rating
                    </span>
                  </div>
                  <div className="dist-card-metrics">
                    <div className="dist-metric">
                      <span className="dist-m-lbl">Sanctioned Works</span>
                      <span className="dist-m-val">{dist.works}</span>
                    </div>
                    <div className="dist-metric">
                      <span className="dist-m-lbl">Estimated Expenditure</span>
                      <span className="dist-m-val">₹{((dist.works / mp.totalWorks) * mp.expenditure).toFixed(2)} Cr</span>
                    </div>
                  </div>
                  <div className="dist-card-progress">
                    <div className="dist-p-labels">
                      <span>Block Execution Index</span>
                      <span>{dist.score}%</span>
                    </div>
                    <div className="dist-p-track">
                      <div className="dist-p-fill" style={{ width: `${dist.score}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: National Average Comparison */}
      {activeTab === 'benchmark' && (
        <div className="profile-tab-content">
          <div className="benchmark-tab-wrapper">
            <div className="benchmark-header-card">
              <div className="benchmark-title-row">
                <TrendingUp size={24} className="benchmark-icon" />
                <div>
                  <h3>National Performance Benchmark Comparison</h3>
                  <p>Comparing {mp.name}'s key delivery indicators against the 543 Lok Sabha and 245 Rajya Sabha national averages.</p>
                </div>
              </div>
            </div>

            <div className="benchmark-comparison-grid">
              {/* Utilization Comparison Card */}
              <div className="benchmark-card">
                <div className="bm-card-title">Fund Utilization Rate</div>
                <div className="bm-bars-wrapper">
                  <div className="bm-bar-row">
                    <div className="bm-label-row">
                      <span>{mp.name}</span>
                      <strong>{mp.utilization}%</strong>
                    </div>
                    <div className="bm-bar-track">
                      <div className="bm-bar-fill mp-fill" style={{ width: `${mp.utilization}%` }} />
                    </div>
                  </div>
                  <div className="bm-bar-row">
                    <div className="bm-label-row">
                      <span>National Average</span>
                      <strong>{NATIONAL_BENCHMARKS.utilization}%</strong>
                    </div>
                    <div className="bm-bar-track">
                      <div className="bm-bar-fill national-fill" style={{ width: `${NATIONAL_BENCHMARKS.utilization}%` }} />
                    </div>
                  </div>
                </div>
                <div className="bm-delta-footer">
                  <span className={`bm-delta ${Number(utilizationDelta) >= 0 ? 'positive' : 'negative'}`}>
                    {Number(utilizationDelta) >= 0 ? `+${utilizationDelta}% above national average` : `${utilizationDelta}% below national average`}
                  </span>
                </div>
              </div>

              {/* Completion Rate Comparison Card */}
              <div className="benchmark-card">
                <div className="bm-card-title">Works Completion Rate</div>
                <div className="bm-bars-wrapper">
                  <div className="bm-bar-row">
                    <div className="bm-label-row">
                      <span>{mp.name}</span>
                      <strong>{completionRate}%</strong>
                    </div>
                    <div className="bm-bar-track">
                      <div className="bm-bar-fill mp-fill" style={{ width: `${completionRate}%` }} />
                    </div>
                  </div>
                  <div className="bm-bar-row">
                    <div className="bm-label-row">
                      <span>National Average</span>
                      <strong>{NATIONAL_BENCHMARKS.completionRate}%</strong>
                    </div>
                    <div className="bm-bar-track">
                      <div className="bm-bar-fill national-fill" style={{ width: `${NATIONAL_BENCHMARKS.completionRate}%` }} />
                    </div>
                  </div>
                </div>
                <div className="bm-delta-footer">
                  <span className={`bm-delta ${Number(completionDelta) >= 0 ? 'positive' : 'negative'}`}>
                    {Number(completionDelta) >= 0 ? `+${completionDelta}% above national average` : `${completionDelta}% below national average`}
                  </span>
                </div>
              </div>

              {/* Performance Score Comparison Card */}
              <div className="benchmark-card">
                <div className="bm-card-title">Overall Performance Score</div>
                <div className="bm-bars-wrapper">
                  <div className="bm-bar-row">
                    <div className="bm-label-row">
                      <span>{mp.name}</span>
                      <strong>{mp.performanceScore} / 100</strong>
                    </div>
                    <div className="bm-bar-track">
                      <div className="bm-bar-fill mp-fill" style={{ width: `${mp.performanceScore}%` }} />
                    </div>
                  </div>
                  <div className="bm-bar-row">
                    <div className="bm-label-row">
                      <span>National Benchmark</span>
                      <strong>{NATIONAL_BENCHMARKS.avgPerformanceScore} / 100</strong>
                    </div>
                    <div className="bm-bar-track">
                      <div className="bm-bar-fill national-fill" style={{ width: `${NATIONAL_BENCHMARKS.avgPerformanceScore}%` }} />
                    </div>
                  </div>
                </div>
                <div className="bm-delta-footer">
                  <span className={`bm-delta ${Number(perfDelta) >= 0 ? 'positive' : 'negative'}`}>
                    {Number(perfDelta) >= 0 ? `+${perfDelta} pts higher than peer average` : `${perfDelta} pts lower than peer average`}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectDetailModal
          isOpen={isDetailModalOpen}
          onClose={() => {
            setIsDetailModalOpen(false);
            setSelectedProject(null);
          }}
          project={selectedProject}
        />
      )}
    </div>
  );
}
