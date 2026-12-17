import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  CheckCheck,
  Filter,
  AlertTriangle,
  TrendingUp,
  Database,
  ShieldAlert,
  ShieldCheck,
  FileSpreadsheet,
  X,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { initialNotifications } from '../../data/notificationsData';
import { useApp } from '../../context/AppContext';
import './NotificationDrawer.css';

export default function NotificationDrawer({ isOpen, onClose }) {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState('all');
  const { addToast } = useApp();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    addToast({
      title: 'Notifications Updated',
      message: 'All notifications marked as read.',
      type: 'success',
    });
  };

  const handleToggleRead = (id, e) => {
    e.stopPropagation();
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  const handleNotificationClick = (notif) => {
    // Mark as read when clicked
    setNotifications((prev) =>
      prev.map((n) => (n.id === notif.id ? { ...n, read: true } : n))
    );
    onClose();
  };

  const getCategoryIcon = (category, type) => {
    switch (category) {
      case 'Anomaly':
        return <AlertTriangle size={16} className="notif-icon-critical" />;
      case 'Futurecast':
        return <TrendingUp size={16} className="notif-icon-warning" />;
      case 'Data Hub':
        return <Database size={16} className="notif-icon-info" />;
      case 'Fraud':
        return <ShieldAlert size={16} className="notif-icon-critical" />;
      case 'Compliance':
        return <ShieldCheck size={16} className="notif-icon-warning" />;
      case 'Reports':
        return <FileSpreadsheet size={16} className="notif-icon-success" />;
      default:
        return <Bell size={16} className="notif-icon-info" />;
    }
  };

  const filteredNotifications = notifications.filter((notif) => {
    if (filter === 'unread') return !notif.read;
    if (filter === 'critical') return notif.type === 'critical';
    if (filter === 'warning') return notif.type === 'warning';
    return true;
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="notification-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header */}
            <div className="drawer-header">
              <div className="drawer-header-left">
                <div className="notif-badge-box">
                  <Bell size={18} />
                  {unreadCount > 0 && <span className="unread-counter">{unreadCount}</span>}
                </div>
                <div>
                  <h3 className="drawer-title">Early Warning Feed</h3>
                  <span className="drawer-subtitle">
                    {unreadCount} unread alert{unreadCount === 1 ? '' : 's'}
                  </span>
                </div>
              </div>

              <div className="drawer-header-actions">
                {unreadCount > 0 && (
                  <button
                    className="btn-mark-read"
                    onClick={handleMarkAllAsRead}
                    title="Mark all as read"
                  >
                    <CheckCheck size={16} />
                    <span>Mark all read</span>
                  </button>
                )}
                <button className="btn-close-drawer" onClick={onClose} aria-label="Close">
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="drawer-filters">
              <button
                className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All ({notifications.length})
              </button>
              <button
                className={`filter-tab ${filter === 'unread' ? 'active' : ''}`}
                onClick={() => setFilter('unread')}
              >
                Unread ({unreadCount})
              </button>
              <button
                className={`filter-tab ${filter === 'critical' ? 'active' : ''}`}
                onClick={() => setFilter('critical')}
              >
                Critical ({notifications.filter((n) => n.type === 'critical').length})
              </button>
              <button
                className={`filter-tab ${filter === 'warning' ? 'active' : ''}`}
                onClick={() => setFilter('warning')}
              >
                Warnings ({notifications.filter((n) => n.type === 'warning').length})
              </button>
            </div>

            {/* Notification List */}
            <div className="drawer-list">
              {filteredNotifications.length === 0 ? (
                <div className="empty-notif-state">
                  <Bell size={32} className="empty-icon" />
                  <p>No notifications matching this filter</p>
                </div>
              ) : (
                filteredNotifications.map((notif) => (
                  <Link
                    key={notif.id}
                    to={notif.link || '/'}
                    className={`notif-item notif-${notif.type} ${notif.read ? 'read' : 'unread'}`}
                    onClick={() => handleNotificationClick(notif)}
                  >
                    <div className="notif-left">
                      <div className="notif-icon-circle">
                        {getCategoryIcon(notif.category, notif.type)}
                      </div>
                      <div className="notif-body">
                        <div className="notif-top">
                          <span className="notif-category-tag">{notif.category}</span>
                          <span className="notif-time">{notif.time}</span>
                        </div>
                        <h4 className="notif-item-title">{notif.title}</h4>
                        <p className="notif-desc">{notif.description}</p>
                      </div>
                    </div>

                    <div className="notif-actions">
                      <button
                        className="notif-dot-toggle"
                        title={notif.read ? 'Mark as unread' : 'Mark as read'}
                        onClick={(e) => handleToggleRead(notif.id, e)}
                      >
                        <span className={`status-indicator ${notif.read ? 'read' : 'unread'}`} />
                      </button>
                      <ChevronRight size={14} className="notif-chevron" />
                    </div>
                  </Link>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="drawer-footer">
              <Link to="/notifications" className="btn btn-primary btn-sm" onClick={onClose}>
                <Bell size={14} /> Notification Center
              </Link>
              <Link to="/early-warning" className="btn btn-secondary btn-sm" onClick={onClose}>
                <AlertTriangle size={14} /> Early Warnings
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
