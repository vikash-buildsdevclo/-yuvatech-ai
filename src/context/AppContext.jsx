import React, { createContext, useContext, useState } from 'react';
import { sampleCases, generateCaseId } from '../data/casesData';
import { initialAuditLogs, createAuditLogEntry } from '../utils/auditTrailEngine';
import { ROLES, roleDefinitions } from '../utils/rbacEngine';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [isRailExpanded, setIsRailExpanded] = useState(false);
  const [activeSearch, setActiveSearch] = useState('');
  const [selectedState, setSelectedState] = useState(null);
  const [selectedHouse, setSelectedHouse] = useState('all');
  const [toasts, setToasts] = useState([]);
  const [unreadNotificationCount, setUnreadNotificationCount] = useState(0);
  const [notifications, setNotifications] = useState([]);

  // Active Demo Role (Default: Ministry Administrator)
  const [currentRoleKey, setCurrentRoleKey] = useState(ROLES.MINISTRY);

  // Central Cases and Audit Logs State
  const [cases, setCases] = useState(sampleCases);
  const [auditLogs, setAuditLogs] = useState(initialAuditLogs);

  const toggleRail = () => setIsRailExpanded((prev) => !prev);

  const addToast = ({ title, message, type = 'info', duration = 4000 }) => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Audit Log recording action
  const logAuditEvent = (eventData) => {
    const newLog = createAuditLogEntry(eventData);
    setAuditLogs((prev) => [newLog, ...prev]);
    return newLog;
  };

  // Create new case from any module (Fraud, Early Warning, Compliance, Project)
  const createCase = (casePayload) => {
    const generatedId = generateCaseId();
    const todayStr = new Date().toISOString().split('T')[0];
    const defaultDeadline = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    const newCase = {
      id: Date.now(),
      caseId: generatedId,
      projectId: casePayload.projectId || 'MP-GEN-2025-000',
      projectName: casePayload.projectName || 'New Investigation Case',
      state: casePayload.state || 'National',
      district: casePayload.district || 'Headquarters',
      riskScore: casePayload.riskScore || 75,
      category: casePayload.category || 'Compliance Violation',
      priority: casePayload.priority || (casePayload.riskScore >= 80 ? 'CRITICAL' : casePayload.riskScore >= 60 ? 'HIGH' : 'MEDIUM'),
      assignedOfficer: casePayload.assignedOfficer || 'District Monitoring Officer',
      authorityLevel: casePayload.authorityLevel || 2,
      createdDate: todayStr,
      actionDeadline: casePayload.actionDeadline || defaultDeadline,
      status: 'OPEN',
      description: casePayload.description || casePayload.reason || 'Case opened for automated risk detection.',
      evidence: casePayload.evidence || [],
      notes: casePayload.notes || [
        {
          id: `NOTE-${Date.now()}`,
          author: casePayload.assignedOfficer || 'System Intake',
          date: todayStr,
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          content: `Case initialized from ${casePayload.sourceModule || 'Intelligence System'}. Reason: ${casePayload.reason || casePayload.description || 'Elevated risk parameters flagged.'}`
        }
      ],
      investigationTimeline: [
        {
          date: todayStr,
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          event: 'Case Created',
          actor: 'System / Officer',
          details: `Case generated from ${casePayload.sourceModule || 'Intelligence System'}`
        },
        {
          date: todayStr,
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          event: 'Officer Assigned',
          actor: 'District Authority',
          details: `Assigned to ${casePayload.assignedOfficer || 'District Monitoring Officer'}`
        }
      ],
      actionsTaken: [],
      resolutionTime: null,
      sourceAlert: casePayload.sourceAlert || null,
      sourceModule: casePayload.sourceModule || 'Direct Entry'
    };

    setCases((prev) => [newCase, ...prev]);

    // Automatically generate audit log
    logAuditEvent({
      actor: 'District Authority',
      actorRole: 'District Monitoring Officer',
      action: 'CASE_CREATION',
      actionTitle: `Created Investigation Case #${generatedId}`,
      entityType: 'Case',
      entityId: generatedId,
      entityName: newCase.projectName,
      previousValue: 'NEW',
      newValue: 'OPEN',
      reason: newCase.description,
      details: `Case created with priority ${newCase.priority} from ${newCase.sourceModule}.`,
      severity: newCase.priority === 'CRITICAL' ? 'CRITICAL' : 'HIGH'
    });

    // Notify user
    addToast({
      title: 'Investigation Case Created',
      message: `Case ${generatedId} created for "${newCase.projectName}"`,
      type: 'success'
    });

    return newCase;
  };

  // Update case status with automatic audit logging and timeline update
  const updateCaseStatus = (caseId, newStatus, reason = '', actor = 'District Authority') => {
    let updatedCaseObj = null;
    let oldStatus = '';

    setCases((prev) =>
      prev.map((c) => {
        if (c.caseId === caseId || c.id === caseId) {
          oldStatus = c.status;
          const todayStr = new Date().toISOString().split('T')[0];
          const timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
          
          let resolutionTime = c.resolutionTime;
          if (newStatus === 'CLOSED' && !resolutionTime) {
            const created = new Date(c.createdDate);
            const now = new Date();
            resolutionTime = Math.max(1, Math.ceil((now - created) / (1000 * 60 * 60 * 24)));
          }

          const timelineEvent = {
            date: todayStr,
            time: timeStr,
            event: newStatus === 'CLOSED' ? 'Case Closed' : `Status Changed to ${newStatus.replace(/_/g, ' ')}`,
            actor,
            details: reason || `Status updated from ${oldStatus} to ${newStatus}`
          };

          updatedCaseObj = {
            ...c,
            status: newStatus,
            resolutionTime,
            investigationTimeline: [...(c.investigationTimeline || []), timelineEvent]
          };
          return updatedCaseObj;
        }
        return c;
      })
    );

    if (updatedCaseObj) {
      logAuditEvent({
        actor,
        actorRole: 'Investigating Officer',
        action: newStatus === 'CLOSED' ? 'CASE_CLOSURE' : 'STATUS_CHANGE',
        actionTitle: newStatus === 'CLOSED' ? `Closed Case ${caseId}` : `Changed Status of Case ${caseId}`,
        entityType: 'Case',
        entityId: caseId,
        entityName: updatedCaseObj.projectName,
        previousValue: oldStatus,
        newValue: newStatus,
        reason: reason || 'Case investigation status update',
        details: `Case status transitioned to ${newStatus}.`,
        severity: newStatus === 'ESCALATED' ? 'CRITICAL' : 'MEDIUM'
      });

      addToast({
        title: 'Case Updated',
        message: `Case ${caseId} status changed to ${newStatus.replace(/_/g, ' ')}`,
        type: 'success'
      });
    }

    return updatedCaseObj;
  };

  // Add evidence to case with audit log
  const addCaseEvidence = (caseId, evidenceItem, actor = 'Investigating Officer') => {
    const todayStr = new Date().toISOString().split('T')[0];
    const timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const evId = `EV-${Date.now().toString().slice(-6)}`;

    const fullEvidence = {
      id: evId,
      uploadedDate: todayStr,
      uploadedBy: actor,
      ...evidenceItem
    };

    setCases((prev) =>
      prev.map((c) => {
        if (c.caseId === caseId || c.id === caseId) {
          return {
            ...c,
            evidence: [...(c.evidence || []), fullEvidence],
            investigationTimeline: [
              ...(c.investigationTimeline || []),
              {
                date: todayStr,
                time: timeStr,
                event: 'Evidence Uploaded',
                actor,
                details: `Uploaded ${fullEvidence.fileName} (${fullEvidence.type})`
              }
            ]
          };
        }
        return c;
      })
    );

    logAuditEvent({
      actor,
      actorRole: 'Forensic Investigator',
      action: 'EVIDENCE_UPLOAD',
      actionTitle: `Uploaded Evidence for Case ${caseId}`,
      entityType: 'Case',
      entityId: caseId,
      entityName: fullEvidence.fileName,
      previousValue: 'None',
      newValue: `${fullEvidence.type}: ${fullEvidence.fileName}`,
      reason: fullEvidence.description || 'Forensic investigation document attachment',
      details: `File size: ${fullEvidence.fileSize || 'Standard'} | Format: ${fullEvidence.type}`,
      severity: 'MEDIUM'
    });

    addToast({
      title: 'Evidence Recorded',
      message: `Added ${fullEvidence.fileName} to Case ${caseId}`,
      type: 'success'
    });
  };

  // Add investigation note with audit log
  const addCaseNote = (caseId, noteContent, author = 'Investigating Officer') => {
    const todayStr = new Date().toISOString().split('T')[0];
    const timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const noteId = `NOTE-${Date.now().toString().slice(-6)}`;

    const newNote = {
      id: noteId,
      author,
      date: todayStr,
      time: timeStr,
      content: noteContent
    };

    setCases((prev) =>
      prev.map((c) => {
        if (c.caseId === caseId || c.id === caseId) {
          return {
            ...c,
            notes: [...(c.notes || []), newNote],
            investigationTimeline: [
              ...(c.investigationTimeline || []),
              {
                date: todayStr,
                time: timeStr,
                event: 'Officer Comment',
                actor: author,
                details: noteContent.length > 80 ? noteContent.substring(0, 77) + '...' : noteContent
              }
            ]
          };
        }
        return c;
      })
    );

    logAuditEvent({
      actor: author,
      actorRole: 'Investigating Officer',
      action: 'INVESTIGATION_NOTE_ADDED',
      actionTitle: `Added Investigation Note on Case ${caseId}`,
      entityType: 'Case',
      entityId: caseId,
      entityName: `Note by ${author}`,
      previousValue: '',
      newValue: noteContent.substring(0, 50) + '...',
      reason: 'Investigation observation log',
      details: noteContent,
      severity: 'LOW'
    });

    addToast({
      title: 'Note Recorded',
      message: 'Investigation observation saved to case dossier.',
      type: 'success'
    });
  };

  // Assign Officer to Case
  const assignOfficerToCase = (caseId, officerName, authorityLevel = 2, actor = 'District Authority') => {
    const todayStr = new Date().toISOString().split('T')[0];
    const timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    setCases((prev) =>
      prev.map((c) => {
        if (c.caseId === caseId || c.id === caseId) {
          return {
            ...c,
            assignedOfficer: officerName,
            authorityLevel,
            investigationTimeline: [
              ...(c.investigationTimeline || []),
              {
                date: todayStr,
                time: timeStr,
                event: 'Officer Assigned',
                actor,
                details: `Assigned case to ${officerName}`
              }
            ]
          };
        }
        return c;
      })
    );

    logAuditEvent({
      actor,
      actorRole: 'Supervising Authority',
      action: 'OFFICER_ASSIGNMENT',
      actionTitle: `Assigned Officer to Case ${caseId}`,
      entityType: 'Case',
      entityId: caseId,
      entityName: officerName,
      previousValue: 'Previous Assignment',
      newValue: officerName,
      reason: 'Workload reallocation / Escalation',
      details: `Designated ${officerName} as primary investigative officer.`,
      severity: 'MEDIUM'
    });

    addToast({
      title: 'Officer Assigned',
      message: `Case ${caseId} assigned to ${officerName}`,
      type: 'success'
    });
  };

  // Add Action Taken to Case
  const addCaseActionTaken = (caseId, actionData, actor = 'Investigating Officer') => {
    const todayStr = new Date().toISOString().split('T')[0];
    const timeStr = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const actionId = `ACTION-${Date.now().toString().slice(-6)}`;

    const newAction = {
      id: actionId,
      date: todayStr,
      status: actionData.status || 'Initiated',
      ...actionData
    };

    setCases((prev) =>
      prev.map((c) => {
        if (c.caseId === caseId || c.id === caseId) {
          return {
            ...c,
            actionsTaken: [...(c.actionsTaken || []), newAction],
            investigationTimeline: [
              ...(c.investigationTimeline || []),
              {
                date: todayStr,
                time: timeStr,
                event: 'Action Taken',
                actor,
                details: `${newAction.action}: ${newAction.description}`
              }
            ]
          };
        }
        return c;
      })
    );

    logAuditEvent({
      actor,
      actorRole: 'Enforcement Authority',
      action: 'STATUS_CHANGE',
      actionTitle: `Enacted Corrective Action on Case ${caseId}`,
      entityType: 'Case',
      entityId: caseId,
      entityName: newAction.action,
      previousValue: 'Pending Action',
      newValue: newAction.action,
      reason: newAction.description,
      details: `Status: ${newAction.status}`,
      severity: 'HIGH'
    });

    addToast({
      title: 'Action Enacted',
      message: `Enacted "${newAction.action}" for Case ${caseId}`,
      type: 'success'
    });
  };

  // Notification management
  const addNotification = (notification) => {
    const newNotif = {
      id: Date.now().toString(),
      read: false,
      ...notification
    };
    setNotifications(prev => [newNotif, ...prev]);
    setUnreadNotificationCount(prev => prev + 1);
  };

  const markNotificationAsRead = (id) => {
    setNotifications(prev =>
      prev.map(n => {
        if (n.id === id && !n.read) {
          setUnreadNotificationCount(prev => Math.max(0, prev - 1));
          return { ...n, read: true };
        }
        return n;
      })
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    setUnreadNotificationCount(0);
  };

  const updateUnreadCount = (count) => {
    setUnreadNotificationCount(count);
  };

  // Switch Role handler with automatic audit logging
  const switchRole = (newRoleKey) => {
    const oldRoleDef = roleDefinitions[currentRoleKey] || roleDefinitions[ROLES.MINISTRY];
    const newRoleDef = roleDefinitions[newRoleKey] || roleDefinitions[ROLES.MINISTRY];
    setCurrentRoleKey(newRoleKey);

    logAuditEvent({
      actor: newRoleDef.userName,
      actorRole: newRoleDef.shortTitle,
      action: 'LOGIN',
      actionTitle: `Switched Demo Role to ${newRoleDef.shortTitle}`,
      entityType: 'Session',
      entityId: `ROLE-${newRoleKey}`,
      entityName: newRoleDef.department,
      previousValue: oldRoleDef.shortTitle,
      newValue: newRoleDef.shortTitle,
      reason: 'User switched demonstration security persona',
      details: `Active jurisdiction: ${newRoleDef.dataScope}`,
      severity: 'LOW'
    });

    addToast({
      title: 'Role Switched (DEMO MODE)',
      message: `Active persona: ${newRoleDef.shortTitle} (${newRoleDef.userName})`,
      type: 'info'
    });
  };

  const currentRole = roleDefinitions[currentRoleKey] || roleDefinitions[ROLES.MINISTRY];

  const value = {
    isRailExpanded,
    setIsRailExpanded,
    toggleRail,
    activeSearch,
    setActiveSearch,
    selectedState,
    setSelectedState,
    selectedHouse,
    setSelectedHouse,
    toasts,
    addToast,
    removeToast,
    unreadNotificationCount,
    setUnreadNotificationCount,
    updateUnreadCount,
    notifications,
    setNotifications,
    addNotification,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    // RBAC & Authority Role
    currentRoleKey,
    currentRole,
    setCurrentRoleKey,
    switchRole,
    ROLES,
    roleDefinitions,
    // Central Cases
    cases,
    setCases,
    createCase,
    updateCaseStatus,
    addCaseEvidence,
    addCaseNote,
    assignOfficerToCase,
    addCaseActionTaken,
    // Central Audit Logs
    auditLogs,
    setAuditLogs,
    logAuditEvent
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

export default AppContext;
