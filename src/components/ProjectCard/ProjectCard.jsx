import { motion } from 'framer-motion';
import { MapPin, User, ExternalLink, Calendar, DollarSign, Activity } from 'lucide-react';
import RiskBadge from '../RiskBadge/RiskBadge';
import './ProjectCard.css';

export default function ProjectCard({ project, delay = 0, onClick }) {
  const statusClass = (project.status || 'Ongoing').toLowerCase().replace(/\s+/g, '-');
  const riskLevel = project.riskLevel ? project.riskLevel.toLowerCase() : (project.riskScore > 70 ? 'critical' : project.riskScore > 40 ? 'high' : 'safe');

  return (
    <motion.div
      className={`project-card status-${statusClass}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onClick?.(project)}
      whileHover={{ y: -3 }}
    >
      <div className="project-card-header">
        <div>
          <div className="project-card-id">{project.id}</div>
          <div className="project-card-name">{project.name}</div>
        </div>
        <RiskBadge
          level={riskLevel}
          label={`${project.status || 'Active'} (${project.riskScore || 25}/100)`}
          size="sm"
        />
      </div>

      <div className="project-card-meta">
        <span className="project-card-meta-item">
          <MapPin size={12} />
          {project.district}, {project.state}
        </span>
        <span className="project-card-meta-item">
          <User size={12} />
          {project.mpName || project.mp || 'MPLADS Representative'}
        </span>
        {project.expectedCompletionDate && (
          <span className="project-card-meta-item">
            <Calendar size={12} />
            Due: {project.expectedCompletionDate}
          </span>
        )}
      </div>

      <div className="project-card-financials">
        <div className="project-card-financial">
          <div className="project-card-financial-label">Sanctioned</div>
          <div className="project-card-financial-value">
            ₹{project.sanctionAmount || project.allocatedCr} L
          </div>
        </div>
        <div className="project-card-financial">
          <div className="project-card-financial-label">Expenditure</div>
          <div className="project-card-financial-value text-cyan">
            ₹{project.expenditure || project.spentCr} L
          </div>
        </div>
        <div className="project-card-financial">
          <div className="project-card-financial-label">Utilization</div>
          <div className="project-card-financial-value text-safe">
            {project.fundUtilization || project.utilization}%
          </div>
        </div>
      </div>

      <div className="project-card-progress">
        <div className="project-card-progress-header">
          <span className="project-card-progress-label">Physical Progress</span>
          <span className="project-card-progress-value">{project.progress}%</span>
        </div>
        <div className="project-card-progress-bar">
          <motion.div
            className="project-card-progress-fill"
            initial={{ width: 0 }}
            animate={{ width: `${project.progress}%` }}
            transition={{ duration: 1.2, delay: delay + 0.3, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </div>

      <div className="project-card-footer">
        <span className="project-card-meta-item" style={{ fontSize: 'var(--text-2xs)' }}>
          {project.category}
        </span>
        <button className="project-card-btn" onClick={(e) => { e.stopPropagation(); onClick?.(project); }}>
          Inspect Profile <ExternalLink size={12} />
        </button>
      </div>
    </motion.div>
  );
}
