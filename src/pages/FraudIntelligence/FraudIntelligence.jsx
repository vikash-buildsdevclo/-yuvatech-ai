import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import {
  ShieldAlert,
  Wallet,
  TrendingUp,
  GitBranch,
  SearchCheck,
  AlertOctagon,
  Network,
  ExternalLink,
  MapPin,
  Clock,
  ArrowRight,
  FileText,
  BadgeAlert,
  CheckCircle2,
  Building2,
  UserCheck,
  DollarSign,
  Filter,
  Eye,
  Target,
  BrainCircuit,
  Search,
  RotateCcw
} from 'lucide-react';
import PageHeader from '../../components/PageHeader/PageHeader';
import RiskBadge from '../../components/RiskBadge/RiskBadge';
import ExportButton from '../../components/ExportButton/ExportButton';
import FilterPanel from '../../components/FilterPanel/FilterPanel';
import FraudDetailModal from '../../components/FraudDetailModal/FraudDetailModal';
import {
  masterFraudRecords,
  fraudCategoriesList,
  computeCategoryCounts
} from '../../data/fraudIntelligenceData';
import { uniqueStates } from '../../data/demoData';
import './FraudIntelligence.css';

export default function FraudIntelligence() {
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'records'

  // 7 Filter Criteria: Category, State, District, Risk Level, Project, Date Range, AI Confidence
  const [pendingFilters, setPendingFilters] = useState({
    category: '',
    state: '',
    district: '',
    riskLevel: '',
    project: '',
    dateRange: '',
    aiConfidence: '',
  });

  const [appliedFilters, setAppliedFilters] = useState({
    category: '',
    state: '',
    district: '',
    riskLevel: '',
    project: '',
    dateRange: '',
    aiConfidence: '',
  });

  const [isDirty, setIsDirty] = useState(false);
  const [selectedFraudModal, setSelectedFraudModal] = useState(null);

  // Available districts derived from selected state
  const availableDistricts = useMemo(() => {
    let filtered = masterFraudRecords;
    if (pendingFilters.state) {
      filtered = filtered.filter((r) => r.state === pendingFilters.state);
    }
    return [...new Set(filtered.map((r) => r.district).filter(Boolean))].sort();
  }, [pendingFilters.state]);

  const filterConfig = [
    {
      key: 'category',
      label: 'Category',
      placeholder: 'All Categories (8 Categories)',
      options: [
        { label: 'All Categories', value: '' },
        ...fraudCategoriesList.map((c) => ({ label: c, value: c })),
      ],
    },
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
      key: 'riskLevel',
      label: 'Risk Level',
      placeholder: 'All Risk Levels',
      options: [
        { label: 'All Risk Levels', value: '' },
        { label: 'Critical (80+)', value: 'Critical' },
        { label: 'High (60-79)', value: 'High' },
      ],
    },
    {
      key: 'aiConfidence',
      label: 'AI Confidence',
      placeholder: 'All Confidence Levels',
      options: [
        { label: 'All Confidence', value: '' },
        { label: '>95% High Confidence', value: '95' },
        { label: '>90% Moderate Confidence', value: '90' },
      ],
    },
    {
      key: 'dateRange',
      label: 'Date Range',
      placeholder: 'All Time',
      options: [
        { label: 'All Time', value: '' },
        { label: '2025 Q1 (Jan-Mar)', value: '2025-Q1' },
        { label: '2024 Q4 (Oct-Dec)', value: '2024-Q4' },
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
    const empty = {
      category: '',
      state: '',
      district: '',
      riskLevel: '',
      project: '',
      dateRange: '',
      aiConfidence: '',
    };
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

  // Filter master fraud records based on applied filters
  const filteredRecords = useMemo(() => {
    return masterFraudRecords.filter((item) => {
      if (appliedFilters.category && item.category !== appliedFilters.category) return false;
      if (appliedFilters.state && item.state !== appliedFilters.state) return false;
      if (appliedFilters.district && item.district !== appliedFilters.district) return false;
      if (appliedFilters.riskLevel) {
        if (appliedFilters.riskLevel === 'Critical' && item.riskScore < 80) return false;
        if (appliedFilters.riskLevel === 'High' && (item.riskScore < 60 || item.riskScore >= 80)) return false;
      }
      if (appliedFilters.aiConfidence) {
        const confNum = parseFloat(item.aiConfidence);
        const reqConf = parseFloat(appliedFilters.aiConfidence);
        if (confNum < reqConf) return false;
      }
      if (appliedFilters.project) {
        const pSearch = appliedFilters.project.toLowerCase();
        if (
          !item.project.toLowerCase().includes(pSearch) &&
          !item.caseId.toLowerCase().includes(pSearch)
        )
          return false;
      }
      return true;
    });
  }, [appliedFilters]);

  // Compute category dashboard counts dynamically
  const categoryCounts = useMemo(() => {
    return computeCategoryCounts(filteredRecords);
  }, [filteredRecords]);

  // Format category counts for Recharts bar chart
  const chartData = useMemo(() => {
    return Object.entries(categoryCounts).map(([cat, count]) => ({
      name: cat,
      count: count,
      shortName: cat.length > 15 ? cat.substring(0, 13) + '...' : cat,
    }));
  }, [categoryCounts]);

  const handleCategoryClick = (categoryName) => {
    handleFilterChange('category', categoryName);
    setAppliedFilters((prev) => ({ ...prev, category: categoryName }));
    setActiveTab('records');
  };

  const totalAmountAtRisk = useMemo(() => {
    const sum = filteredRecords.reduce((acc, r) => acc + (r.amountNum || 1.4), 0);
    return sum.toFixed(1);
  }, [filteredRecords]);

  return (
    <div className="page-container fraud-page-container">
      <PageHeader
        title="FRAUD & ANOMALY INTELLIGENCE"
        subtitle="Forensic neural surveillance: Categorized fraud cases, AI confidence scores, live risk tracking, and Fraud Intelligence Profiles."
        actions={<ExportButton data={filteredRecords} filename="mplads-fraud-intelligence-export" />}
      />

      {/* Hero Overview Banner */}
      <div className="fraud-hero-banner">
        <div className="fraud-hero-header">
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--status-critical)',
                fontSize: 'var(--text-xs)',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}
            >
              <ShieldAlert size={15} /> Forensic Fraud Auditing Engine Active
            </div>
            <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 'bold', color: 'var(--text-primary)' }}>
              Proactive Fraud & Irregularity Intelligence
            </h2>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', maxWidth: '680px', marginTop: '6px' }}>
              Categorized surveillance tracking cost overruns, payment anomalies, duplicate works, vendor cartels, unusual expenditure, project delays, compliance breaches, and fund dormancy.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
            <div
              style={{
                background: 'var(--surface-750)',
                padding: 'var(--space-3) var(--space-4)',
                borderRadius: 'var(--radius-lg)',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>TOTAL CASES FLAGGED</div>
              <div style={{ fontSize: 'var(--text-xl)', fontWeight: 'bold', color: 'var(--cyan)' }}>
                {filteredRecords.length}
              </div>
            </div>

            <div
              style={{
                background: 'var(--surface-750)',
                padding: 'var(--space-3) var(--space-4)',
                borderRadius: 'var(--radius-lg)',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>TOTAL FISCAL RISK</div>
              <div style={{ fontSize: 'var(--text-xl)', fontWeight: 'bold', color: 'var(--status-critical)' }}>
                ₹{totalAmountAtRisk} Cr
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar with 7 Filter Criteria */}
      <div
        style={{
          background: 'var(--surface-800)',
          border: '1px solid var(--glass-border)',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--space-4)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            marginBottom: 'var(--space-3)',
            color: 'var(--status-critical)',
            fontSize: 'var(--text-xs)',
            fontWeight: 'bold',
            textTransform: 'uppercase',
          }}
        >
          <Filter size={14} /> FILTER FRAUD RECORDS (7 CRITERIA)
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

      {/* CATEGORY DASHBOARD ROW (8 CATEGORY CARDS - ALL CLICKABLE) */}
      <div>
        <div
          style={{
            display: 'flex',
            justify: 'space-between',
            alignItems: 'center',
            marginBottom: 'var(--space-4)',
          }}
        >
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'bold', color: 'var(--text-primary)' }}>
            CATEGORY DASHBOARD (8 FRAUD CATEGORIES)
          </h3>
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
            Click any category card to filter records instantly
          </span>
        </div>

        <div className="category-cards-grid">
          {fraudCategoriesList.map((cat, idx) => {
            const count = categoryCounts[cat] || 0;
            const isSelected = appliedFilters.category === cat;
            return (
              <motion.div
                key={cat}
                className={`category-card-tile ${isSelected ? 'selected' : ''}`}
                onClick={() => handleCategoryClick(cat)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="category-tile-header">
                  <span className="category-tile-title">{cat}</span>
                  <span className="category-tile-count">{count}</span>
                </div>
                <div className="category-tile-footer">
                  <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)' }}>
                    {isSelected ? '✓ Active Filter' : 'Click to filter'}
                  </span>
                  <ArrowRight size={13} color={isSelected ? 'var(--cyan)' : 'var(--text-tertiary)'} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* DYNAMIC CATEGORY BAR CHART */}
      <div
        style={{
          background: 'var(--glass-bg)',
          backdropFilter: 'var(--glass-blur)',
          border: '1px solid var(--glass-border)',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--space-6)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justify: 'space-between',
            alignItems: 'center',
            marginBottom: 'var(--space-4)',
          }}
        >
          <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--text-primary)' }}>
            Dynamic Category Distribution Chart (Flagged Cases Count)
          </h4>
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--cyan)', fontFamily: 'var(--font-mono)' }}>
            {filteredRecords.length} Total Flagged Cases
          </span>
        </div>

        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={chartData} margin={{ top: 10, right: 20, left: -10, bottom: 25 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--surface-600)" />
            <XAxis dataKey="shortName" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} interval={0} angle={-15} textAnchor="end" />
            <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} allowDecimals={false} />
            <Tooltip
              contentStyle={{ background: 'var(--surface-800)', borderColor: 'var(--glass-border)', borderRadius: 'var(--radius-md)', fontSize: '12px' }}
            />
            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
              {chartData.map((entry, idx) => (
                <Cell
                  key={`cell-${idx}`}
                  fill={entry.name === appliedFilters.category ? 'var(--cyan)' : 'var(--accent-purple)'}
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleCategoryClick(entry.name)}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* FRAUD RECORDS DATA TABLE / LIST */}
      <div>
        <div
          style={{
            display: 'flex',
            justify: 'space-between',
            alignItems: 'center',
            marginBottom: 'var(--space-4)',
          }}
        >
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'bold', color: 'var(--text-primary)' }}>
            FRAUD & ANOMALY RECORDS ({filteredRecords.length} CASES)
          </h3>
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
            Click any row to open Fraud Intelligence Profile
          </span>
        </div>

        <div className="radar-table-container">
          <table className="radar-table">
            <thead>
              <tr>
                <th>Case ID</th>
                <th>Category</th>
                <th>Project Name</th>
                <th>State & District</th>
                <th>Risk Score</th>
                <th>Amount Involved</th>
                <th>AI Confidence</th>
                <th>Detection Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.length > 0 ? (
                filteredRecords.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedFraudModal(item)}
                    style={{ cursor: 'pointer' }}
                  >
                    <td>
                      <span className="case-id-badge">{item.caseId || item.id}</span>
                    </td>
                    <td>
                      <span className="tag tag-purple">{item.category}</span>
                    </td>
                    <td>
                      <div className="project-cell-name">{item.project}</div>
                    </td>
                    <td>
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                        {item.district}, <strong>{item.state}</strong>
                      </div>
                    </td>
                    <td>
                      <RiskBadge
                        level={item.riskScore > 80 ? 'critical' : 'high'}
                        label={`${item.riskScore}`}
                        size="sm"
                      />
                    </td>
                    <td>
                      <span className="amount-cell-badge">{item.amountInvolved}</span>
                    </td>
                    <td>
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--cyan)', fontFamily: 'var(--font-mono)' }}>
                        {item.aiConfidence}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                        {item.detectionDate}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-xs btn-secondary"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedFraudModal(item);
                        }}
                      >
                        <Eye size={12} /> View Profile
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={9} style={{ textAlign: 'center', padding: 'var(--space-8)', color: 'var(--text-muted)' }}>
                    No fraud records match the selected filter criteria. Clear filters to view all records.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* FRAUD INTELLIGENCE PROFILE MODAL */}
      {selectedFraudModal && (
        <FraudDetailModal
          isOpen={Boolean(selectedFraudModal)}
          onClose={() => setSelectedFraudModal(null)}
          fraudRecord={selectedFraudModal}
        />
      )}
    </div>
  );
}
