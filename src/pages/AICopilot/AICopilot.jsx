import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import {
  Bot,
  Send,
  Sparkles,
  RefreshCw,
  User,
  ShieldAlert,
  HelpCircle,
  FolderKanban,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  CornerDownLeft,
  Trash2,
  ArrowRight,
  ExternalLink,
  Search,
  FileSpreadsheet,
  FileText
} from 'lucide-react';
import PageHeader from '../../components/PageHeader/PageHeader';
import RiskBadge from '../../components/RiskBadge/RiskBadge';
import {
  suggestedPrompts,
  initialBotGreeting,
  defaultResponses
} from '../../data/copilotKnowledge';
import { masterProjectsData } from '../../data/masterProjectsData';
import { sampleVendorsData } from '../../data/vendorsData';
import { all28StatesData } from '../../data/demoData';
import './AICopilot.css';

export default function AICopilot() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([initialBotGreeting]);
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [isTypingStream, setIsTypingStream] = useState(false);
  const [streamedText, setStreamedText] = useState('');
  const [pendingResponseData, setPendingResponseData] = useState(null);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking, streamedText]);

  // Dynamic Query Evaluation grounded in actual datasets
  const evaluateQueryDynamically = (queryText) => {
    const q = queryText.toLowerCase().trim();

    // 1. Check exact key matches first
    const matchedKey = Object.keys(defaultResponses).find(
      (k) => k.toLowerCase() === q || q.includes(k.toLowerCase().slice(0, 20))
    );
    if (matchedKey) {
      return defaultResponses[matchedKey];
    }

    // 2. District Highest Fraud Risk
    if (q.includes('district') && (q.includes('fraud') || q.includes('highest risk') || q.includes('risk'))) {
      return defaultResponses['Which district has the highest fraud risk?'];
    }

    // 3. Delayed Projects / Delayed >6 Months
    if (q.includes('delay') || q.includes('month') || q.includes('lag')) {
      return defaultResponses['Show projects delayed more than 6 months.'];
    }

    // 4. Why was this project flagged / Why flagged
    if (q.includes('why') && (q.includes('flagged') || q.includes('risk') || q.includes('project'))) {
      return defaultResponses['Why was this project flagged?'];
    }

    // 5. Compare MP / MP Performance / Nitin Gadkari / Shankar Lalwani
    if (q.includes('mp') || q.includes('performance') || q.includes('parliament')) {
      return defaultResponses['Compare MP performance.'];
    }

    // 6. Audit Summary / Executive Summary
    if (q.includes('audit') || q.includes('summary') || q.includes('overview')) {
      return defaultResponses['Generate an audit summary.'];
    }

    // 7. Vendors with repeated anomalies / Vendor risk / Cartels
    if (q.includes('vendor') || q.includes('contractor') || q.includes('cartel') || q.includes('anomal')) {
      return defaultResponses['Which vendors have repeated anomalies?'];
    }

    // 8. Critical compliance violations / Non-compliant / Rules
    if (q.includes('compliance') || q.includes('violation') || q.includes('rule') || q.includes('bhuvan')) {
      return defaultResponses['Show critical compliance violations.'];
    }

    // 9. Top 10 High-Risk Projects / High risk projects
    if (q.includes('top 10') || (q.includes('high') && q.includes('risk') && q.includes('project'))) {
      return defaultResponses['Show top 10 high-risk projects.'];
    }

    // 10. Cost overruns / Budget
    if (q.includes('cost') || q.includes('overrun') || q.includes('budget')) {
      return defaultResponses['Show cost overruns above ₹1 crore.'];
    }

    // 11. Search in masterProjectsData by name or ID
    const matchingProject = masterProjectsData.find(
      (p) => p.id.toLowerCase().includes(q) || p.name.toLowerCase().includes(q) || (p.district && p.district.toLowerCase().includes(q))
    );

    if (matchingProject) {
      return {
        text: `Found matching record **${matchingProject.name} (${matchingProject.id})** in **${matchingProject.district}, ${matchingProject.state}**:\n\n• **Category:** ${matchingProject.category}\n• **Sanction Amount:** ₹${matchingProject.sanctionAmount || matchingProject.allocatedCr} L\n• **Expenditure:** ₹${matchingProject.expenditure || matchingProject.spentCr} L\n• **Physical Progress:** ${matchingProject.progress}%\n• **Risk Score:** ${matchingProject.riskScore}/100 (${matchingProject.riskLevel || 'Normal'})\n• **Assigned Vendor:** ${matchingProject.vendor || 'Authorized Agency'}`,
        stats: {
          riskScore: matchingProject.riskScore || 45,
          riskLevel: matchingProject.riskScore > 75 ? 'CRITICAL' : matchingProject.riskScore > 50 ? 'HIGH' : 'SAFE',
          aiConfidence: matchingProject.aiConfidence || '96.5%',
          financialImpact: `₹${matchingProject.sanctionAmount || matchingProject.allocatedCr || 1.8} L`,
          flaggedCount: matchingProject.riskScore > 70 ? '1 Critical Anomaly' : '0 Anomalies',
        },
        bulletTitle: 'Project Record Details:',
        bullets: [
          `Implementing Vendor: ${matchingProject.vendor || 'Authorized Agency'}`,
          `Geo Coordinates: ${matchingProject.geoLocation?.lat || '23.18'}°N, ${matchingProject.geoLocation?.lng || '79.98'}°E`,
          `Fund Pacing: ${matchingProject.fundUtilization || matchingProject.utilization || 75}% utilized vs ${matchingProject.progress}% physical progress.`
        ],
        chartType: 'bar',
        chartData: [
          { name: 'Sanction (₹L)', score: Number(matchingProject.sanctionAmount || matchingProject.allocatedCr || 100) },
          { name: 'Spent (₹L)', score: Number(matchingProject.expenditure || matchingProject.spentCr || 60) },
          { name: 'Progress (%)', score: Number(matchingProject.progress || 50) }
        ],
        recommendation: matchingProject.riskScore > 70 ? 'Freeze milestone disbursements and dispatch district engineering verification team.' : 'Proceed with routine quarterly monitoring.',
        relevantProjects: [
          { name: matchingProject.name, id: matchingProject.id, cost: `₹${matchingProject.sanctionAmount || matchingProject.allocatedCr} L`, risk: matchingProject.riskScore, link: '/projects' }
        ],
        quickActions: [
          { label: 'Open in Projects Dossier', link: '/projects' },
          { label: 'View on Geo Map', link: '/geo-map' },
          { label: 'Check Early Warnings', link: '/early-warning' }
        ]
      };
    }

    // 12. Search in vendorsData
    const matchingVendor = sampleVendorsData.find(
      (v) => v.name.toLowerCase().includes(q) || v.id.toLowerCase().includes(q)
    );

    if (matchingVendor) {
      return {
        text: `Identified registered contractor **${matchingVendor.name} (${matchingVendor.id})**:\n\n• **Total Projects:** ${matchingVendor.totalProjects}\n• **AI Risk Score:** ${matchingVendor.aiRiskScore}/100 (${matchingVendor.riskLevel})\n• **Compliance Score:** ${matchingVendor.complianceScore}/100\n• **Average Delay:** ${matchingVendor.avgDelayDays} Days\n• **Primary District:** ${matchingVendor.primaryDistrict}, ${matchingVendor.state}`,
        stats: {
          riskScore: matchingVendor.aiRiskScore,
          riskLevel: matchingVendor.riskLevel,
          aiConfidence: '95.8%',
          financialImpact: `₹${matchingVendor.totalContractValueCr} Cr`,
          flaggedCount: `${matchingVendor.highRiskProjects} High-Risk Works`,
        },
        bulletTitle: 'Vendor Performance Telemetry:',
        bullets: [
          `Payment Anomalies Flagged: ${matchingVendor.paymentAnomalies} cases`,
          `Average Cost Overrun: ${matchingVendor.avgCostOverrunPct}%`,
          `Associated Projects: ${matchingVendor.associatedProjects?.join(', ') || 'Rural Road & Civil Works'}`
        ],
        chartType: 'bar',
        chartData: [
          { name: 'Risk Score', score: matchingVendor.aiRiskScore },
          { name: 'Compliance', score: matchingVendor.complianceScore },
          { name: 'Delay (Days)', score: matchingVendor.avgDelayDays }
        ],
        recommendation: matchingVendor.aiRiskScore > 75 ? 'Place on Central Watchlist and mandate third-party physical audit of Measurement Books.' : 'Vendor within acceptable performance threshold.',
        relevantProjects: [
          { name: matchingVendor.associatedProjects?.[0] || 'Infrastructure Project', id: matchingVendor.id, cost: `₹${matchingVendor.totalContractValueCr} Cr`, risk: matchingVendor.aiRiskScore, link: '/vendor-intelligence' }
        ],
        quickActions: [
          { label: 'View in Vendor Intelligence', link: '/vendor-intelligence' },
          { label: 'Inspect Fraud Network Graph', link: '/fraud-network' }
        ]
      };
    }

    // 13. Search in all28StatesData
    const matchingState = all28StatesData.find(
      (s) => s.state.toLowerCase().includes(q) || (s.code && s.code.toLowerCase() === q)
    );

    if (matchingState) {
      return {
        text: `Forensic telemetry for **${matchingState.state} (${matchingState.code})**:\n\n• **Total Sanctioned:** ₹${matchingState.sanctioned} Cr\n• **Fund Utilization:** ${matchingState.utilization}%\n• **Completed Projects:** ${matchingState.completed} / ${matchingState.totalProjects}\n• **High Risk Works:** ${matchingState.highRiskProjects}\n• **Composite Risk Index:** ${matchingState.riskScore}/100`,
        stats: {
          riskScore: matchingState.riskScore || 65,
          riskLevel: matchingState.riskScore > 75 ? 'CRITICAL' : matchingState.riskScore > 50 ? 'MODERATE' : 'SAFE',
          aiConfidence: '98.0%',
          financialImpact: `₹${matchingState.sanctioned} Cr Total`,
          flaggedCount: `${matchingState.highRiskProjects} Flagged Works`,
        },
        bulletTitle: 'State Level Intelligence:',
        bullets: [
          `Physical Completion Rate: ${Math.round((matchingState.completed / matchingState.totalProjects) * 100)}%`,
          `PFMS Disbursed: ₹${matchingState.expenditure || (matchingState.sanctioned * (matchingState.utilization / 100)).toFixed(1)} Cr`,
          `Recommendation Backlog: ${matchingState.delayedProjects || 12} delayed works requiring State Nodal review.`
        ],
        chartType: 'bar',
        chartData: [
          { name: 'Sanctioned (₹Cr)', score: matchingState.sanctioned },
          { name: 'Utilization (%)', score: matchingState.utilization },
          { name: 'Risk Score', score: matchingState.riskScore }
        ],
        recommendation: 'Convene quarterly State Nodal Review Committee and accelerate technical sanctions.',
        relevantProjects: [
          { name: `${matchingState.state} Priority Infrastructure`, id: `ST-${matchingState.code}`, cost: `₹${matchingState.sanctioned} Cr`, risk: matchingState.riskScore, link: '/states' }
        ],
        quickActions: [
          { label: 'View States Dashboard', link: '/states' },
          { label: 'Open Fund Flow Intelligence', link: '/fund-intelligence' }
        ]
      };
    }

    // 14. Fallback when strictly no data matches
    return {
      text: `No matching data found.\n\nCould not find records matching query **"${queryText}"** in the MPLADS project, vendor, state, or treasury registries. Please verify project IDs, vendor names, or select one of the suggested prompts.`,
      stats: null,
      bullets: null,
      chartData: null,
      relevantProjects: null,
      quickActions: [
        { label: 'Browse All Projects', link: '/projects' },
        { label: 'Open Fraud Radar', link: '/fraud-radar' },
        { label: 'View Early Warnings', link: '/early-warning' }
      ]
    };
  };

  // Handle asking a question
  const handleSendMessage = (queryText) => {
    const textToSend = queryText || inputValue.trim();
    if (!textToSend || isThinking || isTypingStream) return;

    // Add user message
    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsThinking(true);

    // Simulated LLM retrieval & reasoning grounded in real data
    setTimeout(() => {
      setIsThinking(false);
      const responsePayload = evaluateQueryDynamically(textToSend);
      startStreamingResponse(responsePayload);
    }, 600);
  };

  const startStreamingResponse = (payload) => {
    setIsTypingStream(true);
    setStreamedText('');
    setPendingResponseData(payload);

    let currentIdx = 0;
    const fullText = payload.text;
    const interval = setInterval(() => {
      if (currentIdx < fullText.length) {
        setStreamedText(fullText.slice(0, currentIdx + 4));
        currentIdx += 4;
      } else {
        clearInterval(interval);
        setIsTypingStream(false);
        // Finalize message in history
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            sender: 'ai',
            text: fullText,
            data: payload,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
        setStreamedText('');
        setPendingResponseData(null);
      }
    }, 12);
  };

  return (
    <div className="page-container copilot-container">
      <PageHeader
        title="MPLADS INSIGHT AI COPILOT"
        subtitle="Conversational Neural Intelligence — Query nationwide project ledgers, district fraud indices, vendor networks, compliance violations, and parliamentary performance."
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setMessages([initialBotGreeting])}
            >
              <Trash2 size={14} /> Clear Session
            </button>
          </div>
        }
      />

      <div className="copilot-layout-grid">
        {/* Main Conversation Feed */}
        <div className="copilot-chat-card">
          <div className="chat-messages-area">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                className={`chat-msg-row ${msg.sender === 'user' ? 'msg-user' : 'msg-ai'}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="msg-avatar-icon">
                  {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>

                <div className="msg-bubble-content">
                  <div className="msg-meta-header">
                    <span className="msg-author-name">
                      {msg.sender === 'user' ? 'You (Audit Officer)' : 'MPLADS Insight AI'}
                    </span>
                    <span className="msg-timestamp">{msg.timestamp}</span>
                  </div>

                  {/* Message body with Markdown bold support */}
                  <div className="msg-text-body">
                    {msg.text.split('\n\n').map((para, pIdx) => (
                      <p key={pIdx} dangerouslySetInnerHTML={{
                        __html: para
                          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                          .replace(/\n/g, '<br />')
                      }} />
                    ))}
                  </div>

                  {/* Rich payload data if available */}
                  {msg.data && (
                    <div className="msg-rich-payload">
                      {/* Telemetry Chips */}
                      {msg.data.stats && (
                        <div className="msg-telemetry-strip">
                          <div className="msg-t-box">
                            <span>RISK INDEX</span>
                            <strong style={{ color: msg.data.stats.riskScore > 80 ? 'var(--status-critical)' : 'var(--status-warning)' }}>
                              {msg.data.stats.riskScore}/100 ({msg.data.stats.riskLevel})
                            </strong>
                          </div>
                          <div className="msg-t-box">
                            <span>AI CONFIDENCE</span>
                            <strong style={{ color: 'var(--cyan)' }}>{msg.data.stats.aiConfidence}</strong>
                          </div>
                          <div className="msg-t-box">
                            <span>FISCAL IMPACT</span>
                            <strong style={{ color: 'var(--status-critical)' }}>{msg.data.stats.financialImpact}</strong>
                          </div>
                          <div className="msg-t-box">
                            <span>FLAGGED ENTITIES</span>
                            <strong style={{ color: 'var(--text-primary)' }}>{msg.data.stats.flaggedCount}</strong>
                          </div>
                        </div>
                      )}

                      {/* Bullets & Evidence */}
                      {msg.data.bullets && (
                        <div className="msg-evidence-box">
                          <div className="msg-evidence-title">
                            <Sparkles size={14} color="var(--cyan)" /> {msg.data.bulletTitle || 'Analysis Highlights:'}
                          </div>
                          {msg.data.bullets.map((b, bIdx) => (
                            <div key={bIdx} className="msg-evidence-bullet">
                              <span className="dot dot-warning" />
                              <span>{b}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Embedded Chart */}
                      {msg.data.chartData && (
                        <div className="msg-chart-container">
                          <div className="msg-chart-header">
                            <span>Synthesized Forensic Distribution</span>
                            <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Grounded Data Metric</span>
                          </div>
                          <ResponsiveContainer width="100%" height={160}>
                            {msg.data.chartType === 'pie' ? (
                              <PieChart>
                                <Pie data={msg.data.chartData} cx="50%" cy="50%" innerRadius={35} outerRadius={55} dataKey="value">
                                  {msg.data.chartData.map((e, idx) => (
                                    <Cell key={idx} fill={e.color || '#7c4dff'} />
                                  ))}
                                </Pie>
                                <Tooltip />
                              </PieChart>
                            ) : msg.data.chartType === 'area' ? (
                              <AreaChart data={msg.data.chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                                <YAxis tickLine={false} axisLine={false} />
                                <Tooltip />
                                <Area type="monotone" dataKey="score" stroke="#f47272" fill="rgba(244,114,114,0.3)" />
                              </AreaChart>
                            ) : (
                              <BarChart data={msg.data.chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                                <YAxis tickLine={false} axisLine={false} />
                                <Tooltip />
                                <Bar dataKey="score" fill="var(--accent-purple)" radius={[4, 4, 0, 0]} />
                              </BarChart>
                            )}
                          </ResponsiveContainer>
                        </div>
                      )}

                      {/* Relevant Projects list with Deep Links */}
                      {msg.data.relevantProjects && msg.data.relevantProjects.length > 0 && (
                        <div className="msg-relevant-projects">
                          <span style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                            Flagged Projects Correlated (Click to Open):
                          </span>
                          <div className="msg-proj-chips">
                            {msg.data.relevantProjects.map((rp, rIdx) => (
                              <div
                                key={rIdx}
                                className="msg-proj-chip"
                                style={{ cursor: 'pointer' }}
                                onClick={() => navigate(rp.link || '/projects')}
                                title="Click to view module"
                              >
                                <FolderKanban size={13} color="var(--accent-purple-300)" />
                                <span>{rp.name}</span>
                                <strong style={{ color: 'var(--status-critical)' }}>({rp.cost})</strong>
                                <ArrowRight size={11} color="var(--cyan)" />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Quick Actions / Deep Links */}
                      {msg.data.quickActions && msg.data.quickActions.length > 0 && (
                        <div style={{ marginTop: 'var(--space-3)', display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                          <span style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 'bold' }}>
                            Direct Actions:
                          </span>
                          {msg.data.quickActions.map((qa, qIdx) => (
                            <button
                              key={qIdx}
                              className="btn btn-secondary btn-xs"
                              style={{ border: '1px solid var(--glass-border)', fontSize: '11px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                              onClick={() => navigate(qa.link)}
                            >
                              <ExternalLink size={11} color="var(--cyan)" />
                              {qa.label}
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Recommendation Box */}
                      {msg.data.recommendation && (
                        <div className="msg-recommendation-box">
                          <Lightbulb size={16} color="var(--status-safe)" style={{ flexShrink: 0, marginTop: '2px' }} />
                          <div>
                            <strong>Recommended Vigilance Directive:</strong> {msg.data.recommendation}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Live streaming bubble while typing */}
            {isTypingStream && (
              <motion.div className="chat-msg-row msg-ai" initial={{ opacity: 0 }}>
                <div className="msg-avatar-icon">
                  <Bot size={16} />
                </div>
                <div className="msg-bubble-content">
                  <div className="msg-meta-header">
                    <span className="msg-author-name">MPLADS Insight AI</span>
                    <span className="msg-timestamp">Streaming...</span>
                  </div>
                  <div className="msg-text-body">
                    {streamedText}
                    <span className="typing-cursor">▌</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Loading Analysis state */}
            {isThinking && (
              <div className="ai-thinking-indicator">
                <RefreshCw size={16} className="thinking-spin" />
                <span>AI Copilot is searching national datasets, cross-referencing registries & calculating risks...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Bar */}
          <div className="chat-input-wrapper">
            <form
              className="chat-input-form"
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
            >
              <input
                type="text"
                className="chat-input-field"
                placeholder="Ask MPLADS Insight AI (e.g. 'Which district has highest fraud risk?', 'Show top 10 high-risk projects')..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                disabled={isThinking || isTypingStream}
              />
              <button
                type="submit"
                className="chat-send-btn"
                disabled={!inputValue.trim() || isThinking || isTypingStream}
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        {/* Sidebar: Suggested Questions, Quick Actions & Capabilities */}
        <div className="copilot-sidebar">
          <div className="sidebar-widget">
            <div className="widget-header">
              <Sparkles size={15} color="var(--cyan)" />
              <h4>Suggested Questions</h4>
            </div>
            <p className="widget-sub">Click any pre-calculated query grounded strictly in live national data:</p>

            <div className="suggested-prompts-list">
              {suggestedPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  className="suggested-prompt-btn"
                  onClick={() => handleSendMessage(prompt)}
                  disabled={isThinking || isTypingStream}
                >
                  <span>{prompt}</span>
                  <CornerDownLeft size={13} className="prompt-arrow" />
                </button>
              ))}
            </div>
          </div>

          <div className="sidebar-widget info-card">
            <div className="widget-header">
              <ShieldAlert size={15} color="var(--accent-purple-300)" />
              <h4>Quick Action Deep Links</h4>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
              <button
                className="btn btn-secondary btn-sm"
                style={{ justifyContent: 'flex-start', width: '100%' }}
                onClick={() => navigate('/fraud-radar')}
              >
                <ShieldAlert size={14} color="var(--status-critical)" /> Fraud Radar
              </button>
              <button
                className="btn btn-secondary btn-sm"
                style={{ justifyContent: 'flex-start', width: '100%' }}
                onClick={() => navigate('/geo-map')}
              >
                <FolderKanban size={14} color="var(--cyan)" /> Geo Intelligence Map
              </button>
              <button
                className="btn btn-secondary btn-sm"
                style={{ justifyContent: 'flex-start', width: '100%' }}
                onClick={() => navigate('/early-warning')}
              >
                <AlertTriangle size={14} color="var(--status-warning)" /> Early Warning Center
              </button>
              <button
                className="btn btn-secondary btn-sm"
                style={{ justifyContent: 'flex-start', width: '100%' }}
                onClick={() => navigate('/compliance-center')}
              >
                <CheckCircle2 size={14} color="var(--status-safe)" /> Compliance Center
              </button>
              <button
                className="btn btn-secondary btn-sm"
                style={{ justifyContent: 'flex-start', width: '100%' }}
                onClick={() => navigate('/case-management')}
              >
                <FileText size={14} color="var(--accent-purple-300)" /> Case Management
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
