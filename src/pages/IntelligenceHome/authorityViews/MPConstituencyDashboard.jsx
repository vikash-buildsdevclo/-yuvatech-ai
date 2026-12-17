import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Wallet,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Sparkles,
  PlusCircle,
  FileText,
  Building,
  HeartHandshake,
  Vote,
  ChevronRight,
  ShieldAlert,
  Send,
  HelpCircle
} from 'lucide-react';
import MetricCard from '../../../components/MetricCard/MetricCard';
import ChartCard, { CustomTooltip } from '../../../components/ChartCard/ChartCard';
import { masterProjectsData } from '../../../data/masterProjectsData';
import { useApp } from '../../../context/AppContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export default function MPConstituencyDashboard() {
  const navigate = useNavigate();
  const { currentRole, addAuditLog } = useApp();
  const constituency = currentRole?.dataScope || 'Jabalpur Parliamentary Constituency';
  const mpName = currentRole?.userName || 'Shri Ashish Dubey, MP';

  // Constituency specific projects
  const mpProjects = masterProjectsData.filter(
    (p) => p.mpName?.includes('Dubey') || p.district?.toLowerCase() === 'jabalpur' || p.state === 'Madhya Pradesh'
  ).slice(0, 10);

  // MP Entitlement Metrics
  const totalEntitlementCr = 25.0; // 5 years * 5 Cr
  const releasedCr = 15.0;
  const utilizedCr = 12.8;
  const balanceCr = totalEntitlementCr - utilizedCr;
  const utilizationRate = Number(((utilizedCr / releasedCr) * 100).toFixed(1));

  // Recommendation pipeline state
  const [recommendations, setRecommendations] = useState([
    {
      id: 'REC-2026-08',
      title: 'Construction of Solar-Powered Community Hall at Sihora Tehsil',
      estimatedCost: '₹45 Lakhs',
      sector: 'Community Infrastructure',
      status: 'SANCTIONED_BY_COLLECTOR',
      submittedDate: '15-Feb-2026'
    },
    {
      id: 'REC-2026-09',
      title: 'Installation of 15 High-Mast LED Lights at Kundam Rural Junctions',
      estimatedCost: '₹28 Lakhs',
      sector: 'Rural Electrification',
      status: 'TECHNICAL_ESTIMATE_UNDERWAY',
      submittedDate: '22-Feb-2026'
    },
    {
      id: 'REC-2026-10',
      title: 'Upgradation of Science Laboratory in Govt Higher Secondary School, Patan',
      estimatedCost: '₹35 Lakhs',
      sector: 'Education',
      status: 'SUBMITTED_TO_DISTRICT_COLLECTOR',
      submittedDate: '01-Mar-2026'
    }
  ]);

  const [newRecTitle, setNewRecTitle] = useState('');
  const [newRecCost, setNewRecCost] = useState('');
  const [newRecSector, setNewRecSector] = useState('Education');

  const handleRecommendWork = (e) => {
    e.preventDefault();
    if (!newRecTitle.trim()) return;

    const newRec = {
      id: `REC-2026-${recommendations.length + 11}`,
      title: newRecTitle,
      estimatedCost: newRecCost ? `₹${newRecCost} Lakhs` : '₹30 Lakhs',
      sector: newRecSector,
      status: 'SUBMITTED_TO_DISTRICT_COLLECTOR',
      submittedDate: 'Today'
    };

    setRecommendations([newRec, ...recommendations]);
    addAuditLog?.('WORK_RECOMMENDED_BY_MP', `MP recommended work: ${newRecTitle} (${newRec.estimatedCost})`, { id: newRec.id });
    setNewRecTitle('');
    setNewRecCost('');
    alert(`Work Recommendation ${newRec.id} officially submitted to District Collectorate!`);
  };

  const sectorPacingData = [
    { name: 'Roads & Bridges', value: 40, color: '#6366f1' },
    { name: 'Drinking Water & Jal Jeevan', value: 25, color: '#06b6d4' },
    { name: 'Education & Anganwadi', value: 20, color: '#10b981' },
    { name: 'Health Sub-centers', value: 15, color: '#f59e0b' }
  ];

  return (
    <div className="mp-constituency-dashboard">
      {/* Hero Banner */}
      <div className="authority-hero-banner mp-banner">
        <div className="hero-banner-content">
          <div className="banner-badge-row">
            <span className="command-tag mp-tag">
              <Vote size={14} /> 18TH LOK SABHA REPRESENTATIVE
            </span>
            <span className="data-scope-pill">{constituency.toUpperCase()}</span>
          </div>
          <h2 className="authority-hero-title">PARLIAMENTARY CONSTITUENCY INTELLIGENCE</h2>
          <p className="authority-hero-sub">
            Track sanctioned civic works, fund utilization pacing, citizen benefit index, and submit official development recommendations.
          </p>
        </div>
        <div className="hero-actions-cluster">
          <button className="btn btn-primary" onClick={() => navigate('/mp-intelligence')}>
            <Sparkles size={16} /> MP Intelligence Hub
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/early-warning')}>
            <AlertTriangle size={16} /> Constituency Alerts
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="home-metrics-grid">
        <MetricCard
          icon={Wallet}
          label="Term Entitlement"
          value={`₹${totalEntitlementCr} Cr`}
          trend="up"
          trendValue="₹5 Cr / Year"
          accent="purple"
          delay={0.1}
        />
        <MetricCard
          icon={TrendingUp}
          label="Released & Utilized"
          value={`₹${utilizedCr} Cr`}
          trend="up"
          trendValue={`${utilizationRate}% Pacing`}
          accent="cyan"
          delay={0.2}
        />
        <MetricCard
          icon={CheckCircle2}
          label="Completed Works"
          value="48 Works"
          trend="up"
          trendValue="Delivered"
          accent="safe"
          delay={0.3}
        />
        <MetricCard
          icon={Clock}
          label="Executing Works"
          value="18 Works"
          trend="up"
          trendValue="Under Progress"
          accent="warning"
          delay={0.4}
        />
        <MetricCard
          icon={HeartHandshake}
          label="Citizen Beneficiary Reach"
          value="4.85 Lakh"
          trend="up"
          trendValue="Villages & Wards"
          accent="safe"
          delay={0.5}
        />
        <MetricCard
          icon={FileText}
          label="Pending Recommendations"
          value={recommendations.length}
          trend="up"
          trendValue="With Collector"
          accent="purple"
          delay={0.6}
        />
      </div>

      {/* Charts & Recommendation Form Grid */}
      <div className="grid-2-cols" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: 'var(--space-4)', margin: 'var(--space-5) 0' }}>
        {/* Recommendation Pipeline & Quick Submit */}
        <div className="card command-section-card">
          <div className="card-header-flex">
            <div>
              <h3 className="card-title"><PlusCircle size={18} color="var(--accent-purple)" /> MP Recommended Works Pipeline</h3>
              <p className="card-subtitle">Official proposals submitted to District Magistrate for administrative approval</p>
            </div>
          </div>

          <div className="rec-pipeline-list">
            {recommendations.map((rec) => (
              <div key={rec.id} className="rec-item-card">
                <div className="rec-item-head">
                  <span className="rec-id">{rec.id}</span>
                  <span className="rec-cost-tag">{rec.estimatedCost}</span>
                </div>
                <h4 className="rec-title">{rec.title}</h4>
                <div className="rec-meta">
                  <span>Sector: <strong>{rec.sector}</strong></span>
                  <span className="badge badge-safe">{rec.status.replace(/_/g, ' ')}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Recommend Form */}
          <form onSubmit={handleRecommendWork} className="quick-task-form">
            <h4 style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>Propose New Constituency Work</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <input
                type="text"
                placeholder="Work title (e.g. Construction of Community Health Dispensary in Panagar)..."
                className="input-field"
                value={newRecTitle}
                onChange={(e) => setNewRecTitle(e.target.value)}
              />
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="number"
                  placeholder="Estimated Cost (₹ Lakhs)..."
                  className="input-field"
                  style={{ width: '160px' }}
                  value={newRecCost}
                  onChange={(e) => setNewRecCost(e.target.value)}
                />
                <select
                  className="input-field"
                  style={{ flex: 1 }}
                  value={newRecSector}
                  onChange={(e) => setNewRecSector(e.target.value)}
                >
                  <option value="Education">Education</option>
                  <option value="Drinking Water">Drinking Water</option>
                  <option value="Roads & Connectivity">Roads & Connectivity</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Community Infrastructure">Community Infrastructure</option>
                </select>
                <button type="submit" className="btn btn-primary btn-sm">
                  <Send size={14} /> Recommend
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Sector Allocation Breakdown */}
        <ChartCard
          title="Constituency Sector Focus"
          subtitle="Capital deployment across vital public utilities in Jabalpur"
        >
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={sectorPacingData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
                nameKey="name"
              >
                {sectorPacingData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', marginTop: '10px' }}>
            {sectorPacingData.map((s) => (
              <span key={s.name} style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: s.color, marginRight: '4px' }} />
                {s.name} ({s.value}%)
              </span>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Live Constituency Works Feed */}
      <div className="card command-section-card">
        <div className="card-header-flex">
          <div>
            <h3 className="card-title"><Building size={18} color="var(--cyan)" /> Live Constituency Scheme Works</h3>
            <p className="card-subtitle">On-ground status of sanctioned works in {constituency}</p>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/projects')}>
            View All Projects ({mpProjects.length}) <ChevronRight size={14} />
          </button>
        </div>

        <div className="table-responsive">
          <table className="states-live-table">
            <thead>
              <tr>
                <th>Project ID & Name</th>
                <th>Category</th>
                <th>Sanctioned</th>
                <th>Expended</th>
                <th>Status</th>
                <th>AI Risk Alert</th>
              </tr>
            </thead>
            <tbody>
              {mpProjects.map((p) => (
                <tr key={p.id}>
                  <td>
                    <strong>{p.name}</strong>
                    <div style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>{p.id} • {p.district}</div>
                  </td>
                  <td>{p.category}</td>
                  <td>₹{p.costCr || p.allocatedCr || 1.8} Cr</td>
                  <td>₹{p.spentCr || 1.2} Cr</td>
                  <td>
                    <span className={`badge ${p.status === 'Completed' ? 'badge-safe' : p.status === 'Delayed' ? 'badge-critical' : 'badge-warning'}`}>
                      {p.status}
                    </span>
                  </td>
                  <td>
                    <span className={`risk-score-pill ${p.riskScore > 70 ? 'crit' : p.riskScore > 40 ? 'warn' : 'safe'}`}>
                      {p.riskScore}/100 {p.riskScore > 70 ? 'Delay Alert' : 'Normal'}
                    </span>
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
