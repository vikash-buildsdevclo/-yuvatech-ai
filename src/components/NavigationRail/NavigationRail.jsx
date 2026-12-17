import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Map,
  Users,
  GitCompare,
  BrainCircuit,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Bell,
  Bot,
  FileSpreadsheet,
  Database,
  AlertTriangle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import './NavigationRail.css';

const navItems = [
  { path: '/', label: 'Overview', icon: LayoutDashboard },
  { path: '/projects', label: 'Find Projects', icon: FolderKanban },
  { path: '/states', label: 'State & Districts', icon: Map, badge: 'Phase 5' },
  { path: '/compliance', label: 'Compliance Center', icon: ShieldCheck, badge: 'Phase 5' },
  { path: '/mp-intelligence', label: 'MP Directory', icon: Users },
  { path: '/compare', label: 'Compare MPs', icon: GitCompare },
  { path: '/risk-lab', label: 'AI Risk Lab', icon: BrainCircuit, badge: 'Phase 2' },
  { path: '/fraud-radar', label: 'Fraud Intelligence', icon: ShieldAlert, badge: 'Phase 3' },
  { path: '/futurecast', label: 'Project Futurecast', icon: TrendingUp, badge: 'Phase 4' },
  { path: '/early-warning', label: 'Early Warnings', icon: AlertTriangle, badge: 'Alert' },
  { path: '/notifications', label: 'Notifications', icon: Bell },
  { path: '/copilot', label: 'AI Copilot', icon: Bot },
  { path: '/reports', label: 'Audit Reports', icon: FileSpreadsheet },
  { path: '/data-hub', label: 'Data Hub', icon: Database },
];

export default function NavigationRail() {
  const { isRailExpanded } = useApp();

  return (
    <aside className={`navigation-rail ${isRailExpanded ? 'expanded' : ''}`}>
      <div className="rail-menu">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `rail-item ${isActive ? 'active' : ''}`}
              title={item.label}
            >
              <div className="rail-icon-wrapper">
                <Icon size={20} />
              </div>
              <span className="rail-label">{item.label}</span>
              {item.badge && <span className="rail-badge">{item.badge}</span>}
            </NavLink>
          );
        })}
      </div>
    </aside>
  );
}
