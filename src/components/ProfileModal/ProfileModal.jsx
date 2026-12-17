import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Shield,
  Settings,
  Activity,
  LogOut,
  ChevronRight,
  CheckCircle,
  Key,
  Smartphone,
  FileText,
  Clock,
  ExternalLink,
  Lock,
  Building,
  Award,
  Database
} from 'lucide-react';
import Modal from '../Modal/Modal';
import { useApp } from '../../context/AppContext';
import './ProfileModal.css';

export default function ProfileModal({ isOpen, onClose, activeTab = 'profile' }) {
  const [currentTab, setCurrentTab] = useState(activeTab);

  useEffect(() => {
    if (activeTab) {
      setCurrentTab(activeTab);
    }
  }, [activeTab, isOpen]);
  const [copiedKey, setCopiedKey] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [realtimeTelemetry, setRealtimeTelemetry] = useState(true);
  const [autoRunRisk, setAutoRunRisk] = useState(true);
  const { addToast, currentRoleKey, currentRole, switchRole, ROLES, roleDefinitions } = useApp();

  const handleCopyApiKey = () => {
    setCopiedKey(true);
    addToast({
      title: 'API Key Copied',
      message: 'Cryptographic API Key copied to clipboard.',
      type: 'success'
    });
    setTimeout(() => setCopiedKey(false), 2500);
  };

  const handleSaveSettings = () => {
    addToast({
      title: 'Settings Saved',
      message: 'Your administrator preferences have been updated successfully.',
      type: 'success'
    });
    onClose();
  };

  const handleLogoutConfirm = () => {
    addToast({
      title: 'Session Terminated',
      message: `${currentRole.userName} logged out securely.`,
      type: 'info'
    });
    onClose();
  };

  const menuItems = [
    { id: 'profile', label: 'My Profile', icon: User, desc: 'Administrative identity & credentials' },
    { id: 'roles', label: 'Demo Role Switcher', icon: Shield, desc: 'Switch persona & authority level (Demo Mode)', badge: 'Demo' },
    { id: 'settings', label: 'Account Settings', icon: Settings, desc: 'Thresholds, alert & display config' },
    { id: 'security', label: 'Security & Keys', icon: Key, desc: '2FA, session guards & API access' },
    { id: 'activity', label: 'Activity Logs', icon: Activity, desc: 'Audit trail of administrative actions' },
    { id: 'logout', label: 'Sign Out', icon: LogOut, desc: 'Terminate current security session' },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`${currentRole.shortTitle} — Executive Suite`}
      size="lg"
    >
      <div className="profile-modal-container">
        {/* Left Sidebar inside Modal */}
        <div className="profile-modal-nav">
          <div className="profile-mini-header">
            <div className="profile-avatar-large">
              <div className="avatar-initials">{currentRole.userInitials}</div>
              <span className="avatar-online-dot" />
            </div>
            <div className="profile-mini-info">
              <h4>{currentRole.userName}</h4>
              <p>{currentRole.userRole}</p>
              <span className="profile-tier-badge" style={{ backgroundColor: `${currentRole.badgeColor}25`, color: currentRole.badgeColor, border: `1px solid ${currentRole.badgeColor}40` }}>
                {currentRole.tier}
              </span>
            </div>
          </div>

          <div className="profile-nav-list">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  className={`profile-nav-btn ${isActive ? 'active' : ''} ${item.id === 'logout' ? 'logout-btn' : ''}`}
                  onClick={() => setCurrentTab(item.id)}
                >
                  <Icon size={18} className="profile-nav-icon" />
                  <div className="profile-nav-text">
                    <span className="nav-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {item.label}
                      {item.badge && <span style={{ fontSize: '0.65rem', background: '#6366f1', color: '#fff', padding: '1px 5px', borderRadius: '4px' }}>{item.badge}</span>}
                    </span>
                    <span className="nav-desc">{item.desc}</span>
                  </div>
                  <ChevronRight size={14} className="profile-nav-arrow" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Content Area */}
        <div className="profile-modal-content">
          <AnimatePresence mode="wait">
            {currentTab === 'roles' && (
              <motion.div
                key="roles"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="profile-pane"
              >
                <div className="pane-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <h3 style={{ margin: 0 }}>Demonstration Role Switcher</h3>
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, background: '#ef4444', color: '#fff', padding: '2px 8px', borderRadius: '9999px' }}>
                      DEMO MODE
                    </span>
                  </div>
                  <p>Switch between government authority tiers to experience adaptive dashboards, dynamic RBAC navigation, and restricted data visibility.</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {Object.keys(roleDefinitions).map((roleKey) => {
                    const r = roleDefinitions[roleKey];
                    const isSelected = currentRoleKey === roleKey;
                    return (
                      <div
                        key={roleKey}
                        onClick={() => switchRole(roleKey)}
                        style={{
                          background: isSelected ? 'rgba(99, 102, 241, 0.15)' : 'rgba(15, 23, 42, 0.6)',
                          border: isSelected ? `2px solid ${r.badgeColor || '#6366f1'}` : '1px solid rgba(255, 255, 255, 0.08)',
                          borderRadius: '10px',
                          padding: '14px 16px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                          transition: 'all 0.2s ease'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                          <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '10px',
                            background: isSelected ? r.badgeColor : 'rgba(255,255,255,0.08)',
                            color: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: '0.9rem'
                          }}>
                            {r.userInitials}
                          </div>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <strong style={{ color: '#f8fafc', fontSize: '0.9rem' }}>{r.name}</strong>
                              <span style={{ fontSize: '0.65rem', color: r.badgeColor, background: `${r.badgeColor}20`, padding: '1px 6px', borderRadius: '4px', fontWeight: 600 }}>
                                {r.badge}
                              </span>
                            </div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                              Persona: <strong>{r.userName}</strong> ({r.userRole})
                            </div>
                            <div style={{ fontSize: '0.7rem', color: '#cbd5e1', marginTop: '2px' }}>
                              Jurisdiction: {r.dataScope}
                            </div>
                          </div>
                        </div>

                        {isSelected ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#34d399', fontWeight: 600, fontSize: '0.8rem' }}>
                            <CheckCircle size={16} /> Active Persona
                          </div>
                        ) : (
                          <button
                            className="btn btn-xs btn-secondary"
                            onClick={(e) => {
                              e.stopPropagation();
                              switchRole(roleKey);
                            }}
                          >
                            Switch Role
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {currentTab === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="profile-pane"
              >
                <div className="pane-header">
                  <h3>Active Profile & Clearance</h3>
                  <p>Authorized under Government of India Statutory Information Systems</p>
                </div>

                <div className="profile-grid">
                  <div className="profile-card">
                    <span className="card-label">Official Persona</span>
                    <span className="card-value">{currentRole.userName}</span>
                  </div>
                  <div className="profile-card">
                    <span className="card-label">Designation / Role</span>
                    <span className="card-value">{currentRole.userRole}</span>
                  </div>
                  <div className="profile-card">
                    <span className="card-label">Department / Ministry</span>
                    <span className="card-value">{currentRole.department}</span>
                  </div>
                  <div className="profile-card">
                    <span className="card-label">Official Email</span>
                    <span className="card-value">official.access@nic.in</span>
                  </div>
                  <div className="profile-card">
                    <span className="card-label">Jurisdictional Data Scope</span>
                    <span className="card-value">{currentRole.dataScope}</span>
                  </div>
                  <div className="profile-card">
                    <span className="card-label">Authorization Level</span>
                    <span className="card-value tag-purple">{currentRole.tier}</span>
                  </div>
                </div>

                <div className="profile-stats-row">
                  <div className="stat-box">
                    <Building size={16} />
                    <div>
                      <span className="stat-number">{currentRole.permissions.canViewAllStates ? '28 States' : 'Jurisdiction'}</span>
                      <span className="stat-caption">Administrative Oversight</span>
                    </div>
                  </div>
                  <div className="stat-box">
                    <Award size={16} />
                    <div>
                      <span className="stat-number">{currentRoleKey === ROLES.MEMBER_OF_PARLIAMENT ? '₹25.0 Cr' : '₹3,920 Cr'}</span>
                      <span className="stat-caption">Portfolio Scope</span>
                    </div>
                  </div>
                  <div className="stat-box">
                    <Database size={16} />
                    <div>
                      <span className="stat-number">{currentRole.allowedRoutes.length} Modules</span>
                      <span className="stat-caption">Cleared Access</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {currentTab === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="profile-pane"
              >
                <div className="pane-header">
                  <h3>Account & Telemetry Settings</h3>
                  <p>Configure dashboard alert feeds, AI risk threshold alerts and notification rules.</p>
                </div>

                <div className="settings-list">
                  <div className="setting-item">
                    <div className="setting-info">
                      <span className="setting-title">Early Warning Anomaly Notifications</span>
                      <span className="setting-desc">Push instant notifications when cost or contractor risk score exceeds 85/100</span>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={autoRunRisk}
                        onChange={(e) => setAutoRunRisk(e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <span className="setting-title">Live AI Telemetry Stream</span>
                      <span className="setting-desc">Display active heartbeat and neural processing metrics in the top navigation bar</span>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={realtimeTelemetry}
                        onChange={(e) => setRealtimeTelemetry(e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <span className="setting-title">Daily Digest Email</span>
                      <span className="setting-desc">Send automated morning PDF summary of flagged constituency red-flags</span>
                    </div>
                    <label className="toggle-switch">
                      <input
                        type="checkbox"
                        checked={emailAlerts}
                        onChange={(e) => setEmailAlerts(e.target.checked)}
                      />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <span className="setting-title">Default Anomaly Confidence Sensitivity</span>
                      <span className="setting-desc">Strict mode (95%+) flags borderline duplicate tenders</span>
                    </div>
                    <select className="select-input" defaultValue="high">
                      <option value="high">High Precision (95% Confidence)</option>
                      <option value="balanced">Balanced (85% Confidence)</option>
                      <option value="sensitive">High Sensitivity (70% Confidence)</option>
                    </select>
                  </div>
                </div>

                <div className="pane-actions">
                  <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
                  <button className="btn btn-primary" onClick={handleSaveSettings}>Save Changes</button>
                </div>
              </motion.div>
            )}

            {currentTab === 'security' && (
              <motion.div
                key="security"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="profile-pane"
              >
                <div className="pane-header">
                  <h3>Security, Audit & API Credentials</h3>
                  <p>Enterprise grade cryptographic protection for national public fund analytics.</p>
                </div>

                <div className="security-cards">
                  <div className="security-card">
                    <div className="security-card-header">
                      <Smartphone size={20} className="icon-purple" />
                      <div>
                        <h4>Two-Factor Authentication (2FA)</h4>
                        <p>Hardware token / Authenticator app mandatory for Level 5 administrators</p>
                      </div>
                      <span className="tag tag-safe">Active</span>
                    </div>
                    <div className="security-card-body">
                      <span>Method: YubiKey 5 FIPS + Google Authenticator</span>
                      <button className="btn btn-sm btn-secondary" onClick={() => addToast({ title: '2FA Token', message: 'Security token re-verified.', type: 'success' })}>
                        Reconfigure 2FA
                      </button>
                    </div>
                  </div>

                  <div className="security-card">
                    <div className="security-card-header">
                      <Key size={20} className="icon-cyan" />
                      <div>
                        <h4>Intelligence Core API Key</h4>
                        <p>Used for programmatic access to Anomaly Radar and Futurecast endpoints</p>
                      </div>
                    </div>
                    <div className="api-key-box">
                      <code>mplads_live_sec_99a8f27301cde92a8310084f</code>
                      <button className="btn btn-sm btn-primary" onClick={handleCopyApiKey}>
                        {copiedKey ? 'Copied!' : 'Copy Key'}
                      </button>
                    </div>
                  </div>

                  <div className="security-card">
                    <div className="security-card-header">
                      <Lock size={20} className="icon-warning" />
                      <div>
                        <h4>Session Timeout Policy</h4>
                        <p>Automatic security logout occurs after 30 minutes of administrative inactivity</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {currentTab === 'activity' && (
              <motion.div
                key="activity"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="profile-pane"
              >
                <div className="pane-header">
                  <h3>Administrative Activity Trail</h3>
                  <p>Immutable tamper-evident record of actions performed during this session.</p>
                </div>

                <div className="activity-timeline">
                  <div className="activity-item">
                    <div className="activity-dot" />
                    <div className="activity-content">
                      <div className="activity-top">
                        <span className="activity-action">Executed National Anomaly Scan</span>
                        <span className="activity-time">8 mins ago</span>
                      </div>
                      <p className="activity-detail">Scanned 248,392 records across 28 states. Isolated 47 high-risk projects.</p>
                    </div>
                  </div>

                  <div className="activity-item">
                    <div className="activity-dot" />
                    <div className="activity-content">
                      <div className="activity-top">
                        <span className="activity-action">Exported Audit Dossier</span>
                        <span className="activity-time">45 mins ago</span>
                      </div>
                      <p className="activity-detail">Generated PDF report with cryptographic checksum for Varanasi district works.</p>
                    </div>
                  </div>

                  <div className="activity-item">
                    <div className="activity-dot" />
                    <div className="activity-content">
                      <div className="activity-top">
                        <span className="activity-action">Flagged Duplicate Contractor Tender</span>
                        <span className="activity-time">2 hours ago</span>
                      </div>
                      <p className="activity-detail">Sent alert to Karnataka State Nodal Agency for contract #KA-2025-88.</p>
                    </div>
                  </div>

                  <div className="activity-item">
                    <div className="activity-dot" />
                    <div className="activity-content">
                      <div className="activity-top">
                        <span className="activity-action">Signed in from New Delhi HQ</span>
                        <span className="activity-time">Today, 08:30 AM</span>
                      </div>
                      <p className="activity-detail">IP: 10.24.112.55 via NIC Secure Gateway with 2FA verification.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {currentTab === 'logout' && (
              <motion.div
                key="logout"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="profile-pane logout-pane"
              >
                <div className="logout-box">
                  <div className="logout-icon-wrapper">
                    <LogOut size={32} />
                  </div>
                  <h3>Confirm Administrative Sign Out</h3>
                  <p>
                    Are you sure you want to end your current session? Any unsaved filter queries will be saved to your local cache.
                  </p>
                  <div className="logout-actions">
                    <button className="btn btn-secondary" onClick={() => setCurrentTab('profile')}>
                      Stay Signed In
                    </button>
                    <button className="btn btn-danger" onClick={handleLogoutConfirm}>
                      Yes, Sign Out
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Modal>
  );
}
