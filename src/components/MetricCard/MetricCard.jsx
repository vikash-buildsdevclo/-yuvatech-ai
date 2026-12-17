import React from 'react';
import { motion } from 'framer-motion';
import './MetricCard.css';

export default function MetricCard({
  icon: Icon,
  label,
  value,
  trend,
  trendValue,
  accent = 'purple',
  delay = 0,
}) {
  return (
    <motion.div
      className={`metric-card metric-accent-${accent}`}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
    >
      <div className="metric-header">
        <span className="metric-label">{label}</span>
        {Icon && (
          <div className="metric-icon-box">
            <Icon size={18} />
          </div>
        )}
      </div>
      <div className="metric-value">{value}</div>
      {trendValue && (
        <div className={`metric-trend ${trend === 'down' ? 'trend-down' : 'trend-up'}`}>
          <span>{trendValue}</span>
        </div>
      )}
    </motion.div>
  );
}
