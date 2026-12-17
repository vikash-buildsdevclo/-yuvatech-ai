import React from 'react';
import { ChevronDown, X, Check, Filter, RotateCcw } from 'lucide-react';
import './FilterPanel.css';

export default function FilterPanel({
  filters = [],
  pendingFilters = {},
  activeFilters = {},
  onChange,
  onApply,
  onClear,
  onRemoveChip,
  isDirty = false,
}) {
  const activeKeys = Object.entries(activeFilters).filter(
    ([_, v]) => v && v !== 'all' && v !== '' && v !== 'Both Houses' && v !== 'All States'
  );

  return (
    <div className="filter-panel-wrapper">
      {/* Dropdown controls & Action buttons */}
      <div className="filter-panel-controls">
        <div className="filter-selects-group">
          {filters.map((filter) => (
            <div key={filter.key} className="filter-group">
              <label className="filter-label">{filter.label}</label>
              <div className="filter-select-wrapper">
                <select
                  className="filter-select"
                  value={pendingFilters[filter.key] !== undefined ? pendingFilters[filter.key] : activeFilters[filter.key] || ''}
                  onChange={(e) => onChange(filter.key, e.target.value)}
                >
                  <option value="">{filter.placeholder || `All ${filter.label}s`}</option>
                  {filter.options.map((opt) => (
                    <option
                      key={typeof opt === 'string' ? opt : opt.value}
                      value={typeof opt === 'string' ? opt : opt.value}
                    >
                      {typeof opt === 'string' ? opt : opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} className="filter-chevron" />
              </div>
            </div>
          ))}
        </div>

        <div className="filter-buttons-group">
          {onApply && (
            <button
              className={`btn btn-primary btn-apply-filters ${isDirty ? 'pulse-apply' : ''}`}
              onClick={onApply}
            >
              <Check size={15} />
              <span>APPLY FILTERS</span>
            </button>
          )}

          {activeKeys.length > 0 && (
            <button className="btn btn-secondary btn-clear-all" onClick={onClear}>
              <RotateCcw size={14} />
              <span>CLEAR ALL FILTERS</span>
            </button>
          )}
        </div>
      </div>

      {/* Active Filter Chips Row */}
      {activeKeys.length > 0 && (
        <div className="active-filters-chips-row">
          <span className="active-filters-label">Active Filters:</span>
          <div className="filter-chips-list">
            {activeKeys.map(([key, value]) => (
              <span key={key} className="filter-chip">
                <span className="chip-text">{value}</span>
                <button
                  className="filter-chip-close"
                  onClick={() => onRemoveChip ? onRemoveChip(key) : onClear()}
                  aria-label={`Remove filter ${value}`}
                >
                  <X size={11} />
                </button>
              </span>
            ))}
          </div>
          <span className="filter-count-badge">{activeKeys.length} Applied</span>
        </div>
      )}
    </div>
  );
}

export function FilterChip({ label, onRemove }) {
  return (
    <span className="filter-chip">
      <span className="chip-text">{label}</span>
      <button className="filter-chip-close" onClick={onRemove} aria-label={`Remove filter ${label}`}>
        <X size={11} />
      </button>
    </span>
  );
}
