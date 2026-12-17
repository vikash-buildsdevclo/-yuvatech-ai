import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/PageHeader/PageHeader';
import SearchBar from '../../components/SearchBar/SearchBar';
import FilterPanel from '../../components/FilterPanel/FilterPanel';
import EmptyState from '../../components/EmptyState/EmptyState';
import ExportButton from '../../components/ExportButton/ExportButton';
import RiskBadge from '../../components/RiskBadge/RiskBadge';
import { masterMpsData } from '../../data/masterMpsData';
import { uniqueStates, uniqueParties } from '../../data/demoData';
import './MPIntelligence.css';

export default function MPIntelligence() {
  const [searchTerm, setSearchTerm] = useState('');
  const [pendingFilters, setPendingFilters] = useState({
    house: '',
    state: '',
    party: '',
  });
  const [appliedFilters, setAppliedFilters] = useState({
    house: '',
    state: '',
    party: '',
  });
  const [isDirty, setIsDirty] = useState(false);

  const filterConfig = [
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
      key: 'state',
      label: 'State',
      placeholder: 'All States (28 States)',
      options: [
        { label: 'All States', value: '' },
        ...uniqueStates.map((st) => ({ label: st, value: st })),
      ],
    },
    {
      key: 'party',
      label: 'Party',
      placeholder: 'All Political Parties',
      options: [
        { label: 'All Parties', value: '' },
        ...uniqueParties.map((p) => ({ label: p, value: p })),
      ],
    },
  ];

  const handleFilterChange = (key, val) => {
    setPendingFilters((prev) => {
      const next = { ...prev, [key]: val };
      setIsDirty(true);
      return next;
    });
  };

  const handleApplyFilters = () => {
    setAppliedFilters({ ...pendingFilters });
    setIsDirty(false);
  };

  const handleClearFilters = () => {
    const reset = { house: '', state: '', party: '' };
    setPendingFilters(reset);
    setAppliedFilters(reset);
    setIsDirty(false);
  };

  const handleRemoveChip = (key) => {
    setPendingFilters((prev) => ({ ...prev, [key]: '' }));
    setAppliedFilters((prev) => ({ ...prev, [key]: '' }));
  };

  const filteredMPs = useMemo(() => {
    return masterMpsData.filter((mp) => {
      const term = searchTerm.toLowerCase();
      const matchesSearch =
        !term ||
        mp.name.toLowerCase().includes(term) ||
        mp.constituency.toLowerCase().includes(term) ||
        mp.state.toLowerCase().includes(term);

      const matchesHouse = !appliedFilters.house || mp.house === appliedFilters.house;
      const matchesState = !appliedFilters.state || mp.state === appliedFilters.state;
      const matchesParty = !appliedFilters.party || mp.party === appliedFilters.party;

      return matchesSearch && matchesHouse && matchesState && matchesParty;
    });
  }, [searchTerm, appliedFilters]);

  return (
    <div className="page-container mp-directory-layout">
      <PageHeader
        title="MP INTELLIGENCE DIRECTORY"
        subtitle={`Comparative surveillance directory of ${masterMpsData.length} Parliament Members across Lok Sabha & Rajya Sabha.`}
        actions={
          <ExportButton
            data={filteredMPs}
            filename={`mplads-mps-intelligence-${appliedFilters.state || 'national'}`}
            activeFilters={appliedFilters}
          />
        }
      />

      <div className="mp-controls">
        <div className="mp-search-row">
          <SearchBar
            placeholder="Search 60+ MPs by Name, Constituency, or State..."
            onSearch={setSearchTerm}
          />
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

      <div className="mp-count-summary-bar">
        <span>
          Showing <strong>{filteredMPs.length}</strong> of {masterMpsData.length} Parliament Members
        </span>
      </div>

      {filteredMPs.length > 0 ? (
        <div className="mp-grid">
          {filteredMPs.map((mp) => (
            <Link to={`/mp/${mp.id}`} key={mp.id} className="mp-card">
              <div className="mp-card-header">
                <div className="mp-avatar">{mp.avatar}</div>
                <div className="mp-info">
                  <div className="mp-name-row">
                    <span className="mp-name">{mp.name}</span>
                    <span className={`perf-badge ${mp.performanceScore > 90 ? 'high' : 'med'}`}>
                      {mp.performanceScore}/100
                    </span>
                  </div>
                  <div className="mp-constituency">
                    {mp.constituency} • {mp.state} ({mp.party})
                  </div>
                  <div className="mp-house-tag">{mp.house} • {mp.term}</div>
                </div>
              </div>

              <div className="mp-stats">
                <div className="mp-stat-box">
                  <div className="mp-stat-label">Allocated</div>
                  <div className="mp-stat-value">₹{mp.allocated} Cr</div>
                </div>
                <div className="mp-stat-box">
                  <div className="mp-stat-label">Spent</div>
                  <div className="mp-stat-value text-cyan">₹{mp.expenditure} Cr</div>
                </div>
                <div className="mp-stat-box">
                  <div className="mp-stat-label">Completed</div>
                  <div className="mp-stat-value text-safe">{mp.completedWorks} Works</div>
                </div>
              </div>

              <div className="mp-progress-row">
                <div className="mp-progress-label">
                  <span>Fund Utilization</span>
                  <span className="util-val">{mp.utilization}%</span>
                </div>
                <div className="mp-progress-bar">
                  <div
                    className="mp-progress-fill"
                    style={{
                      width: `${Math.min(mp.utilization, 100)}%`,
                      background:
                        mp.utilization > 85
                          ? 'var(--status-safe)'
                          : mp.utilization > 70
                          ? 'var(--cyan)'
                          : 'var(--status-warning)',
                    }}
                  />
                </div>
              </div>

              <div className="mp-card-footer">
                <span className="mp-pending-tag">{mp.pendingWorks} Works Pending</span>
                <span className="mp-inspect-link">View Full Dossier →</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No Parliament Members Matching Filter"
          description="Try resetting state, party, or keyword filters."
          onAction={handleClearFilters}
          actionLabel="Clear All Filters"
        />
      )}
    </div>
  );
}
