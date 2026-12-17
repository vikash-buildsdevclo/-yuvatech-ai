import React from 'react';
import './RiskBadge.css';

export default function RiskBadge({ level = 'medium', label, size = 'sm' }) {
  const normalizedLevel = level.toLowerCase();
  return (
    <span className={`risk-badge risk-badge-${normalizedLevel} risk-badge-${size}`}>
      <span className="risk-badge-dot" />
      {label || normalizedLevel.toUpperCase()}
    </span>
  );
}
