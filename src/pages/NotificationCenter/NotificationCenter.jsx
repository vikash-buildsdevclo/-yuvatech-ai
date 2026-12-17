import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  CheckCheck,
  Trash2,
  Filter,
  Search,
  AlertTriangle,
  TrendingUp,
  Database,
  ShieldAlert,
  ShieldCheck,
  FileSpreadsheet,
  ArrowRight,
  Clock,
  Mail
} from 'lucide-react';
import PageHeader from '../../components/PageHeader/PageHeader';
import { initialNotifications } from '../../data/notificationsData';
import { useApp } from '../../context/AppContext';
import './NotificationCenter.css';

export default function NotificationCenter() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filterType, setFilterType] = useState('all');
  const [filterRead, setFilterRead] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const { addToast } = useApp();

  // Get KPI stats
  const stats = useMemo(() => {
    const unread = notifications.filter(n => !n.read).length;
    const critical = notifications.filter(n => n.type === 'critical').length;
    const byCategory = {};
    notifications.forEach(n => {
      byCategory[n.category] = (byCategory[n.category] || 0) + 1;
    });
    return { total: notifications.length, unread, critical, byCategory };
  }, [notifications]);

  // Get filtered notifications
  const filteredNotifications = useMemo(() => {
    return notifications.filter(notif => {
      const typeMatch = filterType === 'all' || notif.type === filterType;
      const readMatch = filterRead === 'all' || (filterRead === 'unread' ? !notif.read : notif.read);
      const searchMatch = searchTerm === '' || 
        notif.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        notif.description.toLowerCase().includes(searchTerm.toLowerCase());
      return typeMatch && readMatch && searchMatch;
    });
  }, [notifications, filterType, filterRead, searchTerm]);

  // Handle mark as read
  const handleMarkAsRead = (id) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
    addToast({ title: 'Marked as Read', message: 'Notification marked as read.', type: 'success' });
  };

  // Handle mark all as read
  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    addToast({ title: 'All Marked', message: 'All notifications marked as read.', type: 'success' });
  };

  // Handle delete
  const handleDelete = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    addToast({ title: 'Deleted', message: 'Notification deleted.', type: 'success' });
  };

  // Handle delete all
  const handleDeleteAll = () => {
    setNotifications([]);
    addToast({ title: 'Cleared', message: 'All notifications cleared.', type: 'success' });
  };

  const getCategoryIcon = (category, type) => {
    switch (category) {
      case 'Anomaly':
        return <AlertTriangle size={20} className="notif-icon-critical" />;
      case 'Futurecast':
        return <TrendingUp size={20} className="notif-icon-warning" />;
      case 'Data Hub':
        return <Database size={20} className="notif-icon-info" />;
      case 'Fraud':
        return <ShieldAlert size={20} className="notif-icon-critical" />;
      case 'Compliance':
        return <ShieldCheck size={20} className="notif-icon-warning" />;
      case 'Reports':
        return <FileSpreadsheet size={20} className="notif-icon-success" />;
      default:
        return <Bell size={20} className="notif-icon-info" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'critical': return '#ef4444';
      case 'warning': return '#f97316';
      case 'success': return '#10b981';
      case 'info': return '#3b82f6';
      default: return '#6b7280';
    }
  };

  return (
    <div className="notification-center-page">
      <PageHeader
        title="Notification Center"
        subtitle="View and manage all your notifications"
        icon={<Bell size={24} />}
      />

      {/* KPI CARDS */}
      <motion.div
        className="notif-kpi-grid"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="notif-kpi-card">
          <div className="kpi-label">Total Notifications</div>
          <div className="kpi-value">{stats.total}</div>
        </div>

        <div className="notif-kpi-card">
          <div className="kpi-label">Unread</div>
          <div className="kpi-value" style={{ color: '#ef4444' }}>{stats.unread}</div>
        </div>

        <div className="notif-kpi-card">
          <div className="kpi-label">Critical</div>
          <div className="kpi-value" style={{ color: '#ef4444' }}>{stats.critical}</div>
        </div>

        <div className="notif-kpi-card">
          <div className="kpi-label">Categories</div>
          <div className="kpi-value">{Object.keys(stats.byCategory).length}</div>
        </div>
      </motion.div>

      {/* FILTER & CONTROLS */}
      <motion.div
        className="notif-controls"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search notifications..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-controls">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Types</option>
            <option value="critical">Critical</option>
            <option value="warning">Warning</option>
            <option value="success">Success</option>
            <option value="info">Info</option>
          </select>

          <select
            value={filterRead}
            onChange={(e) => setFilterRead(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Statuses</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
          </select>

          <button
            className="btn btn-secondary"
            onClick={handleMarkAllAsRead}
            disabled={stats.unread === 0}
            title="Mark all as read"
          >
            <CheckCheck size={16} />
            Mark All Read
          </button>

          <button
            className="btn btn-secondary"
            onClick={handleDeleteAll}
            disabled={notifications.length === 0}
            title="Clear all notifications"
          >
            <Trash2 size={16} />
            Clear All
          </button>
        </div>
      </motion.div>

      {/* NOTIFICATIONS LIST */}
      <motion.div
        className="notif-list-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {filteredNotifications.length === 0 ? (
          <div className="empty-state">
            <Bell size={48} color="var(--text-secondary)" />
            <div className="empty-title">No notifications</div>
            <div className="empty-subtitle">You're all caught up!</div>
          </div>
        ) : (
          <div className="notif-list">
            {filteredNotifications.map((notif, index) => (
              <motion.div
                key={notif.id}
                className={`notif-item ${!notif.read ? 'unread' : 'read'} notif-type-${notif.type}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                layout
              >
                <div className="notif-icon-wrapper">
                  {getCategoryIcon(notif.category, notif.type)}
                </div>

                <div className="notif-content">
                  <div className="notif-header">
                    <h3 className="notif-title">{notif.title}</h3>
                    <span className="notif-time">{notif.time}</span>
                  </div>
                  <p className="notif-description">{notif.description}</p>
                  <div className="notif-meta">
                    <span className="notif-category">{notif.category}</span>
                  </div>
                </div>

                <div className="notif-actions">
                  {!notif.read && (
                    <button
                      className="action-btn"
                      onClick={() => handleMarkAsRead(notif.id)}
                      title="Mark as read"
                    >
                      <Mail size={16} />
                    </button>
                  )}
                  <a
                    href={notif.link}
                    className="action-btn"
                    title="View"
                  >
                    <ArrowRight size={16} />
                  </a>
                  <button
                    className="action-btn"
                    onClick={() => handleDelete(notif.id)}
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* PAGINATION INFO */}
      {filteredNotifications.length > 0 && (
        <motion.div
          className="notif-pagination"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="pagination-info">
            Showing {filteredNotifications.length} of {notifications.length} notifications
          </div>
        </motion.div>
      )}
    </div>
  );
}
