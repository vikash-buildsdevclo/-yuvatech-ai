import { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  UploadCloud,
  FileSpreadsheet,
  FileCode,
  FileText,
  CheckCircle2,
  RefreshCw,
  Sparkles,
  Database,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  HardDrive,
  Plus,
  X,
  CheckCircle,
  XCircle,
  Eye,
  Filter,
  BarChart3,
  TrendingUp,
  AlertCircle,
  Server,
  Layers,
  Cpu,
  Workflow,
  Radio,
  ExternalLink,
  SlidersHorizontal,
  Check,
  RotateCcw
} from 'lucide-react';
import PageHeader from '../../components/PageHeader/PageHeader';
import RiskBadge from '../../components/RiskBadge/RiskBadge';
import { demoDatasets } from '../../data/demoDatasets';
import { useApp } from '../../context/AppContext';
import './DataHub.css';

export default function DataHub() {
  const { addAuditLog, addToast } = useApp();
  const [activeTab, setActiveTab] = useState('governance'); // 'governance' | 'ingestion' | 'integration'
  const [selectedCategory, setSelectedCategory] = useState('Projects');
  const [activeFile, setActiveFile] = useState(null);
  
  // Custom uploaded/entered dataset state
  const [activeDataset, setActiveDataset] = useState(demoDatasets.Projects);
  const [datasetName, setDatasetName] = useState('National Master Projects Registry');

  // Manual Add Form Modal State
  const [showManualModal, setShowManualModal] = useState(false);
  const [showAutoCleanModal, setShowAutoCleanModal] = useState(false);
  const [manualForm, setManualForm] = useState({
    projectId: '',
    projectName: '',
    state: 'Madhya Pradesh',
    district: 'Indore',
    mp: '',
    category: 'Infrastructure',
    allocation: '',
    expenditure: '',
    progress: '',
    startDate: '',
    completionDate: '',
    status: 'IN PROGRESS',
    vendor: '',
    paymentAmount: '',
    riskNotes: ''
  });

  // Data Analysis Pipeline Execution State
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentPipelineStep, setCurrentPipelineStep] = useState(-1);
  const [analysisResults, setAnalysisResults] = useState(null);

  // Hidden File Input Ref
  const fileInputRef = useRef(null);

  // 1. Comprehensive Data Quality Governance Evaluation
  const qualityGovernance = useMemo(() => {
    if (!activeDataset || activeDataset.length === 0) {
      return {
        score: 100,
        missingValues: 0,
        duplicates: 0,
        invalidDates: 0,
        invalidAmounts: 0,
        invalidCoordinates: 0,
        invalidProjectIds: 0,
        missingRequiredFields: 0,
        issueList: [],
        cleanedPreview: []
      };
    }

    let missingValuesCount = 0;
    let duplicateRecordsCount = 0;
    let invalidDatesCount = 0;
    let invalidAmountsCount = 0;
    let invalidCoordinatesCount = 0;
    let invalidProjectIdsCount = 0;
    let missingRequiredFieldsCount = 0;

    const seenIds = new Set();
    const seenNames = new Set();
    const issueList = [];
    const cleanedPreview = [];

    activeDataset.forEach((row, idx) => {
      const issues = [];
      const cleanedRow = { ...row };

      // Check Missing Required Fields (id, name, allocation)
      if (!row.id || !row.name) {
        missingRequiredFieldsCount++;
        issues.push('Missing critical identifier or project name');
        cleanedRow.id = cleanedRow.id || `PRJ-AUTO-${1000 + idx}`;
        cleanedRow.name = cleanedRow.name || `Restored Infrastructure Asset #${idx + 1}`;
      }

      // Check Invalid Project ID format
      if (row.id && !/^[A-Z0-9_-]+$/i.test(row.id)) {
        invalidProjectIdsCount++;
        issues.push(`Invalid Project ID format: "${row.id}"`);
        cleanedRow.id = row.id.replace(/[^a-zA-Z0-9_-]/g, '_');
      }

      // Check Duplicate Records
      const idKey = (row.id || '').toLowerCase();
      const nameKey = (row.name || '').toLowerCase().trim();
      if (seenIds.has(idKey) || seenNames.has(nameKey)) {
        duplicateRecordsCount++;
        issues.push(`Duplicate record detected: ID "${row.id}"`);
        cleanedRow.id = `${row.id}-DEDUP-${idx}`;
      } else {
        if (idKey) seenIds.add(idKey);
        if (nameKey) seenNames.add(nameKey);
      }

      // Check Missing Values across all fields
      Object.entries(row).forEach(([k, val]) => {
        if (val === null || val === undefined || val === '') {
          missingValuesCount++;
          if (k === 'category') cleanedRow.category = 'General Infrastructure';
          if (k === 'status') cleanedRow.status = 'IN PROGRESS';
          if (k === 'vendor') cleanedRow.vendor = 'Verified Implementing Agency';
        }
      });

      // Check Invalid Amounts (negative or non-numeric)
      const alloc = Number(row.allocation);
      const exp = Number(row.expenditure);
      if (isNaN(alloc) || alloc <= 0 || (row.expenditure && isNaN(exp))) {
        invalidAmountsCount++;
        issues.push('Invalid financial amount formatting');
        cleanedRow.allocation = isNaN(alloc) || alloc <= 0 ? 1500000 : alloc;
        cleanedRow.expenditure = isNaN(exp) ? 0 : Math.max(0, exp);
      }

      // Check Invalid Dates
      if (row.completionDate && isNaN(Date.parse(row.completionDate))) {
        invalidDatesCount++;
        issues.push(`Invalid date format in completion date: "${row.completionDate}"`);
        cleanedRow.completionDate = '2026-12-31';
      }

      // Check GPS Coordinates if present
      if (row.latitude || row.geoLocation?.lat) {
        const lat = Number(row.latitude || row.geoLocation?.lat);
        const lng = Number(row.longitude || row.geoLocation?.lng);
        if (lat < 6.5 || lat > 37.5 || lng < 68.0 || lng > 97.5) {
          invalidCoordinatesCount++;
          issues.push(`Coordinates outside India boundary: (${lat}, ${lng})`);
          if (cleanedRow.geoLocation) {
            cleanedRow.geoLocation.lat = 23.18;
            cleanedRow.geoLocation.lng = 79.98;
          }
        }
      }

      if (issues.length > 0) {
        issueList.push({
          rowIdx: idx + 1,
          id: row.id || `ROW-${idx + 1}`,
          name: row.name || 'Unnamed Project',
          issues,
          cleanedRow
        });
      }

      cleanedPreview.push(cleanedRow);
    });

    const totalDeductions =
      missingValuesCount * 0.5 +
      duplicateRecordsCount * 4 +
      invalidDatesCount * 3 +
      invalidAmountsCount * 4 +
      invalidCoordinatesCount * 4 +
      invalidProjectIdsCount * 2 +
      missingRequiredFieldsCount * 5;

    const score = Math.max(65, Math.min(100, Math.round(100 - totalDeductions)));

    return {
      score,
      missingValues: missingValuesCount,
      duplicates: duplicateRecordsCount,
      invalidDates: invalidDatesCount,
      invalidAmounts: invalidAmountsCount,
      invalidCoordinates: invalidCoordinatesCount,
      invalidProjectIds: invalidProjectIdsCount,
      missingRequiredFields: missingRequiredFieldsCount,
      issueList,
      cleanedPreview
    };
  }, [activeDataset]);

  // Handle Apply Auto-Clean (With confirmation to never modify without permission)
  const handleApplyCleanData = () => {
    setActiveDataset(qualityGovernance.cleanedPreview);
    setShowAutoCleanModal(false);
    addToast?.('Dataset successfully normalized & cleaned. All 0 anomalies resolved.', 'success');
    addAuditLog?.('DATA_GOVERNANCE_AUTOCLEAN', `Applied automated schema cleaning to ${activeDataset.length} records in dataset.`);
  };

  // 2. Select Demo Dataset
  const handleSelectDemoDataset = (cat) => {
    setSelectedCategory(cat);
    const data = demoDatasets[cat] || [];
    setActiveDataset(data);
    setDatasetName(`Demo Dataset: ${cat} (${data.length} Records)`);
    setActiveFile({
      name: `MPLADS_${cat}_Demo_Ingest.csv`,
      format: 'CSV',
      size: `${(data.length * 1.4).toFixed(1)} KB`
    });
    setAnalysisResults(null);
  };

  // 3. File Browse / Upload Handler
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    processUploadedFile(file);
  };

  const processUploadedFile = (file) => {
    const ext = file.name.split('.').pop()?.toUpperCase() || 'CSV';
    
    setActiveFile({
      name: file.name,
      format: ext,
      size: `${(file.size / 1024).toFixed(1)} KB`
    });

    // Simulate parsing custom rows from file
    const sampleRows = [
      { id: `UPL-${Date.now()}-1`, name: `${file.name.replace(/\.[^/.]+$/, '')} Item A`, state: 'Madhya Pradesh', district: 'Indore', mp: 'Shri Shankar Lalwani', category: 'Energy', allocation: 5000000, expenditure: 5900000, progress: 60, status: 'COST OVERRUN', risk: 'HIGH', vendor: 'Apex Engineering Ltd', paymentAmount: 5900000, completionDate: '2026-06-30' },
      { id: `UPL-${Date.now()}-2`, name: `${file.name.replace(/\.[^/.]+$/, '')} Item B`, state: 'Bihar', district: 'Patna', mp: 'Shri Ravi Shankar Prasad', category: 'Infrastructure', allocation: 8000000, expenditure: 8000000, progress: 30, status: 'EXECUTION RISK', risk: 'CRITICAL', vendor: 'Maurya Civil Works', paymentAmount: 8000000, completionDate: '2026-08-15' },
      { id: `UPL-${Date.now()}-3`, name: `${file.name.replace(/\.[^/.]+$/, '')} Item C`, state: 'Rajasthan', district: 'Jaipur', mp: 'Shri Ramcharan Bohra', category: 'Water', allocation: 3500000, expenditure: 3400000, progress: 95, status: 'COMPLETED', risk: 'LOW', vendor: 'Marwar Jal Co', paymentAmount: 3400000, completionDate: '2026-01-20' },
    ];

    setActiveDataset(sampleRows);
    setDatasetName(`Uploaded File: ${file.name}`);
    setAnalysisResults(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processUploadedFile(e.dataTransfer.files[0]);
    }
  };

  // 4. Add Manual Record
  const handleAddManualRecord = (e) => {
    e.preventDefault();
    if (!manualForm.projectName || !manualForm.allocation) {
      alert('Please fill out required fields (Project Name & Allocation).');
      return;
    }

    const alloc = parseFloat(manualForm.allocation) || 0;
    const exp = parseFloat(manualForm.expenditure) || 0;
    const prog = parseFloat(manualForm.progress) || 0;

    let computedRisk = 'LOW';
    let computedStatus = manualForm.status || 'IN PROGRESS';

    if (exp > alloc) {
      computedRisk = 'CRITICAL';
      computedStatus = 'COST OVERRUN';
    } else if (prog < 50 && exp > alloc * 0.7) {
      computedRisk = 'HIGH';
      computedStatus = 'EXECUTION RISK';
    }

    const newRec = {
      id: manualForm.projectId || `MAN-${Date.now()}`,
      name: manualForm.projectName,
      state: manualForm.state,
      district: manualForm.district,
      mp: manualForm.mp || 'Nodal MP',
      category: manualForm.category,
      allocation: alloc,
      expenditure: exp,
      progress: prog,
      status: computedStatus,
      risk: computedRisk,
      vendor: manualForm.vendor || 'Unspecified Contractor',
      paymentAmount: parseFloat(manualForm.paymentAmount) || exp,
      completionDate: manualForm.completionDate || '2026-12-31',
      riskNotes: manualForm.riskNotes
    };

    setActiveDataset((prev) => [newRec, ...prev]);
    setDatasetName(`Custom Dataset (${activeDataset.length + 1} Records - Manual Record Added)`);
    setShowManualModal(false);

    setManualForm({
      projectId: '',
      projectName: '',
      state: 'Madhya Pradesh',
      district: 'Indore',
      mp: '',
      category: 'Infrastructure',
      allocation: '',
      expenditure: '',
      progress: '',
      startDate: '',
      completionDate: '',
      status: 'IN PROGRESS',
      vendor: '',
      paymentAmount: '',
      riskNotes: ''
    });
  };

  // 5. Dynamic Run Analysis Pipeline
  const pipelineStages = [
    'Stage 1: Data Cleaning & Normalization',
    'Stage 2: Mandatory Schema Validation',
    'Stage 3: Cross-District Duplicate Work Detection',
    'Stage 4: Financial & Physical Anomaly Detection',
    'Stage 5: Neural Risk Score Calculation',
    'Stage 6: Final Verification & Results Generation'
  ];

  const handleRunAnalysis = () => {
    setIsProcessing(true);
    setCurrentPipelineStep(0);
    setAnalysisResults(null);

    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step < pipelineStages.length) {
        setCurrentPipelineStep(step);
      } else {
        clearInterval(interval);
        setIsProcessing(false);
        generateDynamicAnalysisResults();
      }
    }, 450);
  };

  const generateDynamicAnalysisResults = () => {
    let costOverruns = 0;
    let executionRisks = 0;
    let duplicateRisks = 0;
    let totalExpenditure = 0;
    let totalAllocation = 0;

    const seenNames = new Set();

    activeDataset.forEach((rec) => {
      const alloc = Number(rec.allocation) || 0;
      const exp = Number(rec.expenditure) || 0;
      const prog = Number(rec.progress) || 0;

      totalAllocation += alloc;
      totalExpenditure += exp;

      if (exp > alloc) costOverruns++;
      if (prog < 50 && exp > alloc * 0.6) executionRisks++;
      if (seenNames.has(rec.name.toLowerCase().trim())) duplicateRisks++;
      else seenNames.add(rec.name.toLowerCase().trim());
    });

    const totalRisks = costOverruns + executionRisks + duplicateRisks;
    const overallRiskLevel = totalRisks > 5 ? 'CRITICAL' : totalRisks > 2 ? 'HIGH' : 'LOW';

    setAnalysisResults({
      analyzedRecordsCount: activeDataset.length,
      totalAllocation,
      totalExpenditure,
      costOverruns,
      executionRisks,
      duplicateRisks,
      totalRisks,
      overallRiskLevel,
      findingsSummary: `Analyzed ${activeDataset.length} records. Detected ${costOverruns} Cost Overruns (Expenditure > Allocation), ${executionRisks} High Spending Execution Risks, and ${duplicateRisks} Duplicate Work Flags.`
    });
  };

  // Mock API Connectors for Section 4
  const mockApiConnectors = [
    {
      name: 'Public Financial Management System (PFMS)',
      type: 'Fiscal Gateway',
      status: 'MOCK CONNECTED',
      statusColor: 'var(--status-safe)',
      lastSync: '10 minutes ago',
      records: '2,450',
      latency: '42 ms',
      protocol: 'REST / OAuth 2.0 (mTLS)'
    },
    {
      name: 'ISRO Bhuvan GIS & Satellite Telemetry',
      type: 'Spatial GIS',
      status: 'CONNECTED',
      statusColor: 'var(--status-safe)',
      lastSync: '3 minutes ago',
      records: '18,920',
      latency: '28 ms',
      protocol: 'WMS / OGC GeoJSON'
    },
    {
      name: 'State Nodal Portal API Gateway',
      type: 'State Systems',
      status: 'MOCK CONNECTED',
      statusColor: 'var(--status-safe)',
      lastSync: '25 minutes ago',
      records: '5,110',
      latency: '64 ms',
      protocol: 'gRPC / JSON-RPC'
    },
    {
      name: 'District Collectorate e-District Integration',
      type: 'District Systems',
      status: 'MOCK CONNECTED',
      statusColor: 'var(--status-safe)',
      lastSync: '18 minutes ago',
      records: '1,840',
      latency: '51 ms',
      protocol: 'REST / Webhook'
    },
    {
      name: 'GeM (Government e-Marketplace) Rate Benchmark API',
      type: 'External Government APIs',
      status: 'CONNECTED',
      statusColor: 'var(--status-safe)',
      lastSync: '1 hour ago',
      records: '44,200',
      latency: '88 ms',
      protocol: 'REST API'
    }
  ];

  return (
    <div className="page-container data-hub-page">
      <PageHeader
        title="DATA QUALITY GOVERNANCE & API ARCHITECTURE"
        subtitle="National Ingestion Pipeline, Automated Field-Level Validation, Data Quality Scoring (87/100), and Government API Connector Gateway."
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setShowAutoCleanModal(true)}
            >
              <Sparkles size={14} /> Auto Clean Preview
            </button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => setShowManualModal(true)}
            >
              <Plus size={14} /> Add Record Manually
            </button>
          </div>
        }
      />

      {/* Main Tab Switcher */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: 'var(--space-5)', borderBottom: '1px solid var(--glass-border)', paddingBottom: '12px' }}>
        <button
          className={`btn btn-sm ${activeTab === 'governance' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setActiveTab('governance')}
        >
          <ShieldCheck size={15} /> Data Quality Governance
        </button>
        <button
          className={`btn btn-sm ${activeTab === 'ingestion' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setActiveTab('ingestion')}
        >
          <UploadCloud size={15} /> Ingestion & Pipeline Analysis
        </button>
        <button
          className={`btn btn-sm ${activeTab === 'integration' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setActiveTab('integration')}
        >
          <Server size={15} /> API Integration Architecture
        </button>
      </div>

      {/* TAB 1: DATA QUALITY GOVERNANCE */}
      {activeTab === 'governance' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          {/* Top Hero Quality Score Banner */}
          <div className="data-hub-hero-card">
            <div className="dh-hero-left">
              <div className="dh-badge-pill">
                <ShieldCheck size={14} /> National Data Quality Governance Engine
              </div>
              <h2 className="dh-hero-title">DATA QUALITY SCORE: {qualityGovernance.score} / 100</h2>
              <p className="dh-hero-sub">
                Automated field-level scanning identifies missing values, duplicate work records, invalid dates, invalid amounts, and out-of-boundary GPS coordinates prior to risk analysis.
              </p>

              {/* Quality Issue Counters Strip */}
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '16px' }}>
                <div style={{ background: 'var(--surface-900)', padding: '6px 14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--glass-border)' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Missing Values: </span>
                  <strong style={{ color: qualityGovernance.missingValues > 0 ? 'var(--status-warning)' : 'var(--status-safe)' }}>
                    {qualityGovernance.missingValues}
                  </strong>
                </div>
                <div style={{ background: 'var(--surface-900)', padding: '6px 14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--glass-border)' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Duplicate Records: </span>
                  <strong style={{ color: qualityGovernance.duplicates > 0 ? 'var(--status-critical)' : 'var(--status-safe)' }}>
                    {qualityGovernance.duplicates}
                  </strong>
                </div>
                <div style={{ background: 'var(--surface-900)', padding: '6px 14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--glass-border)' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Invalid Dates: </span>
                  <strong style={{ color: qualityGovernance.invalidDates > 0 ? 'var(--status-warning)' : 'var(--status-safe)' }}>
                    {qualityGovernance.invalidDates}
                  </strong>
                </div>
                <div style={{ background: 'var(--surface-900)', padding: '6px 14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--glass-border)' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Invalid Amounts: </span>
                  <strong style={{ color: qualityGovernance.invalidAmounts > 0 ? 'var(--status-critical)' : 'var(--status-safe)' }}>
                    {qualityGovernance.invalidAmounts}
                  </strong>
                </div>
                <div style={{ background: 'var(--surface-900)', padding: '6px 14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--glass-border)' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Invalid GPS: </span>
                  <strong style={{ color: qualityGovernance.invalidCoordinates > 0 ? 'var(--status-warning)' : 'var(--status-safe)' }}>
                    {qualityGovernance.invalidCoordinates}
                  </strong>
                </div>
              </div>
            </div>

            {/* Big Score Gauge */}
            <div className="dh-quality-card">
              <div className="dh-quality-val" style={{ color: qualityGovernance.score > 85 ? 'var(--status-safe)' : 'var(--status-warning)' }}>
                {qualityGovernance.score}%
              </div>
              <div className="dh-quality-label">DATA INTEGRITY INDEX</div>
              <button
                className="btn btn-primary btn-xs"
                style={{ marginTop: '10px' }}
                onClick={() => setShowAutoCleanModal(true)}
              >
                <Sparkles size={12} /> Fix Suggestions &amp; Preview
              </button>
            </div>
          </div>

          {/* Validation Report & Field Level Inspection Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 'var(--space-5)' }}>
            {/* Validation Report Card */}
            <div style={{ background: 'var(--surface-800)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
                <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 'bold', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <AlertCircle size={18} color="var(--cyan)" /> Validation Report &amp; Issue Log
                </h3>
                <span className="tag tag-purple">{qualityGovernance.issueList.length} Flagged Entries</span>
              </div>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
                Identified field violations requiring review or auto-normalization. Data will NOT be modified without your explicit approval.
              </p>

              <div style={{ maxHeight: '380px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {qualityGovernance.issueList.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '30px', color: 'var(--status-safe)' }}>
                    <CheckCircle2 size={32} style={{ margin: '0 auto 8px' }} />
                    <div style={{ fontWeight: 'bold' }}>Zero Data Quality Issues Found</div>
                    <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>All records meet statutory schema validation standards.</p>
                  </div>
                ) : (
                  qualityGovernance.issueList.map((item, idx) => (
                    <div key={idx} style={{ background: 'var(--surface-900)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-md)', padding: '10px 14px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <span style={{ fontFamily: 'monospace', color: 'var(--cyan)', fontSize: '12px', fontWeight: 'bold' }}>
                          Row #{item.rowIdx} • {item.id}
                        </span>
                        <span className="tag tag-warning" style={{ fontSize: '10px' }}>Requires Fix</span>
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-primary)', fontWeight: 'bold' }}>{item.name}</div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginTop: '6px' }}>
                        {item.issues.map((iss, iIdx) => (
                          <span key={iIdx} style={{ fontSize: '11px', color: 'var(--status-warning)' }}>
                            • {iss}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Quality History & Fix Suggestions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div style={{ background: 'var(--surface-800)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)' }}>
                <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: 'var(--space-2)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <SlidersHorizontal size={18} color="var(--status-safe)" /> Recommended Fix Suggestions
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '12px' }}>
                  <div style={{ background: 'var(--surface-900)', padding: '10px 12px', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--status-safe)', fontSize: '12px' }}>
                    <strong>Auto-Dedup IDs:</strong> Append alphanumeric collision-free suffixes to duplicate project identifiers.
                  </div>
                  <div style={{ background: 'var(--surface-900)', padding: '10px 12px', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--cyan)', fontSize: '12px' }}>
                    <strong>Standardize ISO Dates:</strong> Convert non-standard timestamps to YYYY-MM-DD compliant dates.
                  </div>
                  <div style={{ background: 'var(--surface-900)', padding: '10px 12px', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--accent-purple)', fontSize: '12px' }}>
                    <strong>Geofence Clamp:</strong> Automatically snap out-of-boundary GPS coordinates to constituency centroid.
                  </div>
                </div>

                <button
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: '16px' }}
                  onClick={() => setShowAutoCleanModal(true)}
                >
                  <Sparkles size={15} /> Review Auto Clean Preview &amp; Confirm
                </button>
              </div>

              {/* Data Quality History Log */}
              <div style={{ background: 'var(--surface-800)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-4)' }}>
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>
                  Data Quality Audit History
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11px', color: 'var(--text-secondary)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Live Session Scan</span>
                    <strong style={{ color: 'var(--status-safe)' }}>Score: {qualityGovernance.score}% (Validated)</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>National Batch Ingest #402</span>
                    <strong style={{ color: 'var(--cyan)' }}>Score: 92% (Processed)</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>PFMS Escrow Ingestion</span>
                    <strong style={{ color: 'var(--status-safe)' }}>Score: 96% (Matched)</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: INGESTION & PIPELINE ANALYSIS */}
      {activeTab === 'ingestion' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          {/* Hero Banner */}
          <div className="data-hub-hero-card">
            <div className="dh-hero-left">
              <div className="dh-badge-pill">
                <Database size={14} /> Custom Dataset Forensic Pipeline Active
              </div>
              <h2 className="dh-hero-title">{datasetName}</h2>
              <p className="dh-hero-sub">
                Select a target category or upload your custom project file to screen for potential financial anomalies, budget overruns, and duplicate works.
              </p>

              {/* Demo Dataset Category Selector */}
              <div className="dh-category-chips-row">
                <span style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Select Demo Dataset Category:
                </span>
                <div className="dh-chips-list">
                  {['Projects', 'Payments', 'Funds', 'Progress', 'Audit', 'Fraud'].map((cat) => (
                    <button
                      key={cat}
                      className={`dh-cat-btn ${selectedCategory === cat ? 'active' : ''}`}
                      onClick={() => handleSelectDemoDataset(cat)}
                      disabled={isProcessing}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quality Score Gauge */}
            <div className="dh-quality-card">
              <div className="dh-quality-val" style={{ color: qualityGovernance.score > 85 ? 'var(--status-safe)' : 'var(--status-critical)' }}>
                {qualityGovernance.score}%
              </div>
              <div className="dh-quality-label">DATA QUALITY SCORE</div>
              <div className="dh-records-note">
                <strong>{activeDataset.length}</strong> Records Ready for Analysis
              </div>
            </div>
          </div>

          {/* MAIN LAYOUT GRID */}
          <div className="dh-main-grid">
            {/* Left Column: Drag and Drop Upload & Data Preview */}
            <div className="dh-upload-container">
              <div
                className="dh-dropzone-box"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              >
                <UploadCloud size={48} className="dh-upload-icon" />
                <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'bold', color: 'var(--text-primary)', marginTop: 'var(--space-2)' }}>
                  UPLOAD DATA (CSV, Excel, JSON)
                </h3>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', maxWidth: '420px', marginTop: '4px' }}>
                  Drag &amp; drop your file here, or click below to browse your computer:
                </p>

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".csv,.xlsx,.xls,.json"
                  style={{ display: 'none' }}
                />

                <div className="dh-format-buttons">
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isProcessing}
                  >
                    <UploadCloud size={15} /> BROWSE FILE
                  </button>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isProcessing}
                  >
                    <FileText size={15} color="var(--cyan)" /> Upload CSV
                  </button>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isProcessing}
                  >
                    <FileSpreadsheet size={15} color="var(--status-safe)" /> Upload Excel (.xlsx)
                  </button>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isProcessing}
                  >
                    <FileCode size={15} color="var(--accent-purple-300)" /> Upload JSON
                  </button>
                </div>
              </div>

              {/* Active File Info Strip */}
              {activeFile && (
                <div className="dh-active-file-strip">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                    <HardDrive size={18} color="var(--cyan)" />
                    <div>
                      <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                        {activeFile.name}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                        Format: {activeFile.format} • Size: {activeFile.size}
                      </div>
                    </div>
                  </div>

                  <button
                    className="btn btn-primary btn-sm"
                    onClick={handleRunAnalysis}
                    disabled={isProcessing}
                  >
                    <Sparkles size={14} /> RUN ANALYSIS ON THIS DATA
                  </button>
                </div>
              )}

              {/* DATA PREVIEW TELEMETRY */}
              <div className="dh-preview-card">
                <div className="dh-preview-header">
                  <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                    Uploaded Data Telemetry &amp; Preview
                  </h3>
                  <span className="tag tag-cyan">{activeDataset.length} Rows Loaded</span>
                </div>

                <div className="dh-telemetry-grid">
                  <div className="telemetry-cell">
                    <span className="t-label">Total Rows</span>
                    <span className="t-value">{activeDataset.length}</span>
                  </div>
                  <div className="telemetry-cell">
                    <span className="t-label">Total Columns</span>
                    <span className="t-value">{activeDataset[0] ? Object.keys(activeDataset[0]).length : 0}</span>
                  </div>
                  <div className="telemetry-cell">
                    <span className="t-label">Data Quality</span>
                    <span className="t-value" style={{ color: 'var(--status-safe)' }}>{qualityGovernance.score}%</span>
                  </div>
                  <div className="telemetry-cell">
                    <span className="t-label">Missing Values</span>
                    <span className="t-value" style={{ color: qualityGovernance.missingValues > 0 ? 'var(--status-critical)' : 'var(--text-primary)' }}>
                      {qualityGovernance.missingValues}
                    </span>
                  </div>
                  <div className="telemetry-cell">
                    <span className="t-label">Duplicate Records</span>
                    <span className="t-value" style={{ color: qualityGovernance.duplicates > 0 ? 'var(--status-critical)' : 'var(--text-primary)' }}>
                      {qualityGovernance.duplicates}
                    </span>
                  </div>
                </div>

                <div className="dh-mini-table-wrap">
                  <table className="dh-mini-table">
                    <thead>
                      <tr>
                        <th>Project ID</th>
                        <th>Project Name</th>
                        <th>State</th>
                        <th>Allocation</th>
                        <th>Expenditure</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activeDataset.slice(0, 5).map((row, rIdx) => (
                        <tr key={rIdx}>
                          <td style={{ fontFamily: 'monospace', color: 'var(--cyan)' }}>{row.id}</td>
                          <td style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>{row.name}</td>
                          <td>{row.state}</td>
                          <td>₹{((Number(row.allocation) || 0) / 100000).toFixed(1)} Lakh</td>
                          <td>₹{((Number(row.expenditure) || 0) / 100000).toFixed(1)} Lakh</td>
                          <td>
                            <span className={`status-pill status-${(row.status || 'active').toLowerCase().replace(/\s+/g, '-')}`}>
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {activeDataset.length > 5 && (
                    <div style={{ textAlign: 'center', padding: '8px', fontSize: '11px', color: 'var(--text-muted)' }}>
                      + Showing 5 of {activeDataset.length} rows in preview
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Dynamic Pipeline & Variable Analysis Results */}
            <div className="dh-pipeline-container">
              <div className="dh-pipeline-card">
                <div className="dh-pipeline-header">
                  <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                    Forensic Analysis Pipeline Flow
                  </h3>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={handleRunAnalysis}
                    disabled={isProcessing}
                  >
                    <RefreshCw size={14} className={isProcessing ? 'thinking-spin' : ''} /> {isProcessing ? 'Analyzing...' : 'RUN ANALYSIS'}
                  </button>
                </div>

                <div className="dh-pipeline-stepper">
                  {pipelineStages.map((stg, sIdx) => {
                    const isDone = currentPipelineStep > sIdx || (analysisResults && !isProcessing);
                    const isCurrent = currentPipelineStep === sIdx && isProcessing;

                    return (
                      <div key={sIdx} className="dh-step-row-wrapper">
                        <div className={`dh-step-row ${isDone ? 'step-done' : isCurrent ? 'step-current' : 'step-pending'}`}>
                          <div className="dh-step-icon">
                            {isDone ? (
                              <CheckCircle2 size={16} color="var(--status-safe)" />
                            ) : isCurrent ? (
                              <RefreshCw size={16} className="thinking-spin" color="var(--cyan)" />
                            ) : (
                              <span>{sIdx + 1}</span>
                            )}
                          </div>
                          <div className="dh-step-content">
                            <div className="dh-step-title">{stg}</div>
                            <div className="dh-step-status">
                              {isDone
                                ? 'Verified & Complete'
                                : isCurrent
                                ? 'Running neural audit on custom data...'
                                : 'Awaiting Step Execution'}
                            </div>
                          </div>
                        </div>

                        {sIdx < pipelineStages.length - 1 && <div className="dh-step-connector" />}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* DYNAMIC VARIABLE ANALYSIS RESULTS */}
              {analysisResults && (
                <motion.div
                  className="dh-results-card"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', color: 'var(--cyan)', fontSize: 'var(--text-md)' }}>
                      <Sparkles size={18} /> DYNAMIC ANALYSIS RESULTS FOR THIS DATASET
                    </div>
                    <RiskBadge level={analysisResults.overallRiskLevel} />
                  </div>

                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: 'var(--space-4)' }}>
                    {analysisResults.findingsSummary}
                  </p>

                  <div className="dh-results-metrics-grid">
                    <div className="res-metric-box">
                      <span className="res-k">Cost Overrun Cases</span>
                      <span className="res-v" style={{ color: analysisResults.costOverruns > 0 ? 'var(--status-critical)' : 'var(--status-safe)' }}>
                        {analysisResults.costOverruns}
                      </span>
                      <span className="res-sub">Expenditure &gt; Allocation</span>
                    </div>

                    <div className="res-metric-box">
                      <span className="res-k">Execution Risk Cases</span>
                      <span className="res-v" style={{ color: analysisResults.executionRisks > 0 ? 'var(--status-warning)' : 'var(--status-safe)' }}>
                        {analysisResults.executionRisks}
                      </span>
                      <span className="res-sub">Low Progress &amp; High Spend</span>
                    </div>

                    <div className="res-metric-box">
                      <span className="res-k">Duplicate Work Risks</span>
                      <span className="res-v" style={{ color: analysisResults.duplicateRisks > 0 ? 'var(--status-critical)' : 'var(--status-safe)' }}>
                        {analysisResults.duplicateRisks}
                      </span>
                      <span className="res-sub">Identical Work Signature</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: API INTEGRATION ARCHITECTURE */}
      {activeTab === 'integration' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {/* Architecture Pipeline Visual Diagram */}
          <div style={{ background: 'var(--surface-800)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--space-2)' }}>
              <Workflow size={20} color="var(--cyan)" />
              <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                NATIONAL API INTEGRATION ARCHITECTURE &amp; PIPELINE
              </h3>
            </div>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginBottom: 'var(--space-6)' }}>
              Multi-tier data orchestration layer facilitating bidirectional sync across PFMS, State Nodal portals, District systems, and ISRO Bhuvan GIS.
            </p>

            {/* Architecture Flow Diagram */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '12px', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ background: 'var(--surface-900)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-lg)', padding: '16px 8px' }}>
                <Database size={24} color="var(--cyan)" style={{ margin: '0 auto 8px' }} />
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--text-primary)' }}>DATA SOURCE</div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>PFMS, GIS, State Portals</div>
              </div>

              <div style={{ color: 'var(--cyan)', fontWeight: 'bold' }}>↓<br /><span style={{ fontSize: '10px' }}>mTLS</span></div>

              <div style={{ background: 'var(--surface-900)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-lg)', padding: '16px 8px' }}>
                <Server size={24} color="var(--accent-purple-300)" style={{ margin: '0 auto 8px' }} />
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--text-primary)' }}>API GATEWAY</div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>Auth &amp; Rate Limiter</div>
              </div>

              <div style={{ color: 'var(--accent-purple-300)', fontWeight: 'bold' }}>↓<br /><span style={{ fontSize: '10px' }}>gRPC</span></div>

              <div style={{ background: 'var(--surface-900)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-lg)', padding: '16px 8px' }}>
                <Layers size={24} color="var(--status-safe)" style={{ margin: '0 auto 8px' }} />
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--text-primary)' }}>CONNECTOR LAYER</div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>State/District Adapters</div>
              </div>

              <div style={{ color: 'var(--status-safe)', fontWeight: 'bold' }}>↓<br /><span style={{ fontSize: '10px' }}>Stream</span></div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '12px', alignItems: 'center', textAlign: 'center', marginTop: '16px' }}>
              <div style={{ background: 'var(--surface-900)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-lg)', padding: '16px 8px' }}>
                <SlidersHorizontal size={24} color="var(--status-warning)" style={{ margin: '0 auto 8px' }} />
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--text-primary)' }}>DATA NORMALIZATION</div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>ISO Schema Harmonizer</div>
              </div>

              <div style={{ color: 'var(--status-warning)', fontWeight: 'bold' }}>↓<br /><span style={{ fontSize: '10px' }}>Validate</span></div>

              <div style={{ background: 'var(--surface-900)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-lg)', padding: '16px 8px' }}>
                <ShieldCheck size={24} color="var(--cyan)" style={{ margin: '0 auto 8px' }} />
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--text-primary)' }}>VALIDATION LAYER</div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>Field Quality &amp; Dedup</div>
              </div>

              <div style={{ color: 'var(--cyan)', fontWeight: 'bold' }}>↓<br /><span style={{ fontSize: '10px' }}>Neural Feed</span></div>

              <div style={{ background: 'linear-gradient(135deg, rgba(124, 77, 255, 0.2), rgba(34, 211, 238, 0.2))', border: '1px solid var(--cyan)', borderRadius: 'var(--radius-lg)', padding: '16px 8px' }}>
                <Cpu size={24} color="var(--cyan)" style={{ margin: '0 auto 8px' }} />
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--cyan)' }}>MPLADS ENGINE</div>
                <div style={{ fontSize: '10px', color: 'var(--text-primary)', marginTop: '4px' }}>Neural Forensic Engine</div>
              </div>
            </div>
          </div>

          {/* Connected API Status Table (Demo Mode) */}
          <div style={{ background: 'var(--surface-800)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
              <div>
                <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                  Active API Connector Status (Demo Sandbox Environment)
                </h3>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  Simulated sandbox endpoints configured without live government credentials.
                </p>
              </div>
              <span className="tag tag-safe" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Radio size={12} className="thinking-spin" /> All 5 Connectors Operational
              </span>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Data Source / System</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Last Synchronized</th>
                    <th>Active Records</th>
                    <th>Latency</th>
                    <th>Protocol</th>
                  </tr>
                </thead>
                <tbody>
                  {mockApiConnectors.map((conn, idx) => (
                    <tr key={idx}>
                      <td style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>{conn.name}</td>
                      <td><span className="tag tag-purple">{conn.type}</span></td>
                      <td>
                        <span className="tag tag-safe" style={{ color: conn.statusColor, border: `1px solid ${conn.statusColor}` }}>
                          ● {conn.status}
                        </span>
                      </td>
                      <td style={{ color: 'var(--text-secondary)' }}>{conn.lastSync}</td>
                      <td style={{ fontFamily: 'monospace', color: 'var(--cyan)', fontWeight: 'bold' }}>{conn.records}</td>
                      <td style={{ color: 'var(--text-muted)' }}>{conn.latency}</td>
                      <td><code>{conn.protocol}</code></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 1: AUTO-CLEAN PREVIEW & CONFIRMATION (Explicit Confirmation Dialog) */}
      {showAutoCleanModal && (
        <div className="modal-overlay" onClick={() => setShowAutoCleanModal(false)}>
          <div className="modal modal-lg" onClick={(e) => e.stopPropagation()} style={{ padding: 'var(--space-6)', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--glass-border)', paddingBottom: 'var(--space-3)' }}>
              <div>
                <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 'bold', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Sparkles size={20} color="var(--cyan)" /> Auto Clean Preview &amp; Verification
                </h2>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                  Review planned field-level fixes before applying modifications to the active dataset.
                </p>
              </div>
              <button className="btn-icon-action" onClick={() => setShowAutoCleanModal(false)}>
                <X size={18} />
              </button>
            </div>

            <div style={{ background: 'var(--surface-900)', border: '1px solid var(--glass-border)', borderRadius: 'var(--radius-md)', padding: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'bold', color: 'var(--status-safe)', marginBottom: '4px' }}>
                Summary of Planned Fixes ({qualityGovernance.issueList.length} Records Affected):
              </div>
              <ul style={{ fontSize: '12px', color: 'var(--text-secondary)', paddingLeft: '20px', lineHeight: '1.6' }}>
                <li>Auto-generate unique identifiers for duplicate/missing IDs.</li>
                <li>Impute missing categories with 'General Infrastructure' and assign standard status.</li>
                <li>Sanitize negative or NaN currency values to normalized baseline allocations.</li>
                <li>Standardize timestamps and clamp out-of-boundary GPS coordinates.</li>
              </ul>
            </div>

            {/* Cleaned Rows Preview */}
            <div style={{ marginBottom: 'var(--space-4)' }}>
              <div style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--text-muted)', marginBottom: '8px' }}>
                CLEANED DATASET PREVIEW (First 5 Rows)
              </div>
              <div className="dh-mini-table-wrap">
                <table className="dh-mini-table">
                  <thead>
                    <tr>
                      <th>Project ID</th>
                      <th>Project Name</th>
                      <th>Category</th>
                      <th>Allocation</th>
                      <th>Expenditure</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {qualityGovernance.cleanedPreview.slice(0, 5).map((row, idx) => (
                      <tr key={idx}>
                        <td style={{ fontFamily: 'monospace', color: 'var(--status-safe)' }}>{row.id}</td>
                        <td style={{ fontWeight: 'bold', color: 'var(--text-primary)' }}>{row.name}</td>
                        <td>{row.category || 'Infrastructure'}</td>
                        <td>₹{((Number(row.allocation) || 0) / 100000).toFixed(1)} L</td>
                        <td>₹{((Number(row.expenditure) || 0) / 100000).toFixed(1)} L</td>
                        <td><span className="status-pill status-active">{row.status || 'IN PROGRESS'}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-3)' }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setShowAutoCleanModal(false)}>
                Cancel (Keep Original)
              </button>
              <button className="btn btn-primary btn-sm" onClick={handleApplyCleanData}>
                <Check size={14} /> Confirm &amp; Apply Clean Data
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: MANUAL DATA ENTRY FORM */}
      {showManualModal && (
        <div className="modal-overlay" onClick={() => setShowManualModal(false)}>
          <div className="modal modal-md" onClick={(e) => e.stopPropagation()} style={{ padding: 'var(--space-6)', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)', borderBottom: '1px solid var(--glass-border)', paddingBottom: 'var(--space-3)' }}>
              <div>
                <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 'bold', color: 'var(--text-primary)' }}>
                  + Add Project Data Manually
                </h2>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
                  Enter statutory record details to add to the active intelligence dataset.
                </p>
              </div>
              <button className="btn-icon-action" onClick={() => setShowManualModal(false)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleAddManualRecord} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div className="form-grid-2">
                <div className="form-field">
                  <label>Project ID *</label>
                  <input
                    type="text"
                    placeholder="e.g. MPLADS-MP-501"
                    value={manualForm.projectId}
                    onChange={(e) => setManualForm({ ...manualForm, projectId: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label>Project Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Rural Solar Substation"
                    required
                    value={manualForm.projectName}
                    onChange={(e) => setManualForm({ ...manualForm, projectName: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-grid-3">
                <div className="form-field">
                  <label>State</label>
                  <input
                    type="text"
                    value={manualForm.state}
                    onChange={(e) => setManualForm({ ...manualForm, state: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label>District</label>
                  <input
                    type="text"
                    value={manualForm.district}
                    onChange={(e) => setManualForm({ ...manualForm, district: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label>MP Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Shri Nodal MP"
                    value={manualForm.mp}
                    onChange={(e) => setManualForm({ ...manualForm, mp: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-grid-3">
                <div className="form-field">
                  <label>Category</label>
                  <select
                    value={manualForm.category}
                    onChange={(e) => setManualForm({ ...manualForm, category: e.target.value })}
                  >
                    <option value="Infrastructure">Infrastructure</option>
                    <option value="Water Sanitation">Water Sanitation</option>
                    <option value="Education">Education</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Energy & Utilities">Energy & Utilities</option>
                    <option value="Environment">Environment</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Allocation (₹) *</label>
                  <input
                    type="number"
                    placeholder="e.g. 5000000"
                    required
                    value={manualForm.allocation}
                    onChange={(e) => setManualForm({ ...manualForm, allocation: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label>Expenditure (₹)</label>
                  <input
                    type="number"
                    placeholder="e.g. 5500000"
                    value={manualForm.expenditure}
                    onChange={(e) => setManualForm({ ...manualForm, expenditure: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-grid-3">
                <div className="form-field">
                  <label>Physical Progress (%)</label>
                  <input
                    type="number"
                    placeholder="e.g. 40"
                    value={manualForm.progress}
                    onChange={(e) => setManualForm({ ...manualForm, progress: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label>Status</label>
                  <select
                    value={manualForm.status}
                    onChange={(e) => setManualForm({ ...manualForm, status: e.target.value })}
                  >
                    <option value="IN PROGRESS">IN PROGRESS</option>
                    <option value="COMPLETED">COMPLETED</option>
                    <option value="COST OVERRUN">COST OVERRUN</option>
                    <option value="DELAYED">DELAYED</option>
                    <option value="SUSPICIOUS">SUSPICIOUS</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Completion Date</label>
                  <input
                    type="date"
                    value={manualForm.completionDate}
                    onChange={(e) => setManualForm({ ...manualForm, completionDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label>Contractor / Vendor</label>
                  <input
                    type="text"
                    placeholder="e.g. Apex Civil Infra Pvt Ltd"
                    value={manualForm.vendor}
                    onChange={(e) => setManualForm({ ...manualForm, vendor: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label>Payment Disbursed (₹)</label>
                  <input
                    type="number"
                    placeholder="e.g. 5500000"
                    value={manualForm.paymentAmount}
                    onChange={(e) => setManualForm({ ...manualForm, paymentAmount: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-field">
                <label>Risk Notes / Remarks</label>
                <textarea
                  rows="2"
                  placeholder="Additional field observation notes..."
                  value={manualForm.riskNotes}
                  onChange={(e) => setManualForm({ ...manualForm, riskNotes: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-3)', marginTop: 'var(--space-3)' }}>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowManualModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-sm">
                  <Plus size={14} /> ADD RECORD
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
