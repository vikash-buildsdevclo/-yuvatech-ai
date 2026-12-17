import React from 'react';
import { useLocation, Navigate, Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, Lock, UserCheck, AlertTriangle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { isRouteAllowedForRole } from '../../utils/rbacEngine';

/**
 * ProtectedRoute component that verifies if the current user's role
 * has permission to view the given route.
 */
export default function ProtectedRoute({ children }) {
  const location = useLocation();
  const { currentRoleKey, currentRole, switchRole, ROLES } = useApp();

  const isAllowed = isRouteAllowedForRole(location.pathname, currentRoleKey);

  if (!isAllowed) {
    return (
      <div className="unauthorized-page-wrapper" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '70vh',
        padding: '30px',
        textAlign: 'center'
      }}>
        <div style={{
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          borderRadius: '50%',
          padding: '24px',
          marginBottom: '20px'
        }}>
          <Lock size={48} color="#ef4444" />
        </div>

        <span style={{
          background: 'rgba(239, 68, 68, 0.15)',
          color: '#f87171',
          padding: '4px 12px',
          borderRadius: '9999px',
          fontSize: '0.75rem',
          fontWeight: 700,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          marginBottom: '12px'
        }}>
          403 Access Restricted • RBAC Security Guard
        </span>

        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f8fafc', marginBottom: '8px' }}>
          Unauthorized Module Access
        </h2>

        <p style={{ maxWidth: '520px', fontSize: '0.875rem', color: '#94a3b8', lineHeight: 1.6, marginBottom: '24px' }}>
          Your active role <strong>{currentRole.shortTitle}</strong> ({currentRole.tier}) does not have clearance to view this module (<code>{location.pathname}</code>).
          <br />
          Data visibility is restricted to <strong>{currentRole.dataScope}</strong>.
        </p>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link to="/" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <ArrowLeft size={16} /> Return to Role Dashboard
          </Link>
          <button
            onClick={() => switchRole(ROLES.MINISTRY)}
            className="btn btn-secondary"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(99, 102, 241, 0.2)', borderColor: '#6366f1', color: '#c7d2fe' }}
          >
            <UserCheck size={16} /> Switch to Ministry Admin (Demo Mode)
          </button>
        </div>
      </div>
    );
  }

  return children;
}
