import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  AreaChart,
  Area,
  Cell
} from 'recharts';
import {
  GitCompare,
  ArrowRight,
  ArrowDown,
  TrendingUp,
  TrendingDown,
  BrainCircuit,
  Sparkles,
  ShieldAlert,
  ShieldCheck,
  Search,
  Users,
  Map,
  MapPin,
  Building,
  Layers,
  Zap,
  CheckCircle2,
  Clock,
  DollarSign,
  AlertTriangle,
  Award,
  ChevronDown,
  RefreshCw,
  SlidersHorizontal,
  Flame,
  Activity,
  Target,
  BarChart3,
  Gauge,
  ArrowUpRight,
  ArrowDownRight,
  Timer,
  Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../../components/PageHeader/PageHeader';
import MetricCard from '../../components/MetricCard/MetricCard';
import ChartCard, { CustomTooltip } from '../../components/ChartCard/ChartCard';
import RiskBadge from '../../components/RiskBadge/RiskBadge';
import { masterMpsData } from '../../data/masterMpsData';
import { all28StatesData } from '../../data/demoData';
import { statesInteractiveData } from '../../data/complianceData';
import './Compare.css';

/* ──────────────────────────────────────────────────────────────
   Inline Reusable Components for Premium Visuals
   ────────────────────────────────────────────────────────────── */

// Animated SVG Comparison Ring
function ComparisonRing({ leftVal, rightVal, leftLabel, rightLabel, label, maxVal = 100, size = 130, leftColor = '#a78bfa', rightColor = '#22d3ee' }) {
  const strokeW = 8;
  const r = (size - strokeW * 2) / 2;
  const circ = 2 * Math.PI * r;
  const leftPct = Math.min(leftVal / maxVal, 1);
  const rightPct = Math.min(rightVal / maxVal, 1);
  const [animPct, setAnimPct] = useState(0);
  useEffect(() => {
    let raf;
    let start;
    const dur = 1200;
    const animate = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setAnimPct(ease);
      if (p < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [leftVal, rightVal]);

  return (
    <div className="comparison-ring-wrap">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Track */}
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={strokeW} />
        {/* Left entity arc (top half) */}
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke={leftColor} strokeWidth={strokeW} strokeLinecap="round"
          strokeDasharray={`${circ * leftPct * animPct * 0.5} ${circ}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ filter: `drop-shadow(0 0 4px ${leftColor})`, transition: 'stroke-dasharray 0.3s' }}
        />
        {/* Right entity arc (bottom half) */}
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke={rightColor} strokeWidth={strokeW} strokeLinecap="round"
          strokeDasharray={`${circ * rightPct * animPct * 0.5} ${circ}`}
          transform={`rotate(90 ${size / 2} ${size / 2})`}
          style={{ filter: `drop-shadow(0 0 4px ${rightColor})`, transition: 'stroke-dasharray 0.3s' }}
        />
        <text x={size / 2} y={size / 2 - 6} textAnchor="middle" fill="#fff" fontSize="1.2rem" fontWeight="700">
          {typeof leftVal === 'number' ? leftVal.toFixed(1) : leftVal}
        </text>
        <text x={size / 2} y={size / 2 + 14} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="0.6rem">
          vs {typeof rightVal === 'number' ? rightVal.toFixed(1) : rightVal}
        </text>
      </svg>
      <span className="ring-label">{label}</span>
    </div>
  );
}

// Performance Score Meter — animated radial gauge
function PerformanceMeter({ value, label, color = '#a78bfa', size = 110 }) {
  const strokeW = 10;
  const r = (size - strokeW * 2) / 2;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(value / 100, 1);
  const [anim, setAnim] = useState(0);
  useEffect(() => {
    let raf; let start;
    const dur = 1400;
    const go = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      setAnim(1 - Math.pow(1 - p, 4));
      if (p < 1) raf = requestAnimationFrame(go);
    };
    raf = requestAnimationFrame(go);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  const grade = value >= 90 ? 'A+' : value >= 80 ? 'A' : value >= 70 ? 'B+' : value >= 60 ? 'B' : 'C';

  return (
    <div className="perf-meter-wrap">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={strokeW} />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke={color} strokeWidth={strokeW} strokeLinecap="round"
          strokeDasharray={`${circ * pct * anim} ${circ}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ filter: `drop-shadow(0 0 6px ${color})` }}
        />
        <text x={size / 2} y={size / 2 - 4} textAnchor="middle" fill="#fff" fontSize="1.6rem" fontWeight="800">{Math.round(value * anim)}</text>
        <text x={size / 2} y={size / 2 + 16} textAnchor="middle" fill={color} fontSize="0.7rem" fontWeight="600">Grade {grade}</text>
      </svg>
      <span className="meter-label">{label}</span>
    </div>
  );
}

// Risk Heatmap Cell
function RiskHeatCell({ label, val, maxVal = 100 }) {
  const intensity = Math.min(val / maxVal, 1);
  const r = Math.round(60 + intensity * 195);
  const g = Math.round(200 - intensity * 160);
  const b = Math.round(160 - intensity * 100);
  return (
    <div className="heat-cell" style={{ background: `rgba(${r}, ${g}, ${b}, ${0.15 + intensity * 0.35})`, borderColor: `rgba(${r}, ${g}, ${b}, 0.5)` }}>
      <span className="heat-val" style={{ color: `rgb(${r}, ${g}, ${b})` }}>{val}</span>
      <span className="heat-lbl">{label}</span>
    </div>
  );
}

// Animated number counter
function AnimatedNumber({ value, decimals = 1, suffix = '', prefix = '' }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let raf; let start;
    const dur = 1000;
    const go = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setDisplay(ease * value);
      if (p < 1) raf = requestAnimationFrame(go);
    };
    raf = requestAnimationFrame(go);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <span>{prefix}{display.toFixed(decimals)}{suffix}</span>;
}

/* ──────────────────────────────────────────────────────────────
   District Dataset
   ────────────────────────────────────────────────────────────── */
const ALL_DISTRICTS_DATA = [
  { id: 'DIST-01', name: 'Indore', state: 'Madhya Pradesh', allocated: 25.0, expenditure: 24.2, utilization: 96.8, totalWorks: 410, completedWorks: 398, pendingWorks: 12, avgProgress: 97.0, riskScore: 16, complianceScore: 97, delayRate: 2.9, anomalies: 3, potentialSavings: 0.8, mp: 'Shankar Lalwani' },
  { id: 'DIST-02', name: 'Jabalpur', state: 'Madhya Pradesh', allocated: 25.0, expenditure: 22.8, utilization: 91.2, totalWorks: 340, completedWorks: 312, pendingWorks: 28, avgProgress: 91.8, riskScore: 24, complianceScore: 94, delayRate: 8.2, anomalies: 5, potentialSavings: 1.2, mp: 'Ashish Dubey' },
  { id: 'DIST-03', name: 'Bhopal', state: 'Madhya Pradesh', allocated: 25.0, expenditure: 19.2, utilization: 76.8, totalWorks: 295, completedWorks: 228, pendingWorks: 67, avgProgress: 77.3, riskScore: 58, complianceScore: 78, delayRate: 22.7, anomalies: 14, potentialSavings: 2.8, mp: 'Alok Sharma' },
  { id: 'DIST-04', name: 'Varanasi', state: 'Uttar Pradesh', allocated: 30.0, expenditure: 29.4, utilization: 98.0, totalWorks: 520, completedWorks: 504, pendingWorks: 16, avgProgress: 96.9, riskScore: 12, complianceScore: 98, delayRate: 3.1, anomalies: 2, potentialSavings: 0.6, mp: 'Narendra Modi' },
  { id: 'DIST-05', name: 'Lucknow', state: 'Uttar Pradesh', allocated: 25.0, expenditure: 23.5, utilization: 94.0, totalWorks: 380, completedWorks: 357, pendingWorks: 23, avgProgress: 93.9, riskScore: 18, complianceScore: 95, delayRate: 6.0, anomalies: 4, potentialSavings: 0.9, mp: 'Rajnath Singh' },
  { id: 'DIST-06', name: 'Gorakhpur', state: 'Uttar Pradesh', allocated: 25.0, expenditure: 22.1, utilization: 88.4, totalWorks: 330, completedWorks: 290, pendingWorks: 40, avgProgress: 87.9, riskScore: 32, complianceScore: 88, delayRate: 12.1, anomalies: 7, potentialSavings: 1.5, mp: 'Ravi Kishan' },
  { id: 'DIST-07', name: 'Bengaluru Urban', state: 'Karnataka', allocated: 25.0, expenditure: 24.5, utilization: 98.0, totalWorks: 430, completedWorks: 418, pendingWorks: 12, avgProgress: 97.2, riskScore: 14, complianceScore: 98, delayRate: 2.8, anomalies: 2, potentialSavings: 0.5, mp: 'Tejasvi Surya' },
  { id: 'DIST-08', name: 'Bengaluru Rural', state: 'Karnataka', allocated: 25.0, expenditure: 21.0, utilization: 84.0, totalWorks: 310, completedWorks: 260, pendingWorks: 50, avgProgress: 83.9, riskScore: 40, complianceScore: 86, delayRate: 16.1, anomalies: 8, potentialSavings: 1.8, mp: 'Dr. C. N. Manjunath' },
  { id: 'DIST-09', name: 'Mumbai North', state: 'Maharashtra', allocated: 25.0, expenditure: 23.8, utilization: 95.2, totalWorks: 390, completedWorks: 371, pendingWorks: 19, avgProgress: 95.1, riskScore: 15, complianceScore: 96, delayRate: 4.9, anomalies: 3, potentialSavings: 0.7, mp: 'Piyush Goyal' },
  { id: 'DIST-10', name: 'Nagpur', state: 'Maharashtra', allocated: 25.0, expenditure: 24.1, utilization: 96.4, totalWorks: 405, completedWorks: 392, pendingWorks: 13, avgProgress: 96.8, riskScore: 14, complianceScore: 97, delayRate: 3.2, anomalies: 2, potentialSavings: 0.6, mp: 'Nitin Gadkari' },
  { id: 'DIST-11', name: 'Baramati / Pune', state: 'Maharashtra', allocated: 25.0, expenditure: 22.9, utilization: 91.6, totalWorks: 345, completedWorks: 318, pendingWorks: 27, avgProgress: 92.2, riskScore: 26, complianceScore: 92, delayRate: 7.8, anomalies: 5, potentialSavings: 1.1, mp: 'Supriya Sule' },
  { id: 'DIST-12', name: 'Gandhinagar', state: 'Gujarat', allocated: 25.0, expenditure: 24.7, utilization: 98.8, totalWorks: 450, completedWorks: 442, pendingWorks: 8, avgProgress: 98.2, riskScore: 10, complianceScore: 99, delayRate: 1.8, anomalies: 1, potentialSavings: 0.4, mp: 'Amit Shah' },
  { id: 'DIST-13', name: 'Surat', state: 'Gujarat', allocated: 25.0, expenditure: 23.9, utilization: 95.6, totalWorks: 395, completedWorks: 378, pendingWorks: 17, avgProgress: 95.7, riskScore: 17, complianceScore: 96, delayRate: 4.3, anomalies: 3, potentialSavings: 0.7, mp: 'Mukesh Dalal' },
  { id: 'DIST-14', name: 'Thiruvananthapuram', state: 'Kerala', allocated: 25.0, expenditure: 23.4, utilization: 93.6, totalWorks: 360, completedWorks: 335, pendingWorks: 25, avgProgress: 93.1, riskScore: 22, complianceScore: 94, delayRate: 6.9, anomalies: 4, potentialSavings: 0.9, mp: 'Shashi Tharoor' },
  { id: 'DIST-15', name: 'Chennai Central', state: 'Tamil Nadu', allocated: 25.0, expenditure: 23.1, utilization: 92.4, totalWorks: 350, completedWorks: 322, pendingWorks: 28, avgProgress: 92.0, riskScore: 25, complianceScore: 93, delayRate: 8.0, anomalies: 5, potentialSavings: 1.0, mp: 'Dayanidhi Maran' },
  { id: 'DIST-16', name: 'Sriperumbudur', state: 'Tamil Nadu', allocated: 25.0, expenditure: 22.0, utilization: 88.0, totalWorks: 320, completedWorks: 280, pendingWorks: 40, avgProgress: 87.5, riskScore: 35, complianceScore: 88, delayRate: 12.5, anomalies: 7, potentialSavings: 1.4, mp: 'T. R. Baalu' },
  { id: 'DIST-17', name: 'Patna Sahib', state: 'Bihar', allocated: 25.0, expenditure: 21.2, utilization: 84.8, totalWorks: 315, completedWorks: 262, pendingWorks: 53, avgProgress: 83.2, riskScore: 48, complianceScore: 82, delayRate: 16.8, anomalies: 11, potentialSavings: 2.2, mp: 'Ravi Shankar Prasad' },
  { id: 'DIST-18', name: 'Hajipur', state: 'Bihar', allocated: 25.0, expenditure: 20.8, utilization: 83.2, totalWorks: 300, completedWorks: 246, pendingWorks: 54, avgProgress: 82.0, riskScore: 52, complianceScore: 80, delayRate: 18.0, anomalies: 12, potentialSavings: 2.5, mp: 'Chirag Paswan' },
  { id: 'DIST-19', name: 'Hyderabad', state: 'Telangana', allocated: 25.0, expenditure: 22.6, utilization: 90.4, totalWorks: 335, completedWorks: 302, pendingWorks: 33, avgProgress: 90.1, riskScore: 28, complianceScore: 91, delayRate: 9.8, anomalies: 6, potentialSavings: 1.2, mp: 'Asaduddin Owaisi' },
  { id: 'DIST-20', name: 'Jaipur', state: 'Rajasthan', allocated: 25.0, expenditure: 22.5, utilization: 90.0, totalWorks: 340, completedWorks: 306, pendingWorks: 34, avgProgress: 90.0, riskScore: 30, complianceScore: 91, delayRate: 10.0, anomalies: 6, potentialSavings: 1.3, mp: 'Manju Sharma' }
];

/* ──────────────────────────────────────────────────────────────
   Main Compare Component
   ────────────────────────────────────────────────────────────── */
export default function Compare() {
  const [compareMode, setCompareMode] = useState('mp');
  const [leftSearch, setLeftSearch] = useState('');
  const [rightSearch, setRightSearch] = useState('');
  const [leftDropdownOpen, setLeftDropdownOpen] = useState(false);
  const [rightDropdownOpen, setRightDropdownOpen] = useState(false);
  const [activeVizTab, setActiveVizTab] = useState('radar');

  // Selection states
  const [leftMpId, setLeftMpId] = useState(masterMpsData[0]?.id || 'MP-01');
  const [rightMpId, setRightMpId] = useState(masterMpsData[2]?.id || 'MP-03');
  const [leftStateName, setLeftStateName] = useState('Madhya Pradesh');
  const [rightStateName, setRightStateName] = useState('Gujarat');
  const [leftDistId, setLeftDistId] = useState(ALL_DISTRICTS_DATA[0]?.id || 'DIST-01');
  const [rightDistId, setRightDistId] = useState(ALL_DISTRICTS_DATA[11]?.id || 'DIST-12');

  // Close dropdowns on outside click
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  useEffect(() => {
    const handler = (e) => {
      if (leftRef.current && !leftRef.current.contains(e.target)) setLeftDropdownOpen(false);
      if (rightRef.current && !rightRef.current.contains(e.target)) setRightDropdownOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  /* ── Unified Entity Normalizers ── */
  const normalizeMP = (mp) => {
    const compWorks = mp.completedWorks || Math.round(mp.totalWorks * 0.85);
    const pendWorks = mp.pendingWorks || (mp.totalWorks - compWorks);
    const delayRate = Number(((pendWorks / mp.totalWorks) * 100).toFixed(1));
    const avgProgress = Number(((compWorks / mp.totalWorks) * 100).toFixed(1));
    const anomalies = Math.max(1, Math.round(mp.riskScore / 6));
    const potentialSavings = Number(((mp.riskScore / 100) * (mp.allocated - mp.expenditure) + 0.4).toFixed(2));
    return {
      id: mp.id, name: mp.name,
      subtitle: `${mp.house} • ${mp.constituency ? mp.constituency + ', ' : ''}${mp.state}`,
      tag: mp.party, avatar: mp.avatar || mp.name.substring(0, 2),
      allocated: mp.allocated, expenditure: mp.expenditure, utilization: mp.utilization,
      totalWorks: mp.totalWorks, completedWorks: compWorks, pendingWorks: pendWorks,
      avgProgress, riskScore: mp.riskScore, complianceScore: mp.performanceScore,
      delayRate, anomalies, potentialSavings, categories: mp.categories || {},
      fundTrend: mp.fundTrend || [3, 4, 4.5, 5, 5.2, 5.5]
    };
  };

  const normalizeState = (st) => {
    const compWorks = st.completedWorks;
    const pendWorks = st.pendingWorks;
    const delayRate = Number(((pendWorks / st.projects) * 100).toFixed(1));
    const avgProgress = Number(((compWorks / st.projects) * 100).toFixed(1));
    const anomalies = Math.round(st.aiRiskScore * 1.4);
    const potentialSavings = Number(((st.fundAllocated - st.fundSpent) * 0.08 + 2.5).toFixed(1));
    return {
      id: st.code, name: st.name,
      subtitle: `${st.mpsCount} Parliamentarians • ${st.lsSeats} LS / ${st.rsSeats} RS`,
      tag: `Code: ${st.code}`, avatar: st.code,
      allocated: st.fundAllocated, expenditure: st.fundSpent, utilization: st.fundUtilization,
      totalWorks: st.projects, completedWorks: compWorks, pendingWorks: pendWorks,
      avgProgress, riskScore: st.aiRiskScore,
      complianceScore: Math.max(45, 100 - Math.round(st.aiRiskScore * 0.5)),
      delayRate, anomalies, potentialSavings,
      categories: { Education: 30, Healthcare: 28, 'Roads & Infra': 24, Sanitation: 18 },
      fundTrend: [st.fundAllocated * 0.12, st.fundAllocated * 0.25, st.fundAllocated * 0.42, st.fundAllocated * 0.6, st.fundAllocated * 0.78, st.fundSpent * 0.95]
    };
  };

  const normalizeDist = (dist) => ({
    id: dist.id, name: dist.name,
    subtitle: `District in ${dist.state} • Rep: ${dist.mp}`,
    tag: dist.state, avatar: dist.name.substring(0, 2).toUpperCase(),
    allocated: dist.allocated, expenditure: dist.expenditure, utilization: dist.utilization,
    totalWorks: dist.totalWorks, completedWorks: dist.completedWorks, pendingWorks: dist.pendingWorks,
    avgProgress: dist.avgProgress, riskScore: dist.riskScore, complianceScore: dist.complianceScore,
    delayRate: dist.delayRate, anomalies: dist.anomalies, potentialSavings: dist.potentialSavings,
    categories: { Infra: 35, Health: 25, Water: 25, Education: 15 },
    fundTrend: [dist.allocated * 0.15, dist.allocated * 0.3, dist.allocated * 0.5, dist.allocated * 0.68, dist.allocated * 0.84, dist.expenditure]
  });

  const leftData = useMemo(() => {
    if (compareMode === 'mp') return normalizeMP(masterMpsData.find((m) => m.id === leftMpId) || masterMpsData[0]);
    if (compareMode === 'state') return normalizeState(all28StatesData.find((s) => s.name === leftStateName) || all28StatesData[0]);
    return normalizeDist(ALL_DISTRICTS_DATA.find((d) => d.id === leftDistId) || ALL_DISTRICTS_DATA[0]);
  }, [compareMode, leftMpId, leftStateName, leftDistId]);

  const rightData = useMemo(() => {
    if (compareMode === 'mp') return normalizeMP(masterMpsData.find((m) => m.id === rightMpId) || masterMpsData[1]);
    if (compareMode === 'state') return normalizeState(all28StatesData.find((s) => s.name === rightStateName) || all28StatesData[1]);
    return normalizeDist(ALL_DISTRICTS_DATA.find((d) => d.id === rightDistId) || ALL_DISTRICTS_DATA[1]);
  }, [compareMode, rightMpId, rightStateName, rightDistId]);

  /* ── Filter options based on search ── */
  const filteredLeftList = useMemo(() => {
    const q = leftSearch.toLowerCase();
    if (compareMode === 'mp') return masterMpsData.filter(m => m.name.toLowerCase().includes(q) || m.state.toLowerCase().includes(q) || (m.constituency && m.constituency.toLowerCase().includes(q)));
    if (compareMode === 'state') return all28StatesData.filter(s => s.name.toLowerCase().includes(q));
    return ALL_DISTRICTS_DATA.filter(d => d.name.toLowerCase().includes(q) || d.state.toLowerCase().includes(q));
  }, [compareMode, leftSearch]);

  const filteredRightList = useMemo(() => {
    const q = rightSearch.toLowerCase();
    if (compareMode === 'mp') return masterMpsData.filter(m => m.name.toLowerCase().includes(q) || m.state.toLowerCase().includes(q) || (m.constituency && m.constituency.toLowerCase().includes(q)));
    if (compareMode === 'state') return all28StatesData.filter(s => s.name.toLowerCase().includes(q));
    return ALL_DISTRICTS_DATA.filter(d => d.name.toLowerCase().includes(q) || d.state.toLowerCase().includes(q));
  }, [compareMode, rightSearch]);

  /* ── Dynamic AI Comparison Calculations ── */
  const aiAnalysis = useMemo(() => {
    const utilDiff = (leftData.utilization - rightData.utilization).toFixed(1);
    const pendDiff = leftData.pendingWorks - rightData.pendingWorks;
    const pendPctDiff = rightData.pendingWorks > 0 ? Math.round(Math.abs((pendDiff / rightData.pendingWorks) * 100)) : 0;
    const riskDiff = leftData.riskScore - rightData.riskScore;
    const compDiff = leftData.complianceScore - rightData.complianceScore;
    const delayDiff = (leftData.delayRate - rightData.delayRate).toFixed(1);
    const savingsDiff = (leftData.potentialSavings - rightData.potentialSavings).toFixed(2);

    const insights = [];

    // Utilization
    if (Math.abs(Number(utilDiff)) >= 0.5) {
      const better = Number(utilDiff) > 0 ? leftData.name : rightData.name;
      const worse = Number(utilDiff) > 0 ? rightData.name : leftData.name;
      insights.push({ type: 'positive', icon: '📈', text: `${better} performs ${Math.abs(Number(utilDiff))}% better in fund utilization compared to ${worse}.` });
    }

    // Pending Works
    if (pendDiff !== 0) {
      const fewer = pendDiff < 0 ? leftData.name : rightData.name;
      insights.push({ type: pendDiff < 0 ? 'positive' : 'warning', icon: '⚡', text: `${fewer} has ${Math.abs(pendDiff)} fewer pending works (${pendPctDiff}% leaner execution queue).` });
    }

    // Risk
    if (Math.abs(riskDiff) >= 5) {
      const riskier = riskDiff > 0 ? leftData.name : rightData.name;
      insights.push({ type: 'risk', icon: '🔴', text: `${riskier} has higher risk in delayed projects (+${Math.abs(riskDiff)} pts AI vulnerability index).` });
    }

    // Compliance
    if (Math.abs(compDiff) >= 3) {
      const better = compDiff > 0 ? leftData.name : rightData.name;
      insights.push({ type: 'positive', icon: '🛡️', text: `${better} leads in compliance & audit governance by ${Math.abs(compDiff)} points.` });
    }

    // Delay Rate
    if (Math.abs(Number(delayDiff)) >= 2) {
      const faster = Number(delayDiff) < 0 ? leftData.name : rightData.name;
      insights.push({ type: 'warning', icon: '⏱️', text: `${faster} shows ${Math.abs(Number(delayDiff))}% lower project delay rate, indicating faster milestone delivery.` });
    }

    // Anomalies
    const anomDiff = leftData.anomalies - rightData.anomalies;
    if (Math.abs(anomDiff) >= 2) {
      const cleaner = anomDiff < 0 ? leftData.name : rightData.name;
      insights.push({ type: anomDiff < 0 ? 'positive' : 'risk', icon: '🔍', text: `${cleaner} has ${Math.abs(anomDiff)} fewer AI-flagged anomalies, suggesting better financial hygiene.` });
    }

    // Recommendation
    let recommendation = '';
    const leftScore = (leftData.utilization * 0.3) + (leftData.complianceScore * 0.25) + ((100 - leftData.riskScore) * 0.2) + (leftData.avgProgress * 0.15) + ((100 - leftData.delayRate) * 0.1);
    const rightScore = (rightData.utilization * 0.3) + (rightData.complianceScore * 0.25) + ((100 - rightData.riskScore) * 0.2) + (rightData.avgProgress * 0.15) + ((100 - rightData.delayRate) * 0.1);

    if (leftScore > rightScore) {
      recommendation = `Based on multi-dimensional AI synthesis, ${leftData.name} demonstrates stronger overall execution performance with a composite score of ${leftScore.toFixed(1)} vs ${rightScore.toFixed(1)}. ${rightData.name} should focus on improving ${rightData.utilization < leftData.utilization ? 'fund utilization velocity' : 'compliance adherence'} to close the performance gap.`;
    } else {
      recommendation = `Based on multi-dimensional AI synthesis, ${rightData.name} leads with a composite score of ${rightScore.toFixed(1)} vs ${leftScore.toFixed(1)}. ${leftData.name} shows opportunity for improvement in ${leftData.riskScore > rightData.riskScore ? 'risk mitigation and delay management' : 'expenditure acceleration and audit compliance'}.`;
    }

    const confidence = Math.min(97, Math.max(82, 94 + Math.round((Math.abs(leftScore - rightScore)) / 5)));

    return { insights, recommendation, confidence, leftScore: leftScore.toFixed(1), rightScore: rightScore.toFixed(1) };
  }, [leftData, rightData]);

  /* ── Chart Datasets ── */
  const radarData = useMemo(() => [
    { subject: 'Fund Utilization', A: leftData.utilization, B: rightData.utilization, fullMark: 100 },
    { subject: 'Work Progress', A: leftData.avgProgress, B: rightData.avgProgress, fullMark: 100 },
    { subject: 'Compliance', A: leftData.complianceScore, B: rightData.complianceScore, fullMark: 100 },
    { subject: 'Risk Safety', A: Math.max(0, 100 - leftData.riskScore), B: Math.max(0, 100 - rightData.riskScore), fullMark: 100 },
    { subject: 'Timeline', A: Math.max(0, 100 - leftData.delayRate), B: Math.max(0, 100 - rightData.delayRate), fullMark: 100 },
    { subject: 'Audit Clean', A: Math.max(0, 100 - leftData.anomalies * 5), B: Math.max(0, 100 - rightData.anomalies * 5), fullMark: 100 }
  ], [leftData, rightData]);

  const barComparisonData = useMemo(() => [
    { name: 'Fund Util. (%)', [leftData.name]: leftData.utilization, [rightData.name]: rightData.utilization },
    { name: 'Avg Progress (%)', [leftData.name]: leftData.avgProgress, [rightData.name]: rightData.avgProgress },
    { name: 'Compliance', [leftData.name]: leftData.complianceScore, [rightData.name]: rightData.complianceScore },
    { name: 'Delay Rate (%)', [leftData.name]: leftData.delayRate, [rightData.name]: rightData.delayRate },
    { name: 'Risk Score', [leftData.name]: leftData.riskScore, [rightData.name]: rightData.riskScore }
  ], [leftData, rightData]);

  // Timeline / trend data
  const timelineData = useMemo(() => {
    const months = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
    return months.map((m, i) => ({
      month: m,
      [leftData.name]: leftData.fundTrend[i] || 0,
      [rightData.name]: rightData.fundTrend[i] || 0
    }));
  }, [leftData, rightData]);

  // Fund Journey flow stages
  const flowStages = [
    {
      step: '1. Fund Allocation', icon: <DollarSign size={16} />, desc: 'Sanctioned MPLADS Capital',
      valA: `₹${leftData.allocated} Cr`, valB: `₹${rightData.allocated} Cr`,
      diffText: leftData.allocated === rightData.allocated ? 'Equal Allocation' : `Δ ₹${Math.abs(leftData.allocated - rightData.allocated).toFixed(1)} Cr`,
      diffType: 'neutral', pctA: 100, pctB: 100
    },
    {
      step: '2. Project Sanction', icon: <CheckCircle2 size={16} />, desc: 'Approved Physical Works',
      valA: `${leftData.totalWorks} Works`, valB: `${rightData.totalWorks} Works`,
      diffText: `Δ ${Math.abs(leftData.totalWorks - rightData.totalWorks)} Works`,
      diffType: 'neutral', pctA: 100, pctB: 100
    },
    {
      step: '3. Fund Utilization', icon: <Activity size={16} />, desc: 'Expenditure ÷ Allocation',
      valA: `${leftData.utilization}%`, valB: `${rightData.utilization}%`,
      diffText: `${(leftData.utilization - rightData.utilization) >= 0 ? '+' : ''}${(leftData.utilization - rightData.utilization).toFixed(1)}%`,
      diffType: (leftData.utilization - rightData.utilization) >= 0 ? 'left' : 'right',
      pctA: leftData.utilization, pctB: rightData.utilization
    },
    {
      step: '4. Work Progress', icon: <Layers size={16} />, desc: 'Average Execution Milestone',
      valA: `${leftData.avgProgress}%`, valB: `${rightData.avgProgress}%`,
      diffText: `${(leftData.avgProgress - rightData.avgProgress) >= 0 ? '+' : ''}${(leftData.avgProgress - rightData.avgProgress).toFixed(1)}%`,
      diffType: (leftData.avgProgress - rightData.avgProgress) >= 0 ? 'left' : 'right',
      pctA: leftData.avgProgress, pctB: rightData.avgProgress
    },
    {
      step: '5. Completion', icon: <Award size={16} />, desc: 'Completed vs Pending Assets',
      valA: `${leftData.completedWorks} (${Math.round((leftData.completedWorks / leftData.totalWorks) * 100)}%)`,
      valB: `${rightData.completedWorks} (${Math.round((rightData.completedWorks / rightData.totalWorks) * 100)}%)`,
      diffText: `${Math.abs(leftData.completedWorks - rightData.completedWorks)} Works Lead`,
      diffType: leftData.completedWorks >= rightData.completedWorks ? 'left' : 'right',
      pctA: (leftData.completedWorks / leftData.totalWorks) * 100, pctB: (rightData.completedWorks / rightData.totalWorks) * 100
    }
  ];

  // 11 key metrics for head-to-head
  const metricsGrid = [
    { icon: <DollarSign size={16} />, label: 'Fund Allocation', valA: `₹${leftData.allocated} Cr`, valB: `₹${rightData.allocated} Cr`, numA: leftData.allocated, numB: rightData.allocated, higher: true, unit: 'Cr' },
    { icon: <TrendingUp size={16} />, label: 'Expenditure', valA: `₹${leftData.expenditure} Cr`, valB: `₹${rightData.expenditure} Cr`, numA: leftData.expenditure, numB: rightData.expenditure, higher: true, unit: 'Cr' },
    { icon: <Award size={16} />, label: 'Fund Utilization', valA: `${leftData.utilization}%`, valB: `${rightData.utilization}%`, numA: leftData.utilization, numB: rightData.utilization, higher: true, unit: '%' },
    { icon: <CheckCircle2 size={16} />, label: 'Completed Works', valA: `${leftData.completedWorks}`, valB: `${rightData.completedWorks}`, numA: leftData.completedWorks, numB: rightData.completedWorks, higher: true },
    { icon: <Clock size={16} />, label: 'Pending Works', valA: `${leftData.pendingWorks}`, valB: `${rightData.pendingWorks}`, numA: leftData.pendingWorks, numB: rightData.pendingWorks, higher: false },
    { icon: <Layers size={16} />, label: 'Avg Progress', valA: `${leftData.avgProgress}%`, valB: `${rightData.avgProgress}%`, numA: leftData.avgProgress, numB: rightData.avgProgress, higher: true, unit: '%' },
    { icon: <ShieldAlert size={16} />, label: 'Risk Score', valA: `${leftData.riskScore}`, valB: `${rightData.riskScore}`, numA: leftData.riskScore, numB: rightData.riskScore, higher: false },
    { icon: <ShieldCheck size={16} />, label: 'Compliance Score', valA: `${leftData.complianceScore}/100`, valB: `${rightData.complianceScore}/100`, numA: leftData.complianceScore, numB: rightData.complianceScore, higher: true },
    { icon: <AlertTriangle size={16} />, label: 'Delay Rate', valA: `${leftData.delayRate}%`, valB: `${rightData.delayRate}%`, numA: leftData.delayRate, numB: rightData.delayRate, higher: false, unit: '%' },
    { icon: <Flame size={16} />, label: 'AI Anomalies', valA: `${leftData.anomalies} flags`, valB: `${rightData.anomalies} flags`, numA: leftData.anomalies, numB: rightData.anomalies, higher: false },
    { icon: <DollarSign size={16} />, label: 'Potential Savings', valA: `₹${leftData.potentialSavings} Cr`, valB: `₹${rightData.potentialSavings} Cr`, numA: leftData.potentialSavings, numB: rightData.potentialSavings, higher: false, unit: 'Cr' },
  ];

  /* ── Dropdown Renderer ── */
  const renderDropdown = (side) => {
    const isLeft = side === 'left';
    const open = isLeft ? leftDropdownOpen : rightDropdownOpen;
    const setOpen = isLeft ? setLeftDropdownOpen : setRightDropdownOpen;
    const search = isLeft ? leftSearch : rightSearch;
    const setSearch = isLeft ? setLeftSearch : setRightSearch;
    const data = isLeft ? leftData : rightData;
    const filtered = isLeft ? filteredLeftList : filteredRightList;
    const ref = isLeft ? leftRef : rightRef;

    return (
      <div className="custom-dropdown-container" ref={ref}>
        <button className="dropdown-trigger-btn" onClick={() => setOpen(!open)}>
          <span>{data.name}</span>
          <ChevronDown size={16} className={`dd-chevron ${open ? 'open' : ''}`} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div className="compare-dropdown-menu" initial={{ opacity: 0, y: 5, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 5, scale: 0.98 }} transition={{ duration: 0.2 }}>
              <div className="dropdown-search-wrap">
                <Search size={14} />
                <input type="text" placeholder={`Search ${compareMode === 'mp' ? 'MP' : compareMode === 'state' ? 'State' : 'District'}...`} value={search} onChange={(e) => setSearch(e.target.value)} autoFocus />
              </div>
              <div className="dropdown-options-list">
                {filtered.length === 0 && <div className="dropdown-empty">No results found</div>}
                {filtered.map((item) => {
                  const isSelected = (compareMode === 'mp' && (isLeft ? leftMpId : rightMpId) === item.id)
                    || (compareMode === 'state' && (isLeft ? leftStateName : rightStateName) === item.name)
                    || (compareMode === 'district' && (isLeft ? leftDistId : rightDistId) === item.id);
                  return (
                    <div
                      key={item.id || item.name}
                      className={`dropdown-option-item ${isSelected ? 'selected' : ''}`}
                      onClick={() => {
                        if (compareMode === 'mp') { isLeft ? setLeftMpId(item.id) : setRightMpId(item.id); }
                        else if (compareMode === 'state') { isLeft ? setLeftStateName(item.name) : setRightStateName(item.name); }
                        else { isLeft ? setLeftDistId(item.id) : setRightDistId(item.id); }
                        setOpen(false);
                        setSearch('');
                      }}
                    >
                      <div className="opt-avatar">{item.avatar || item.code || item.name.substring(0, 2)}</div>
                      <div className="opt-meta">
                        <span className="opt-title">{item.name}</span>
                        <span className="opt-sub">{item.constituency ? `${item.constituency}, ` : ''}{item.state || `Code: ${item.code}`}</span>
                      </div>
                      {isSelected && <CheckCircle2 size={14} className="opt-check" />}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  /* ── Winner badge for metric cards ── */
  const getWinner = (numA, numB, higherIsBetter) => {
    if (numA === numB) return 'tie';
    if (higherIsBetter) return numA > numB ? 'left' : 'right';
    return numA < numB ? 'left' : 'right';
  };

  return (
    <div className="page-container compare-layout">
      {/* Header Banner */}
      <div className="compare-header-row">
        <div>
          <PageHeader
            title="Multi-Vector Performance Comparison"
            subtitle="Deep comparative intelligence across Parliamentarians, States, and Districts with AI analytics."
          />
        </div>
        <div className="compare-mode-switch">
          {[
            { key: 'mp', icon: <Users size={16} />, label: 'MP vs MP' },
            { key: 'state', icon: <Map size={16} />, label: 'State vs State' },
            { key: 'district', icon: <MapPin size={16} />, label: 'District vs District' }
          ].map(m => (
            <button key={m.key} className={`mode-btn ${compareMode === m.key ? 'active' : ''}`} onClick={() => setCompareMode(m.key)}>
              {m.icon}<span>{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ═══════════ Entity Selectors ═══════════ */}
      <div className="compare-selection-card">
        {/* Left Entity */}
        <motion.div className="entity-selector-box left-box" layout>
          <div className="selector-header">
            <span className="entity-pill left-pill">Entity A (Primary)</span>
            {renderDropdown('left')}
          </div>
          <div className="entity-hero-summary">
            <div className="entity-avatar left-avatar">{leftData.avatar}</div>
            <div className="entity-hero-info">
              <h2 className="entity-name">{leftData.name}</h2>
              <p className="entity-sub">{leftData.subtitle}</p>
              <div className="entity-tags-row">
                <span className="entity-tag">{leftData.tag}</span>
                <span className="score-pill">Score: {aiAnalysis.leftScore}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* VS Orb */}
        <div className="compare-vs-orb-wrapper">
          <div className="vs-orb-line" />
          <div className="vs-orb">
            <motion.span animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}>VS</motion.span>
          </div>
        </div>

        {/* Right Entity */}
        <motion.div className="entity-selector-box right-box" layout>
          <div className="selector-header">
            <span className="entity-pill right-pill">Entity B (Benchmark)</span>
            {renderDropdown('right')}
          </div>
          <div className="entity-hero-summary">
            <div className="entity-avatar right-avatar">{rightData.avatar}</div>
            <div className="entity-hero-info">
              <h2 className="entity-name">{rightData.name}</h2>
              <p className="entity-sub">{rightData.subtitle}</p>
              <div className="entity-tags-row">
                <span className="entity-tag">{rightData.tag}</span>
                <span className="score-pill">Score: {aiAnalysis.rightScore}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ═══════════ Performance Score Meters & Comparison Rings ═══════════ */}
      <div className="perf-rings-section">
        <div className="section-title-row">
          <Gauge size={20} className="section-icon" />
          <h3>Performance Score Meters & Comparison Rings</h3>
        </div>
        <div className="perf-rings-grid">
          {/* Left Performance Meter */}
          <div className="meter-card left-glow">
            <PerformanceMeter value={leftData.complianceScore} label={leftData.name} color="#a78bfa" />
          </div>

          {/* Comparison Rings */}
          <div className="comparison-rings-panel">
            <ComparisonRing leftVal={leftData.utilization} rightVal={rightData.utilization} leftLabel={leftData.name} rightLabel={rightData.name} label="Utilization %" />
            <ComparisonRing leftVal={leftData.avgProgress} rightVal={rightData.avgProgress} leftLabel={leftData.name} rightLabel={rightData.name} label="Progress %" />
            <ComparisonRing leftVal={100 - leftData.riskScore} rightVal={100 - rightData.riskScore} leftLabel={leftData.name} rightLabel={rightData.name} label="Risk Safety" />
            <ComparisonRing leftVal={100 - leftData.delayRate} rightVal={100 - rightData.delayRate} leftLabel={leftData.name} rightLabel={rightData.name} label="On-time %" />
          </div>

          {/* Right Performance Meter */}
          <div className="meter-card right-glow">
            <PerformanceMeter value={rightData.complianceScore} label={rightData.name} color="#22d3ee" />
          </div>
        </div>
      </div>

      {/* ═══════════ AI Comparison Intelligence ═══════════ */}
      <motion.div className="ai-comparison-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <div className="ai-comp-header">
          <div className="ai-comp-title-group">
            <div className="ai-icon-bubble">
              <BrainCircuit size={22} />
            </div>
            <div>
              <h3>AI PERFORMANCE ANALYSIS & SYNTHESIS</h3>
              <p>Autonomous multi-vector inference engine evaluating capital risk, speed & governance</p>
            </div>
          </div>
          <div className="ai-conf-badge-wrap">
            <div className="ai-conf-badge">
              <Sparkles size={14} />
              <span>AI Confidence: {aiAnalysis.confidence}%</span>
            </div>
            <div className="ai-score-chips">
              <span className="score-chip left-chip">{leftData.name}: {aiAnalysis.leftScore}</span>
              <span className="score-chip right-chip">{rightData.name}: {aiAnalysis.rightScore}</span>
            </div>
          </div>
        </div>

        <div className="ai-comp-body">
          <div className="ai-bullets-grid">
            {aiAnalysis.insights.map((ins, idx) => (
              <motion.div key={idx} className={`ai-bullet-item ${ins.type}`} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + idx * 0.1 }}>
                <span className="bullet-emoji">{ins.icon}</span>
                <p>{ins.text}</p>
              </motion.div>
            ))}
          </div>
          <div className="ai-recommendation-box">
            <div className="rec-header">
              <Zap size={16} />
              <span>AI Comparative Recommendation</span>
            </div>
            <p className="rec-text">{aiAnalysis.recommendation}</p>
          </div>
        </div>
      </motion.div>

      {/* ═══════════ Risk Heatmap ═══════════ */}
      <div className="risk-heatmap-section">
        <div className="section-title-row">
          <Flame size={20} className="section-icon" />
          <h3>Risk Heatmap — Multi-Dimensional Threat Assessment</h3>
        </div>
        <div className="heatmap-comparison">
          <div className="heatmap-entity">
            <h4 className="heatmap-entity-title left-text">{leftData.name}</h4>
            <div className="heatmap-grid">
              <RiskHeatCell label="Risk Score" val={leftData.riskScore} />
              <RiskHeatCell label="Delay Rate" val={leftData.delayRate} />
              <RiskHeatCell label="Anomalies" val={leftData.anomalies} maxVal={20} />
              <RiskHeatCell label="Pending %" val={Number(((leftData.pendingWorks / leftData.totalWorks) * 100).toFixed(1))} />
              <RiskHeatCell label="Unspent %" val={Number((100 - leftData.utilization).toFixed(1))} />
              <RiskHeatCell label="Savings ₹Cr" val={leftData.potentialSavings} maxVal={5} />
            </div>
          </div>
          <div className="heatmap-vs-divider">
            <div className="hm-vs-badge">VS</div>
          </div>
          <div className="heatmap-entity">
            <h4 className="heatmap-entity-title right-text">{rightData.name}</h4>
            <div className="heatmap-grid">
              <RiskHeatCell label="Risk Score" val={rightData.riskScore} />
              <RiskHeatCell label="Delay Rate" val={rightData.delayRate} />
              <RiskHeatCell label="Anomalies" val={rightData.anomalies} maxVal={20} />
              <RiskHeatCell label="Pending %" val={Number(((rightData.pendingWorks / rightData.totalWorks) * 100).toFixed(1))} />
              <RiskHeatCell label="Unspent %" val={Number((100 - rightData.utilization).toFixed(1))} />
              <RiskHeatCell label="Savings ₹Cr" val={rightData.potentialSavings} maxVal={5} />
            </div>
          </div>
        </div>
      </div>

      {/* ═══════════ 11 Metric Head-to-Head ═══════════ */}
      <div className="metrics-comparison-container">
        <div className="section-title-row">
          <SlidersHorizontal size={20} className="section-icon" />
          <h3>Head-to-Head Key Indicators & Discrepancies</h3>
        </div>
        <div className="metrics-cards-grid">
          {metricsGrid.map((met, idx) => {
            const winner = getWinner(met.numA, met.numB, met.higher);
            const diff = Math.abs(met.numA - met.numB);
            return (
              <motion.div key={idx} className={`metric-compare-card ${winner === 'left' ? 'left-winner' : winner === 'right' ? 'right-winner' : ''}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * idx }}>
                <div className="mc-header">
                  <span className="mc-icon">{met.icon}</span>
                  <span>{met.label}</span>
                </div>
                <div className="mc-values-row">
                  <div className={`mc-val-box left ${winner === 'left' ? 'is-winner' : ''}`}>
                    <span className="mc-val">{met.valA}</span>
                    <span className="mc-lbl">{leftData.name}</span>
                    {winner === 'left' && <span className="winner-badge">✦ LEAD</span>}
                  </div>
                  <div className={`mc-val-box right ${winner === 'right' ? 'is-winner' : ''}`}>
                    <span className="mc-val">{met.valB}</span>
                    <span className="mc-lbl">{rightData.name}</span>
                    {winner === 'right' && <span className="winner-badge">✦ LEAD</span>}
                  </div>
                </div>
                {/* Animated comparison bar */}
                <div className="mc-bar-wrap">
                  <div className="mc-bar-track">
                    <motion.div className="mc-bar-fill left-fill" initial={{ width: 0 }} animate={{ width: `${met.higher ? (met.numA / Math.max(met.numA, met.numB, 1)) * 100 : (1 - met.numA / Math.max(met.numA + met.numB, 1)) * 100}%` }} transition={{ duration: 1, delay: 0.1 * idx }} />
                  </div>
                  <div className="mc-bar-track">
                    <motion.div className="mc-bar-fill right-fill" initial={{ width: 0 }} animate={{ width: `${met.higher ? (met.numB / Math.max(met.numA, met.numB, 1)) * 100 : (1 - met.numB / Math.max(met.numA + met.numB, 1)) * 100}%` }} transition={{ duration: 1, delay: 0.1 * idx }} />
                  </div>
                </div>
                <div className={`mc-diff-badge ${winner === 'tie' ? 'neutral' : winner === 'left' ? 'left-lead' : 'right-lead'}`}>
                  {winner === 'tie' ? 'Parity' : `Δ ${diff.toFixed(met.unit === '%' || met.unit === 'Cr' ? 1 : 0)}${met.unit ? ' ' + met.unit : ''}`}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ═══════════ Visualizations Tabs ═══════════ */}
      <div className="viz-tabs-section">
        <div className="section-title-row">
          <BarChart3 size={20} className="section-icon" />
          <h3>Advanced Data Visualizations</h3>
        </div>
        <div className="viz-tab-switch">
          {[
            { key: 'radar', label: 'Radar Profile', icon: <Target size={14} /> },
            { key: 'bars', label: 'Animated Bars', icon: <BarChart3 size={14} /> },
            { key: 'timeline', label: 'Timeline Chart', icon: <Timer size={14} /> }
          ].map(t => (
            <button key={t.key} className={`viz-tab-btn ${activeVizTab === t.key ? 'active' : ''}`} onClick={() => setActiveVizTab(t.key)}>
              {t.icon}<span>{t.label}</span>
            </button>
          ))}
        </div>

        <div className="viz-chart-area">
          <AnimatePresence mode="wait">
            {activeVizTab === 'radar' && (
              <motion.div key="radar" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="viz-chart-card">
                <div className="chart-card-inner">
                  <h4>Multi-Dimensional Radar Profile</h4>
                  <p className="chart-subtitle">Holistic 6-axis operational comparison between both entities</p>
                  <ResponsiveContainer width="100%" height={380}>
                    <RadarChart data={radarData} outerRadius={120}>
                      <PolarGrid stroke="rgba(255, 255, 255, 0.1)" />
                      <PolarAngleAxis dataKey="subject" stroke="var(--text-secondary)" fontSize={11} />
                      <PolarRadiusAxis stroke="rgba(255, 255, 255, 0.05)" domain={[0, 100]} />
                      <Radar name={leftData.name} dataKey="A" stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.4} strokeWidth={2.5} animationDuration={1500} />
                      <Radar name={rightData.name} dataKey="B" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.35} strokeWidth={2.5} animationDuration={1500} />
                      <Legend verticalAlign="bottom" height={36} formatter={(value) => <span style={{ color: 'var(--text-primary)', fontSize: '0.8rem' }}>{value}</span>} />
                      <Tooltip content={<CustomTooltip />} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            )}

            {activeVizTab === 'bars' && (
              <motion.div key="bars" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="viz-chart-card">
                <div className="chart-card-inner">
                  <h4>Core Operational Metric Discrepancies</h4>
                  <p className="chart-subtitle">Side-by-side animated benchmark across utilization, progress & risk</p>
                  <ResponsiveContainer width="100%" height={380}>
                    <BarChart data={barComparisonData} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" vertical={false} />
                      <XAxis dataKey="name" stroke="var(--text-tertiary)" fontSize={11} />
                      <YAxis stroke="var(--text-tertiary)" fontSize={11} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend verticalAlign="bottom" height={36} formatter={(value) => <span style={{ color: 'var(--text-primary)', fontSize: '0.8rem' }}>{value}</span>} />
                      <Bar dataKey={leftData.name} fill="#7c4dff" radius={[6, 6, 0, 0]} animationDuration={1200}>
                        {barComparisonData.map((entry, index) => (
                          <Cell key={`cell-a-${index}`} fill={`rgba(124, 77, 255, ${0.6 + (index * 0.1)})`} />
                        ))}
                      </Bar>
                      <Bar dataKey={rightData.name} fill="#22d3ee" radius={[6, 6, 0, 0]} animationDuration={1200}>
                        {barComparisonData.map((entry, index) => (
                          <Cell key={`cell-b-${index}`} fill={`rgba(34, 211, 238, ${0.6 + (index * 0.1)})`} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            )}

            {activeVizTab === 'timeline' && (
              <motion.div key="timeline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="viz-chart-card">
                <div className="chart-card-inner">
                  <h4>Fund Disbursement Timeline</h4>
                  <p className="chart-subtitle">6-month expenditure trajectory comparison (₹ Cr cumulative)</p>
                  <ResponsiveContainer width="100%" height={380}>
                    <AreaChart data={timelineData} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
                      <defs>
                        <linearGradient id="leftGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="rightGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
                      <XAxis dataKey="month" stroke="var(--text-tertiary)" fontSize={12} />
                      <YAxis stroke="var(--text-tertiary)" fontSize={11} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend verticalAlign="bottom" height={36} formatter={(value) => <span style={{ color: 'var(--text-primary)', fontSize: '0.8rem' }}>{value}</span>} />
                      <Area type="monotone" dataKey={leftData.name} stroke="#a78bfa" fill="url(#leftGrad)" strokeWidth={2.5} dot={{ r: 4, fill: '#a78bfa' }} animationDuration={1500} />
                      <Area type="monotone" dataKey={rightData.name} stroke="#22d3ee" fill="url(#rightGrad)" strokeWidth={2.5} dot={{ r: 4, fill: '#22d3ee' }} animationDuration={1500} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ═══════════ Animated Fund Journey Flow ═══════════ */}
      <div className="fund-journey-card">
        <div className="journey-header">
          <div className="journey-title-group">
            <div className="journey-icon-wrap"><Zap size={20} /></div>
            <div>
              <h3>Fund Journey & Milestone Flow Comparison</h3>
              <p>End-to-end lifecycle progression from central capital sanction to ground asset commissioning</p>
            </div>
          </div>
          <div className="flow-legend">
            <span className="legend-dot left-dot" /> <span>{leftData.name}</span>
            <span className="legend-dot right-dot" /> <span>{rightData.name}</span>
          </div>
        </div>

        <div className="journey-flow-steps">
          {flowStages.map((stage, idx) => (
            <motion.div key={idx} className="journey-flow-step" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 * idx, duration: 0.4 }}>
              <div className="step-marker-col">
                <div className="step-number">
                  {stage.icon}
                </div>
                {idx < flowStages.length - 1 && (
                  <div className="step-connector">
                    <motion.div className="step-connector-fill" initial={{ height: 0 }} animate={{ height: '100%' }} transition={{ delay: 0.15 * idx + 0.3, duration: 0.6 }} />
                  </div>
                )}
              </div>

              <div className="step-content-card">
                <div className="step-top-row">
                  <h4 className="step-title">{stage.step}</h4>
                  <span className="step-desc">{stage.desc}</span>
                </div>

                <div className="step-comparison-split">
                  <div className="step-val-box left-step-box">
                    <span className="step-val-lbl">{leftData.name}</span>
                    <span className="step-val-data">{stage.valA}</span>
                    {/* Progress bar */}
                    <div className="step-mini-bar">
                      <motion.div className="step-mini-fill left-fill" initial={{ width: 0 }} animate={{ width: `${stage.pctA}%` }} transition={{ delay: 0.2 * idx, duration: 0.8 }} />
                    </div>
                  </div>

                  <div className="step-diff-pill">
                    <span className={`diff-tag ${stage.diffType}`}>
                      {stage.diffType === 'left' && <ArrowUpRight size={12} />}
                      {stage.diffType === 'right' && <ArrowDownRight size={12} />}
                      {stage.diffText}
                    </span>
                  </div>

                  <div className="step-val-box right-step-box">
                    <span className="step-val-lbl">{rightData.name}</span>
                    <span className="step-val-data">{stage.valB}</span>
                    <div className="step-mini-bar">
                      <motion.div className="step-mini-fill right-fill" initial={{ width: 0 }} animate={{ width: `${stage.pctB}%` }} transition={{ delay: 0.2 * idx, duration: 0.8 }} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
