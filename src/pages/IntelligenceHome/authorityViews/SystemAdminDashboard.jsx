import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Cpu,
  Server,
  Activity,
  Users,
  Database,
  History,
  Lock,
  RefreshCw,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Layers,
  ChevronRight
} from 'lucide-react';
import MetricCard from '../../../components/MetricCard/MetricCard';
import ChartCard from '../../../components/ChartCard/ChartCard';
import { ROLES, roleDefinitions } from '../../../utils/rbacEngine';
import { useApp } from '../../../context/AppContext';

export default function SystemAdminDashboard() {
  const navigate = useNavigate();
  const { auditLogs, switchRole } = useApp();

  return (
    <div className="system-admin-dashboard">
      {/* Hero Banner */}
      <div className="authority-hero-banner admin-banner">
        <div className="hero-banner-content">
          <div className="banner-badge-row">
            <span className="command-tag admin-tag">
              <Cpu size={14} /> NIC SUPERADMIN (TIER 0)
            </span>
            <span className="data-scope-pill">UNRESTRICTED GLOBAL PLATFORM ROOT</span>
          </div>
          <h2 className="authority-hero-title">NIC PLATFORM ARCHITECTURE & SUPERUSER COMMAND</h2>
          <p className="authority-hero-sub">
            Global RBAC Policy Enforcement, AI Inference Cluster Telemetry, Database Throughput & Full Unrestricted System Oversight.
          </p>
        </div>
        <div className="hero-actions-cluster">
          <button className="btn btn-primary" onClick={() => navigate('/audit-trail')}>
            <History size={16} /> Global Audit Trail
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/data-hub')}>
            <Database size={16} /> Database Hub
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="home-metrics-grid">
        <MetricCard
          icon={Cpu}
          label="AI Inference Latency"
          value="42 ms"
          trend="up"
          trendValue="TensorFlow / PyTorch Online"
          accent="cyan"
          delay={0.1}
        />
        <MetricCard
          icon={Server}
          label="Server Uptime"
          value="99.99%"
          trend="up"
          trendValue="High Availability Clustered"
          accent="safe"
          delay={0.2}
        />
        <MetricCard
          icon={Users}
          label="Authorized Roles"
          value="7 Hierarchy Tiers"
          trend="up"
          trendValue="RBAC Active"
          accent="purple"
          delay={0.3}
        />
        <MetricCard
          icon={Database}
          label="Sanction Records"
          value="48,920"
          trend="up"
          trendValue="PostgreSQL Ledger"
          accent="cyan"
          delay={0.4}
        />
        <MetricCard
          icon={Lock}
          label="Security Interceptions"
          value="0 Breaches"
          trend="up"
          trendValue="TLS 1.3 + RBAC Guard"
          accent="safe"
          delay={0.5}
        />
        <MetricCard
          icon={Activity}
          label="Audit Events"
          value={(auditLogs || []).length + 120}
          trend="up"
          trendValue="Immutable Logs"
          accent="purple"
          delay={0.6}
        />
      </div>

      {/* RBAC Role Matrix & Quick Role Impersonation */}
      <div className="card command-section-card" style={{ marginTop: 'var(--space-4)' }}>
        <div className="card-header-flex">
          <div>
            <h3 className="card-title"><Sliders size={18} color="var(--accent-purple)" /> Role-Based Access Control (RBAC) Governance Matrix</h3>
            <p className="card-subtitle">Active security profiles, data isolation scopes, and instantaneous testing switcher</p>
          </div>
        </div>

        <div className="admin-roles-matrix-grid">
          {Object.entries(roleDefinitions).map(([key, role]) => (
            <div key={key} className="admin-role-tile">
              <div className="role-tile-head">
                <span className="role-tile-badge" style={{ background: `${role.badgeColor}25`, color: role.badgeColor, border: `1px solid ${role.badgeColor}50` }}>
                  {role.badge}
                </span>
                <span className="role-tile-tier">{role.tier}</span>
              </div>
              <h4 className="role-tile-name">{role.name}</h4>
              <p className="role-tile-scope"><strong>Scope:</strong> {role.dataScope}</p>
              <div className="role-tile-perms">
                <span>Allowed Routes: <strong>{role.allowedRoutes.length} Modules</strong></span>
              </div>
              <button
                className="btn btn-sm btn-ghost switch-to-role-btn"
                onClick={() => {
                  switchRole(key);
                  alert(`Switched active session to persona: ${role.shortTitle}`);
                }}
              >
                Impersonate {role.shortTitle} →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
