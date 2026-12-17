import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import './SearchBar.css';

export default function SearchBar({ placeholder = 'Search MPLADS...', onSearch, value, defaultValue }) {
  const navigate = useNavigate();

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      const val = e.target.value.trim();
      if (onSearch) {
        onSearch(val);
      } else if (val) {
        navigate(`/projects?search=${encodeURIComponent(val)}`);
      }
    }
  };

  const handleChange = (e) => {
    if (onSearch) {
      onSearch(e.target.value);
    }
  };

  return (
    <div className="global-search-bar-wrapper">
      <Search size={16} className="global-search-icon" />
      <input
        type="text"
        className="global-search-input"
        placeholder={placeholder}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
}
