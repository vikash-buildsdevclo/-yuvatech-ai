import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Cpu,
  Bell,
  Menu,
  X,
  User,
  Settings,
  Shield,
  Activity,
  LogOut,
  ChevronDown,
  LayoutDashboard,
  FolderKanban,
  Map,
  Users,
  GitCompare,
  BrainCircuit,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Bot,
  FileSpreadsheet,
  Database,
  Sparkles,
  Search,
  AlertTriangle,
  FileText,
  History,
  Camera,
  HardHat,
  Wallet,
  Share2,
  Globe,
  Key
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import SearchBar from '../SearchBar/SearchBar';
import ProfileModal from '../ProfileModal/ProfileModal';
import NotificationDrawer from '../NotificationDrawer/NotificationDrawer';
import AISystemModal from '../AISystemModal/AISystemModal';
import { initialNotifications } from '../../data/notificationsData';
import { isRouteAllowedForRole } from '../../utils/rbacEngine';
import './Navbar.css';

export const navLinks = [
  { path: '/', label: 'Overview', icon: LayoutDashboard },
  { path: '/projects', label: 'Find Projects', icon: FolderKanban },
  { path: '/geo-map', label: 'Geo Map', icon: Map, badge: 'GIS' },
  { path: '/states', label: 'Browse States', icon: Map },
  { path: '/mp-intelligence', label: 'MP Intelligence', icon: Users },
  { path: '/vendor-intelligence', label: 'Vendor Intelligence', icon: HardHat, badge: 'Vendors' },
  { path: '/fund-intelligence', label: 'Fund Flow & Trends', icon: Wallet, badge: 'Flow' },
  { path: '/fraud-network', label: 'Fraud Network Graph', icon: Share2, badge: 'Graph' },
  { path: '/complaints', label: 'Complaint Center', icon: ShieldAlert, badge: 'New' },
  { path: '/compare', label: 'Compare', icon: GitCompare },
  { path: '/risk-lab', label: 'AI Risk Lab', icon: BrainCircuit, badge: 'AI' },
  { path: '/fraud-radar', label: 'Fraud Detection', icon: ShieldAlert, badge: 'Radar' },
  { path: '/futurecast', label: 'Project Futurecast', icon: TrendingUp },
  { path: '/compliance-center', label: 'Compliance Center', icon: ShieldCheck, badge: 'Auto' },
  { path: '/asset-verification', label: 'Asset Verification', icon: Camera, badge: 'GPS' },
  { path: '/early-warning', label: 'Early Warning System', icon: AlertTriangle, badge: 'Alert' },
  { path: '/case-management', label: 'Case Management', icon: FileText, badge: 'Cases' },
  { path: '/audit-trail', label: 'Audit Trail', icon: History, badge: 'Audit' },
  { path: '/compliance', label: 'Statutory Verification', icon: ShieldCheck },
  { path: '/reports', label: 'Audit Center', icon: FileSpreadsheet },
  { path: '/data-hub', label: 'Data Hub', icon: Database },
  { path: '/public-transparency', label: 'Public Portal', icon: Globe, badge: 'Citizen' },
  { path: '/copilot', label: 'AI Copilot', icon: Bot, isHighlight: true },
];

export default function Navbar() {
  const location = useLocation();
  const { currentRoleKey, currentRole } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationDrawerOpen, setNotificationDrawerOpen] = useState(false);
  const [aiSystemModalOpen, setAiSystemModalOpen] = useState(false);
  const [profileModalState, setProfileModalState] = useState({ isOpen: false, tab: 'profile' });

  // Filter Nav links dynamically based on active role permissions
  const visibleNavLinks = navLinks.filter((item) => isRouteAllowedForRole(item.path, currentRoleKey));

  // Unread badge count
  const unreadCount = initialNotifications.filter((n) => !n.read).length;

  const openProfileModalWithTab = (tab) => {
    setProfileDropdownOpen(false);
    setProfileModalState({ isOpen: true, tab });
  };

  return (
    <>
      <header className="navbar-wrapper">
        <nav className="navbar-container">
          {/* Brand Logo */}
          <div className="navbar-brand-section">
            <Link to="/" className="navbar-brand" onClick={() => setMobileMenuOpen(false)}>
              <div className="navbar-logo-icon">
                <Cpu size={20} />
                <span className="logo-pulse-ring" />
              </div>
              <div className="navbar-brand-text">
                <div className="brand-title-row">
                  <span className="brand-title">YUVATECH-AI</span>
                  <span className="brand-tag">MPLADS</span>
                </div>
                <span className="brand-sub">{currentRole?.shortTitle || 'MoSPI Monitoring & AI Risk Engine'}</span>
              </div>
            </Link>
          </div>

          {/* Desktop Search */}
          <div className="navbar-search-wrapper">
            <SearchBar />
          </div>

          {/* Right Action Icons & Controls */}
          <div className="navbar-actions-section">
            {/* AI Online Status Interactive Pill */}
            <button
              className="navbar-ai-status-pill"
              onClick={() => setAiSystemModalOpen(true)}
              title="Click to view AI Engine Telemetry & Active Models"
              aria-label="AI Engine Status"
            >
              <div className="ai-status-dot-container">
                <span className="ai-status-dot" />
                <span className="ai-status-ping" />
              </div>
              <div className="ai-status-text">
                <span className="ai-status-label">AI Engine</span>
                <span className="ai-status-state">ONLINE</span>
              </div>
              <Sparkles size={13} className="ai-sparkle-icon" />
            </button>

            {/* Notification Bell */}
            <button
              className="navbar-icon-btn notif-btn"
              onClick={() => setNotificationDrawerOpen(true)}
              title="Early Warning Alerts & Feed"
              aria-label="Notifications"
            >
              <Bell size={19} />
              {unreadCount > 0 && <span className="navbar-badge-dot">{unreadCount}</span>}
            </button>

            {/* Profile Avatar & Interactive Dropdown */}
            <div className="profile-dropdown-wrapper">
              <button
                className={`navbar-profile-btn ${profileDropdownOpen ? 'active' : ''}`}
                onClick={() => setProfileDropdownOpen((prev) => !prev)}
                title={`${currentRole.userName} (${currentRole.userRole}) — Click for options`}
                aria-expanded={profileDropdownOpen}
                aria-label="User Profile and Role Menu"
              >
                <div className="navbar-avatar" style={{ background: currentRole.badgeColor || '#6366f1' }}>
                  <span>{currentRole.userInitials}</span>
                  <span className="avatar-online-badge" />
                </div>
              </button>

              {/* Profile Dropdown Menu */}
              <AnimatePresence>
                {profileDropdownOpen && (
                  <>
                    <div
                      className="dropdown-backdrop"
                      onClick={() => setProfileDropdownOpen(false)}
                    />
                    <motion.div
                      className="profile-dropdown-menu"
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.18 }}
                    >
                      {/* Dropdown Header */}
                      <div className="dropdown-user-header">
                        <div className="dropdown-avatar-large" style={{ background: currentRole.badgeColor || '#6366f1' }}>
                          {currentRole.userInitials}
                        </div>
                        <div className="dropdown-user-meta">
                          <h4 className="dropdown-user-name">{currentRole.userName}</h4>
                          <p className="dropdown-user-role">{currentRole.userRole}</p>
                          <span className="dropdown-dept-tag">{currentRole.department}</span>
                        </div>
                      </div>

                      <div className="dropdown-divider" />

                      {/* Dropdown Options */}
                      <div className="dropdown-options">
                        <button
                          className="dropdown-item"
                          onClick={() => openProfileModalWithTab('roles')}
                          style={{ background: 'rgba(99, 102, 241, 0.15)', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: '8px', marginBottom: '4px' }}
                        >
                          <Shield size={16} color="#818cf8" />
                          <div className="dropdown-item-text">
                            <span style={{ color: '#c7d2fe', fontWeight: 600 }}>Demo Role Switcher</span>
                            <small>Switch Authority Persona (Demo Mode)</small>
                          </div>
                        </button>

                        <button
                          className="dropdown-item"
                          onClick={() => openProfileModalWithTab('profile')}
                        >
                          <User size={16} />
                          <div className="dropdown-item-text">
                            <span>My Profile</span>
                            <small>Credentials & Authority Scope</small>
                          </div>
                        </button>

                        <button
                          className="dropdown-item"
                          onClick={() => openProfileModalWithTab('settings')}
                        >
                          <Settings size={16} />
                          <div className="dropdown-item-text">
                            <span>Account Settings</span>
                            <small>Telemetry & Alert Thresholds</small>
                          </div>
                        </button>

                        <button
                          className="dropdown-item"
                          onClick={() => openProfileModalWithTab('security')}
                        >
                          <Key size={16} />
                          <div className="dropdown-item-text">
                            <span>Security & Keys</span>
                            <small>2FA & API Tokens</small>
                          </div>
                        </button>

                        <button
                          className="dropdown-item"
                          onClick={() => openProfileModalWithTab('activity')}
                        >
                          <Activity size={16} />
                          <div className="dropdown-item-text">
                            <span>Audit Activity</span>
                            <small>Tamper-Evident Action Log</small>
                          </div>
                        </button>

                        <div className="dropdown-divider" />

                        <button
                          className="dropdown-item logout-item"
                          onClick={() => openProfileModalWithTab('logout')}
                        >
                          <LogOut size={16} />
                          <div className="dropdown-item-text">
                            <span>Logout</span>
                            <small>End secure session</small>
                          </div>
                        </button>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              className="navbar-hamburger-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>

        {/* Primary Desktop Top Navigation Bar (Filtered dynamically by Active Role) */}
        <div className="navbar-navigation-bar">
          <div className="nav-links-scroll-container">
            {visibleNavLinks.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `nav-bar-link ${isActive ? 'active' : ''} ${item.isHighlight ? 'highlight-link' : ''}`
                  }
                >
                  <Icon size={17} className="nav-link-icon" />
                  <span className="nav-link-text">{item.label}</span>
                  {item.badge && <span className="nav-link-badge">{item.badge}</span>}
                  {isActive && <motion.div layoutId="nav-indicator" className="nav-active-pill" />}
                </NavLink>
              );
            })}
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              className="mobile-drawer-menu"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mobile-drawer-header">
                <div className="navbar-logo-icon">
                  <Cpu size={20} />
                </div>
                <div className="mobile-header-title">
                  <h4>YUVATECH-AI</h4>
                  <span>MPLADS Accountability Hub</span>
                </div>
                <button
                  className="mobile-close-btn"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mobile-search-section">
                <SearchBar />
              </div>

              <div className="mobile-nav-list">
                {navLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `mobile-nav-item ${isActive ? 'active' : ''} ${item.isHighlight ? 'highlight' : ''}`
                      }
                    >
                      <Icon size={18} />
                      <span className="mobile-item-label">{item.label}</span>
                      {item.badge && <span className="mobile-item-badge">{item.badge}</span>}
                    </NavLink>
                  );
                })}
              </div>

              <div className="mobile-drawer-footer">
                <button
                  className="mobile-status-bar"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAiSystemModalOpen(true);
                  }}
                >
                  <div className="ai-status-dot-container">
                    <span className="ai-status-dot" />
                  </div>
                  <span>AI Engine Telemetry: ONLINE</span>
                  <Sparkles size={14} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Modals & Drawers */}
      <ProfileModal
        isOpen={profileModalState.isOpen}
        onClose={() => setProfileModalState({ isOpen: false, tab: 'profile' })}
        activeTab={profileModalState.tab}
      />

      <NotificationDrawer
        isOpen={notificationDrawerOpen}
        onClose={() => setNotificationDrawerOpen(false)}
      />

      <AISystemModal
        isOpen={aiSystemModalOpen}
        onClose={() => setAiSystemModalOpen(false)}
      />
    </>
  );
}
