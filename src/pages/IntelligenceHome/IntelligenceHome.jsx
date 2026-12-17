import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Shield,
  Zap,
  Sparkles,
  RefreshCw,
  Sliders,
  ChevronDown
} from 'lucide-react';
import PageHeader from '../../components/PageHeader/PageHeader';
import NationalAnalysisModal from '../../components/NationalAnalysisModal/NationalAnalysisModal';
import { useApp } from '../../context/AppContext';
import { ROLES, roleDefinitions } from '../../utils/rbacEngine';

// Authority Dashboards
import MinistryCommandCenter from './authorityViews/MinistryCommandCenter';
import StateNodalDashboard from './authorityViews/StateNodalDashboard';
import DistrictAuthorityDashboard from './authorityViews/DistrictAuthorityDashboard';
import MPConstituencyDashboard from './authorityViews/MPConstituencyDashboard';
import AuditorDashboard from './authorityViews/AuditorDashboard';
import ImplementingAgencyDashboard from './authorityViews/ImplementingAgencyDashboard';
import SystemAdminDashboard from './authorityViews/SystemAdminDashboard';

import './authorityViews/AuthorityViews.css';
import './IntelligenceHome.css';

export default function IntelligenceHome() {
  const navigate = useNavigate();
  const { currentRoleKey, currentRole, switchRole } = useApp();
  const [isNationalModalOpen, setIsNationalModalOpen] = useState(false);
  const [showDemoRoleBar, setShowDemoRoleBar] = useState(true);

  // Render matching Authority Dashboard based on active role
  const renderRoleDashboard = () => {
    switch (currentRoleKey) {
      case ROLES.MINISTRY:
        return <MinistryCommandCenter />;
      case ROLES.STATE_NODAL_AUTHORITY:
        return <StateNodalDashboard />;
      case ROLES.DISTRICT_AUTHORITY:
        return <DistrictAuthorityDashboard />;
      case ROLES.MEMBER_OF_PARLIAMENT:
        return <MPConstituencyDashboard />;
      case ROLES.AUDITOR:
        return <AuditorDashboard />;
      case ROLES.IMPLEMENTING_AGENCY:
        return <ImplementingAgencyDashboard />;
      case ROLES.SYSTEM_ADMIN:
        return <SystemAdminDashboard />;
      default:
        return <MinistryCommandCenter />;
    }
  };

  return (
    <div className="page-container home-dashboard">
      <NationalAnalysisModal
        isOpen={isNationalModalOpen}
        onClose={() => setIsNationalModalOpen(false)}
      />

      {/* Demo Role Switcher Quick Bar */}
      {showDemoRoleBar && (
        <div className="demo-role-quick-bar">
          <div className="quick-bar-left">
            <span className="demo-live-badge">DEMO MODE</span>
            <span className="quick-bar-label">
              Active Persona: <strong>{currentRole?.name}</strong> ({currentRole?.shortTitle})
            </span>
          </div>
          <div className="quick-bar-roles-scroll">
            {Object.entries(roleDefinitions).map(([key, r]) => (
              <button
                key={key}
                className={`quick-role-btn ${currentRoleKey === key ? 'active' : ''}`}
                style={{
                  borderColor: currentRoleKey === key ? r.badgeColor : 'rgba(255,255,255,0.1)',
                  background: currentRoleKey === key ? `${r.badgeColor}25` : 'transparent'
                }}
                onClick={() => switchRole(key)}
                title={r.description}
              >
                <span className="role-dot" style={{ background: r.badgeColor }} />
                {r.shortTitle}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Dynamic Role-Based Authority Dashboard */}
      <div className="authority-dashboard-content">
        {renderRoleDashboard()}
      </div>
    </div>
  );
}
