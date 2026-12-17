import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileText,
  DollarSign,
  TrendingUp,
  BrainCircuit,
  Layers,
  ArrowRight,
  ShieldAlert,
  Calendar,
  Eye,
  Check
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { generateProjectMilestones, analyzeProgressVsPayment } from '../../utils/milestoneEngine';
import './WorkMilestoneTracker.css';

export default function WorkMilestoneTracker({ project, onUpdateMilestone }) {
  if (!project) return null;

  const milestones = generateProjectMilestones(project);
  const analysis = analyzeProgressVsPayment(project);
  const [selectedMilestone, setSelectedMilestone] = useState(milestones[3] || milestones[0]);

  return (
    <div className="work-milestone-tracker">
      {/* AI Progress & Payment Mismatch Analysis Banner */}
      <div className={`milestone-ai-banner ${analysis.isMismatch ? 'mismatch-alert' : 'optimal-sync'}`}>
        <div className="ai-banner-header">
          <div className="ai-banner-title-row">
            <BrainCircuit size={18} className="ai-banner-icon" />
            <span className="ai-banner-title">
              {analysis.isMismatch ? 'PAYMENT / PROGRESS MISMATCH DETECTED' : 'PHYSICAL PROGRESS & PAYMENT SYNCHRONIZED'}
            </span>
          </div>
          <span className={`risk-level-badge risk-${analysis.riskLevel.toLowerCase()}`}>
            {analysis.riskLevel} RISK LEVEL
          </span>
        </div>

        <div className="ai-metrics-row">
          <div className="ai-metric-col">
            <span className="ai-metric-label">Actual Work Progress</span>
            <span className="ai-metric-val highlight-progress">{analysis.workProgress}%</span>
          </div>
          <div className="ai-metric-col">
            <span className="ai-metric-label">Fund Utilization</span>
            <span className={`ai-metric-val ${analysis.isMismatch ? 'highlight-funds-alert' : 'highlight-funds'}`}>
              {analysis.fundUtilization}%
            </span>
          </div>
          <div className="ai-metric-col">
            <span className="ai-metric-label">Expected Progress</span>
            <span className="ai-metric-val">{analysis.expectedProgress}%</span>
          </div>
          <div className="ai-metric-col">
            <span className="ai-metric-label">Delay Pacing</span>
            <span className={`ai-metric-val ${analysis.delayDays > 30 ? 'text-critical' : 'text-safe'}`}>
              {analysis.delayDays > 0 ? `+${analysis.delayDays} Days` : 'On Schedule'}
            </span>
          </div>
          <div className="ai-metric-col">
            <span className="ai-metric-label">Next Target Milestone</span>
            <span className="ai-metric-val next-ms-val">{analysis.nextMilestone}</span>
          </div>
        </div>

        <p className="ai-narrative-text">{analysis.aiRecommendation}</p>
      </div>

      {/* Progress Bars (Work vs Funds) */}
      <div className="dual-progress-container">
        <div className="progress-bar-group">
          <div className="progress-group-head">
            <span>Physical Execution Progress</span>
            <strong>{analysis.workProgress}%</strong>
          </div>
          <div className="dual-track">
            <div
              className="dual-fill physical-fill"
              style={{ width: `${analysis.workProgress}%` }}
            />
          </div>
        </div>

        <div className="progress-bar-group">
          <div className="progress-group-head">
            <span>Treasury Fund Utilization</span>
            <strong className={analysis.isMismatch ? 'text-critical' : 'text-cyan'}>
              {analysis.fundUtilization}%
            </strong>
          </div>
          <div className="dual-track">
            <div
              className={`dual-fill ${analysis.isMismatch ? 'funds-alert-fill' : 'funds-fill'}`}
              style={{ width: `${analysis.fundUtilization}%` }}
            />
          </div>
        </div>
      </div>

      {/* 9-Stage Visual Lifecycle Timeline */}
      <div className="lifecycle-timeline-card">
        <h4 className="lifecycle-heading">
          <Layers size={16} /> 9-Stage Project Lifecycle Progression
        </h4>
        <div className="stages-flow-wrapper">
          {milestones.map((ms, index) => {
            const isDone = ms.status === 'COMPLETED';
            const isActive = ms.status === 'IN_PROGRESS';
            const isSelected = selectedMilestone?.id === ms.id;

            return (
              <div
                key={ms.id}
                className={`lifecycle-node ${isDone ? 'done' : isActive ? 'active' : 'pending'} ${isSelected ? 'selected' : ''}`}
                onClick={() => setSelectedMilestone(ms)}
              >
                <div className="node-marker">
                  {isDone ? <Check size={12} /> : <span>{index + 1}</span>}
                </div>
                <div className="node-label">
                  <span className="node-name">{ms.name}</span>
                  <span className="node-status">{ms.status.replace('_', ' ')}</span>
                </div>
                {index < milestones.length - 1 && <div className="node-connector" />}
              </div>
            );
          })}
        </div>
      </div>

      {/* Payment vs Progress Chart & Selected Milestone Card */}
      <div className="milestone-detail-grid">
        {/* Payment vs Progress Chart */}
        <div className="chart-wrapper-box">
          <div className="chart-box-header">
            <h4>Work Progress vs Fund Utilization Trajectory</h4>
            <span className="chart-sub">Milestone-linked capital disbursement calibration</span>
          </div>
          <div style={{ height: '220px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analysis.comparisonSeries} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorFunds" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--status-critical)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--status-critical)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorWork" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-purple)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--accent-purple)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="stage" stroke="var(--text-tertiary)" fontSize={11} />
                <YAxis stroke="var(--text-tertiary)" fontSize={11} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ background: 'var(--surface-900)', borderColor: 'var(--glass-border)', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '6px' }} />
                <Area type="monotone" dataKey="funds" name="Fund Utilization %" stroke="var(--cyan)" strokeWidth={2} fill="url(#colorFunds)" />
                <Area type="monotone" dataKey="progress" name="Actual Physical %" stroke="var(--accent-purple)" strokeWidth={2.5} fill="url(#colorWork)" />
                <Line type="monotone" dataKey="expected" name="Expected Target %" stroke="var(--text-tertiary)" strokeDasharray="4 4" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Selected Milestone Inspection Card */}
        {selectedMilestone && (
          <div className="milestone-card-active">
            <div className="ms-card-head">
              <div>
                <span className="ms-badge">{selectedMilestone.id}</span>
                <h3 className="ms-title">{selectedMilestone.name}</h3>
              </div>
              <span className={`status-pill ${selectedMilestone.status.toLowerCase()}`}>
                {selectedMilestone.status.replace('_', ' ')}
              </span>
            </div>

            <div className="ms-data-list">
              <div className="ms-data-row">
                <span>Expected Milestone Date:</span>
                <strong>{selectedMilestone.expectedDate}</strong>
              </div>
              <div className="ms-data-row">
                <span>Actual Completion Date:</span>
                <strong className={selectedMilestone.actualDate ? 'text-safe' : 'text-tertiary'}>
                  {selectedMilestone.actualDate || 'Pending Execution'}
                </strong>
              </div>
              <div className="ms-data-row">
                <span>Expected vs Actual Progress:</span>
                <strong>{selectedMilestone.expectedProgress}% / {selectedMilestone.actualProgress}%</strong>
              </div>
              <div className="ms-data-row">
                <span>Milestone Linked Payment:</span>
                <strong className="text-cyan">{selectedMilestone.paymentLinked}</strong>
              </div>
              <div className="ms-data-row">
                <span>Execution Delay:</span>
                <strong className={selectedMilestone.delayDays > 0 ? 'text-critical' : 'text-safe'}>
                  {selectedMilestone.delayDays > 0 ? `+${selectedMilestone.delayDays} Days Delay` : 'Zero Deviation'}
                </strong>
              </div>
              <div className="ms-data-row">
                <span>Verification Evidence:</span>
                <strong>
                  {selectedMilestone.evidence ? (
                    <span className="evidence-link">
                      <FileText size={12} /> {selectedMilestone.evidence.ref}
                    </span>
                  ) : (
                    <span className="text-tertiary">Awaiting MB Upload</span>
                  )}
                </strong>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* All Milestone Cards Grid */}
      <div className="all-milestones-grid">
        <h4 className="grid-section-title">Stage-by-Stage Milestone Records</h4>
        <div className="ms-cards-carousel">
          {milestones.map((ms) => (
            <div
              key={ms.id}
              className={`ms-mini-card ${ms.status.toLowerCase()} ${selectedMilestone?.id === ms.id ? 'active-border' : ''}`}
              onClick={() => setSelectedMilestone(ms)}
            >
              <div className="mini-head">
                <span className="mini-name">{ms.name}</span>
                <span className={`mini-status ${ms.status.toLowerCase()}`}>
                  {ms.status === 'COMPLETED' ? 'Done' : ms.status === 'IN_PROGRESS' ? 'Active' : 'Pending'}
                </span>
              </div>
              <div className="mini-progress-pct">
                <span>Target: {ms.expectedProgress}%</span>
                <strong>Actual: {ms.actualProgress}%</strong>
              </div>
              <div className="mini-date-row">
                <small><Calendar size={10} /> {ms.actualDate || ms.expectedDate}</small>
                {ms.delayDays > 0 && <span className="mini-delay-tag">+{ms.delayDays}d</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
