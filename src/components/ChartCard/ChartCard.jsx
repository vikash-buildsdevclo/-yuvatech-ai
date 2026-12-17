import { motion } from 'framer-motion';
import './ChartCard.css';

export default function ChartCard({ title, subtitle, actions, children, footer, delay = 0 }) {
  return (
    <motion.div
      className="chart-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {(title || actions) && (
        <div className="chart-card-header">
          <div>
            {title && <div className="chart-card-title">{title}</div>}
            {subtitle && <div className="chart-card-subtitle">{subtitle}</div>}
          </div>
          {actions && <div className="chart-card-actions">{actions}</div>}
        </div>
      )}
      <div className="chart-card-body">{children}</div>
      {footer && <div className="chart-card-footer">{footer}</div>}
    </motion.div>
  );
}

export function ChartTabs({ tabs, active, onChange }) {
  return (
    <div className="chart-tabs">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          className={`chart-tab ${active === tab.value ? 'active' : ''}`}
          onClick={() => onChange(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-label">{label}</div>
      {payload.map((entry, idx) => (
        <div key={idx} className="chart-tooltip-item">
          <span className="chart-tooltip-dot" style={{ background: entry.color }} />
          <span>{entry.name}: {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}</span>
        </div>
      ))}
    </div>
  );
}
