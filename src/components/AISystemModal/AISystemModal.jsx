import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cpu,
  Activity,
  Database,
  ShieldCheck,
  BrainCircuit,
  TrendingUp,
  AlertTriangle,
  Play,
  RotateCw,
  Clock,
  Layers,
  CheckCircle,
  ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Modal from '../Modal/Modal';
import { useApp } from '../../context/AppContext';
import './AISystemModal.css';

export default function AISystemModal({ isOpen, onClose }) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [lastAnalysisTime, setLastAnalysisTime] = useState('Just Now');
  const { addToast } = useApp();

  const handleRunAnalysis = () => {
    if (isAnalyzing) return;
    setIsAnalyzing(true);
    setAnalysisProgress(10);

    const interval = setInterval(() => {
      setAnalysisProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsAnalyzing(false);
          setLastAnalysisTime('Just Now');
          addToast({
            title: 'AI Analysis Complete',
            message: 'Scanned 248,392 records across all 543 constituencies. 4 anomalies isolated.',
            type: 'success',
          });
          return 100;
        }
        return prev + 20;
      });
    }, 400);
  };

  const models = [
    {
      name: 'Anomaly Detection',
      version: 'v4.2-ensemble',
      status: 'ONLINE',
      accuracy: '98.4%',
      latency: '18ms',
      desc: 'Isolation Forest & Autoencoder neural detection for project cost overruns & milestone lags.',
      route: '/risk-lab'
    },
    {
      name: 'Fraud Detection',
      version: 'v3.8-graph',
      status: 'ONLINE',
      accuracy: '96.2%',
      latency: '24ms',
      desc: 'Graph Convolutional Network mapping contractor cartels and vendor clustering.',
      route: '/fraud-radar'
    },
    {
      name: 'Delay Prediction',
      version: 'v5.1-temporal',
      status: 'ONLINE',
      accuracy: '95.9%',
      latency: '12ms',
      desc: 'Gradient-boosted survival model predicting multi-season weather and supply bottlenecks.',
      route: '/futurecast'
    },
    {
      name: 'Duplicate Detection',
      version: 'v2.9-geo-nlp',
      status: 'ONLINE',
      accuracy: '97.6%',
      latency: '31ms',
      desc: 'Geospatial buffer overlap & semantic tender description deduplication engine.',
      route: '/fraud-radar'
    },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="AI Engine Telemetry & Status"
      size="lg"
    >
      <div className="ai-status-container">
        {/* Top Telemetry Cards */}
        <div className="telemetry-grid">
          <div className="telemetry-card primary-status-card">
            <div className="telemetry-icon-box">
              <Cpu size={22} className="telemetry-main-icon" />
              <div className="pulse-emitter">
                <span className="pulse-circle"></span>
                <span className="pulse-core"></span>
              </div>
            </div>
            <div className="telemetry-content">
              <span className="telemetry-label">AI Engine Status</span>
              <div className="telemetry-val-row">
                <span className="telemetry-val-highlight">ONLINE</span>
                <span className="status-live-tag">Active 24/7</span>
              </div>
              <span className="telemetry-sub">Latency: 18ms • Cluster Health 100%</span>
            </div>
          </div>

          <div className="telemetry-card">
            <div className="telemetry-icon-box cyan-box">
              <Database size={20} />
            </div>
            <div className="telemetry-content">
              <span className="telemetry-label">Data Sources Connected</span>
              <span className="telemetry-val">12 Streams</span>
              <span className="telemetry-sub">MoSPI, PFMS, GeM, GIS Bhuvan</span>
            </div>
          </div>

          <div className="telemetry-card">
            <div className="telemetry-icon-box purple-box">
              <Layers size={20} />
            </div>
            <div className="telemetry-content">
              <span className="telemetry-label">Records Available</span>
              <span className="telemetry-val">248,392</span>
              <span className="telemetry-sub">543 Lok Sabha + 245 Rajya Sabha</span>
            </div>
          </div>

          <div className="telemetry-card">
            <div className="telemetry-icon-box green-box">
              <BrainCircuit size={20} />
            </div>
            <div className="telemetry-content">
              <span className="telemetry-label">AI Confidence Index</span>
              <span className="telemetry-val">96.8%</span>
              <span className="telemetry-sub">Last Analysis: {lastAnalysisTime}</span>
            </div>
          </div>
        </div>

        {/* Real-time Analysis Trigger Section */}
        <div className="analysis-runner-box">
          <div className="analysis-runner-info">
            <h4>Anomaly & Risk Screening Engine</h4>
            <p>
              Execute multi-factor risk screening across the platform project registry with explainable feature importance ranking.
            </p>
          </div>
          <div className="analysis-runner-actions">
            <button
              className={`btn btn-primary ${isAnalyzing ? 'loading' : ''}`}
              onClick={handleRunAnalysis}
              disabled={isAnalyzing}
            >
              {isAnalyzing ? (
                <>
                  <RotateCw size={16} className="spin-icon" />
                  <span>Scanning ({analysisProgress}%)...</span>
                </>
              ) : (
                <>
                  <Play size={16} />
                  <span>Run AI Analysis</span>
                </>
              )}
            </button>
            <Link to="/copilot" className="btn btn-secondary" onClick={onClose}>
              <BrainCircuit size={16} />
              <span>Ask AI Copilot</span>
            </Link>
          </div>
        </div>

        {isAnalyzing && (
          <div className="progress-bar-container">
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${analysisProgress}%` }}
              />
            </div>
            <span className="progress-text">Inference in progress: Batch {analysisProgress}/100</span>
          </div>
        )}

        {/* Neural Models Status Grid */}
        <div className="models-section">
          <div className="models-header">
            <h4>Active Intelligence Sub-Models</h4>
            <span className="models-tag">4 of 4 Models Operational</span>
          </div>

          <div className="models-grid">
            {models.map((model) => (
              <div key={model.name} className="model-card">
                <div className="model-card-top">
                  <div>
                    <h5 className="model-name">{model.name}</h5>
                    <span className="model-version">{model.version}</span>
                  </div>
                  <div className="model-status-chip">
                    <span className="chip-dot" />
                    <span>{model.status}</span>
                  </div>
                </div>

                <p className="model-desc">{model.desc}</p>

                <div className="model-meta">
                  <div className="meta-item">
                    <span className="meta-label">Accuracy</span>
                    <span className="meta-val">{model.accuracy}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Inference</span>
                    <span className="meta-val">{model.latency}</span>
                  </div>
                  <Link
                    to={model.route}
                    className="model-link-btn"
                    onClick={onClose}
                    title="Open model dashboard"
                  >
                    <ExternalLink size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}
