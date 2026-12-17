import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  MapPin,
  CheckCircle2,
  AlertTriangle,
  Clock,
  UserCheck,
  FileCheck2,
  Camera,
  Layers,
  ChevronRight,
  ShieldAlert,
  Send,
  PlusCircle,
  FileText
} from 'lucide-react';
import MetricCard from '../../../components/MetricCard/MetricCard';
import ChartCard from '../../../components/ChartCard/ChartCard';
import { masterProjectsData } from '../../../data/masterProjectsData';
import { sampleEarlyWarnings } from '../../../data/earlyWarningsData';
import { useApp } from '../../../context/AppContext';

export default function DistrictAuthorityDashboard() {
  const navigate = useNavigate();
  const { cases, currentRole, addAuditLog } = useApp();
  const districtScope = currentRole?.districtScope || 'Bhopal';

  // District projects
  const districtProjects = masterProjectsData.filter(
    (p) => p.district?.toLowerCase() === districtScope.toLowerCase() || p.state === 'Madhya Pradesh'
  ).slice(0, 12);

  // District early warnings
  const districtAlerts = sampleEarlyWarnings.filter(
    (w) => w.district?.toLowerCase() === districtScope.toLowerCase() || w.state === 'Madhya Pradesh'
  );

  // Active district cases
  const districtCases = (cases || []).filter(
    (c) => c.district?.toLowerCase() === districtScope.toLowerCase() || c.state === 'Madhya Pradesh'
  );

  // Officer Tasks State
  const [tasks, setTasks] = useState([
    {
      id: 'TASK-01',
      title: 'Physical Site Inspection of Katara Hills Primary School Construction',
      assignedTo: 'Er. R. S. Solanki (Sub-Divisional Officer, PWD)',
      dueDate: '10-Mar-2026',
      priority: 'HIGH',
      status: 'IN_PROGRESS'
    },
    {
      id: 'TASK-02',
      title: 'Audit of Measurement Book (MB) & Cement Consumption for Kolar Pipeline',
      assignedTo: 'Shri Manoj Sharma (Assistant Auditor, Bhopal)',
      dueDate: '12-Mar-2026',
      priority: 'CRITICAL',
      status: 'PENDING'
    },
    {
      id: 'TASK-03',
      title: 'Statutory Geotag Verification & Citizen Beneficiary Sign-Off',
      assignedTo: 'Smt. Kavita Verma (Block Development Officer, Phanda)',
      dueDate: '15-Mar-2026',
      priority: 'MEDIUM',
      status: 'IN_PROGRESS'
    }
  ]);

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskAssignee, setNewTaskAssignee] = useState('');

  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim() || !newTaskAssignee.trim()) return;

    const task = {
      id: `TASK-0${tasks.length + 1}`,
      title: newTaskTitle,
      assignedTo: newTaskAssignee,
      dueDate: '20-Mar-2026',
      priority: 'HIGH',
      status: 'PENDING'
    };

    setTasks([task, ...tasks]);
    addAuditLog?.('TASK_ASSIGNED', `Assigned district task ${task.id} to ${task.assignedTo}`, { taskId: task.id });
    setNewTaskTitle('');
    setNewTaskAssignee('');
    alert(`Task ${task.id} successfully assigned to ${task.assignedTo}`);
  };

  const handleTaskComplete = (taskId) => {
    setTasks(tasks.map((t) => (t.id === taskId ? { ...t, status: 'COMPLETED' } : t)));
    addAuditLog?.('TASK_COMPLETED', `District Collectorate marked task ${taskId} as completed`);
  };

  return (
    <div className="district-authority-dashboard">
      {/* Hero Banner */}
      <div className="authority-hero-banner district-banner">
        <div className="hero-banner-content">
          <div className="banner-badge-row">
            <span className="command-tag district-tag">
              <MapPin size={14} /> DISTRICT COLLECTORATE (TIER 3)
            </span>
            <span className="data-scope-pill">JURISDICTION: {districtScope.toUpperCase()} DISTRICT</span>
          </div>
          <h2 className="authority-hero-title">DISTRICT OPERATIONS HUB ({districtScope})</h2>
          <p className="authority-hero-sub">
            Field Officer Tasks Assignment, Physical Verification Queue, Preliminary Case Inquiry & Statutory Measurement Book Sanctioning.
          </p>
        </div>
        <div className="hero-actions-cluster">
          <button className="btn btn-primary" onClick={() => navigate('/early-warning')}>
            <AlertTriangle size={16} /> District Alerts ({districtAlerts.length})
          </button>
          <button className="btn btn-secondary" onClick={() => navigate('/case-management')}>
            <FileText size={16} /> District Cases ({districtCases.length})
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="home-metrics-grid">
        <MetricCard
          icon={Layers}
          label="Monitored Projects"
          value={districtProjects.length}
          trend="up"
          trendValue="In District"
          accent="purple"
          delay={0.1}
        />
        <MetricCard
          icon={AlertTriangle}
          label="District Risk Alerts"
          value={districtAlerts.length}
          trend="down"
          trendValue="Local Radar"
          accent="warning"
          delay={0.2}
        />
        <MetricCard
          icon={ShieldAlert}
          label="Cases Under Investigation"
          value={districtCases.length}
          trend="up"
          trendValue="Active Dossiers"
          accent="critical"
          delay={0.3}
        />
        <MetricCard
          icon={UserCheck}
          label="Field Officer Tasks"
          value={tasks.filter((t) => t.status !== 'COMPLETED').length}
          trend="up"
          trendValue="Active Inspections"
          accent="cyan"
          delay={0.4}
        />
        <MetricCard
          icon={FileCheck2}
          label="UC Compliance Rate"
          value="94.2%"
          trend="up"
          trendValue="Submitted"
          accent="safe"
          delay={0.5}
        />
        <MetricCard
          icon={Camera}
          label="Geotagged Audits"
          value="142 / 150"
          trend="up"
          trendValue="95% Geotagged"
          accent="safe"
          delay={0.6}
        />
      </div>

      {/* Grid: Officer Tasks Assignment & Field Inspection Logs */}
      <div className="grid-2-cols" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: 'var(--space-4)', margin: 'var(--space-5) 0' }}>
        {/* Officer Task Assignment Card */}
        <div className="card command-section-card">
          <div className="card-header-flex">
            <div>
              <h3 className="card-title"><UserCheck size={18} color="var(--cyan)" /> Field Officer Directives & Inspection Tasks</h3>
              <p className="card-subtitle">Directives issued by District Magistrate to Executive Engineers & Tehsildars</p>
            </div>
          </div>

          <div className="tasks-list-wrap">
            {tasks.map((task) => (
              <div key={task.id} className={`officer-task-item ${task.status.toLowerCase()}`}>
                <div className="task-item-head">
                  <div>
                    <span className="task-id-badge">{task.id}</span>
                    <strong className="task-title-text">{task.title}</strong>
                  </div>
                  <span className={`badge ${task.status === 'COMPLETED' ? 'badge-safe' : 'badge-warning'}`}>
                    {task.status.replace('_', ' ')}
                  </span>
                </div>
                <div className="task-item-meta">
                  <span><strong>Assigned:</strong> {task.assignedTo}</span>
                  <span><strong>Due:</strong> {task.dueDate}</span>
                </div>
                {task.status !== 'COMPLETED' && (
                  <div className="task-item-actions">
                    <button className="btn btn-sm btn-ghost" onClick={() => handleTaskComplete(task.id)}>
                      <CheckCircle2 size={14} color="var(--status-safe)" /> Mark Completed & File Inspection Report
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Issue Task Form */}
          <form onSubmit={handleCreateTask} className="quick-task-form">
            <h4 style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '8px' }}>Assign New Field Directive</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <input
                type="text"
                placeholder="Directive description (e.g. Conduct physical audit of borewell at Ward 12)..."
                className="input-field"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
              />
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="text"
                  placeholder="Assignee Officer (e.g. BDO Phanda, EE PWD)..."
                  className="input-field"
                  style={{ flex: 1 }}
                  value={newTaskAssignee}
                  onChange={(e) => setNewTaskAssignee(e.target.value)}
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  <Send size={14} /> Assign Task
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* District Local Projects & Compliance Sanctions */}
        <div className="card command-section-card">
          <div className="card-header-flex">
            <div>
              <h3 className="card-title"><Layers size={18} color="var(--accent-purple)" /> Active District Works ({districtScope})</h3>
              <p className="card-subtitle">Current status of civil & social infrastructure packages</p>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/projects')}>
              View All <ChevronRight size={14} />
            </button>
          </div>

          <div className="district-projects-mini-list">
            {districtProjects.slice(0, 5).map((project) => (
              <div key={project.id} className="district-project-row">
                <div className="proj-info">
                  <span className="proj-code">{project.id}</span>
                  <h4 className="proj-title">{project.name}</h4>
                  <div className="proj-meta">
                    <span>Vendor: <strong>{project.vendor || 'MPRRDA Bhopal'}</strong></span>
                    <span>Cost: <strong>₹{project.costCr || project.allocatedCr || 2.2} Cr</strong></span>
                  </div>
                </div>
                <div className="proj-status-col">
                  <span className={`badge ${project.status === 'Completed' ? 'badge-safe' : project.status === 'Delayed' ? 'badge-critical' : 'badge-warning'}`}>
                    {project.status}
                  </span>
                  <span className={`risk-score-pill ${project.riskScore > 70 ? 'crit' : project.riskScore > 40 ? 'warn' : 'safe'}`}>
                    {project.riskScore}/100 Risk
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
