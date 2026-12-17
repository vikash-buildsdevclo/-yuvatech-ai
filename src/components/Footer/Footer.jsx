import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Cpu,
  ShieldAlert,
  Sparkles,
  ExternalLink,
  Award,
  CheckCircle2
} from 'lucide-react';
import Modal from '../Modal/Modal';
import './Footer.css';

export default function Footer() {
  const [legalModal, setLegalModal] = useState({ isOpen: false, type: 'privacy', title: '' });

  const openLegalModal = (type, title) => {
    setLegalModal({ isOpen: true, type, title });
  };

  return (
    <>
      <footer className="footer-container">
        {/* Top Glow & Grid Accents */}
        <div className="footer-ambient-glow" />

        <div className="footer-main">
          {/* Brand Column */}
          <div className="footer-brand-col">
            <div className="footer-brand-header">
              <div className="footer-logo-box">
                <Cpu size={22} />
              </div>
              <div className="footer-brand-title">
                <span className="brand-primary">YUVATECH-AI</span>
                <span className="brand-accent">MPLADS</span>
              </div>
            </div>

            <p className="footer-tagline">
              AI-Powered MPLADS Monitoring & Accountability Platform — Detect Early • Act Smart • Ensure Accountability.
            </p>

            <div className="footer-team-badge">
              <div className="team-badge-top">
                <Award size={15} className="award-icon" />
                <span>Enterprise GovTech Platform</span>
              </div>
              <div className="team-badge-name">
                <span>Engineered by</span>
                <strong>YUVATECH-AI</strong>
              </div>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="footer-links-grid">
            {/* Column 1: Platform */}
            <div className="footer-col">
              <h4 className="footer-col-title">Platform</h4>
              <ul className="footer-links">
                <li><Link to="/">Overview & Dashboard</Link></li>
                <li><Link to="/projects">Find Projects</Link></li>
                <li><Link to="/states">Browse States & UTs</Link></li>
                <li><Link to="/mp-intelligence">MP Intelligence</Link></li>
                <li><Link to="/compare">Constituency Compare</Link></li>
              </ul>
            </div>

            {/* Column 2: AI Intelligence */}
            <div className="footer-col">
              <h4 className="footer-col-title">AI Intelligence</h4>
              <ul className="footer-links">
                <li><Link to="/risk-lab">AI Risk Lab</Link></li>
                <li><Link to="/fraud-radar">Fraud Detection Radar</Link></li>
                <li><Link to="/futurecast">Project Futurecast</Link></li>
                <li><Link to="/copilot">AI Copilot Assistant</Link></li>
                <li><Link to="/compliance-center">Automated Compliance Center</Link></li>
              </ul>
            </div>

            {/* Column 3: Data & Support */}
            <div className="footer-col">
              <h4 className="footer-col-title">Support & Audit</h4>
              <ul className="footer-links">
                <li><Link to="/reports">Audit Dossier Center</Link></li>
                <li><Link to="/data-hub">Data Hub & Feeds</Link></li>
                <li>
                  <button
                    className="footer-modal-link"
                    onClick={() => openLegalModal('docs', 'Technical Architecture & Documentation')}
                  >
                    Documentation
                  </button>
                </li>
                <li>
                  <button
                    className="footer-modal-link"
                    onClick={() => openLegalModal('help', 'Ministry Help & Operations Center')}
                  >
                    Help Desk
                  </button>
                </li>
                <li>
                  <button
                    className="footer-modal-link"
                    onClick={() => openLegalModal('contact', 'Contact Technical Authority')}
                  >
                    Contact Team
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <span className="copyright-text">
              © 2026 YUVATECH-AI • AI-Powered MPLADS Monitoring & Accountability Platform • All Rights Reserved.
            </span>
            <div className="compliance-stamp">
              <CheckCircle2 size={13} className="stamp-icon" />
              <span>MoSPI Protocol Compliant</span>
            </div>
          </div>

          <div className="footer-bottom-links">
            <button
              className="footer-policy-btn"
              onClick={() => openLegalModal('privacy', 'Data Privacy Policy')}
            >
              Privacy Policy
            </button>
            <span className="dot-sep">•</span>
            <button
              className="footer-policy-btn"
              onClick={() => openLegalModal('terms', 'Terms & Conditions of Service')}
            >
              Terms of Use
            </button>
            <span className="dot-sep">•</span>
            <button
              className="footer-policy-btn"
              onClick={() => openLegalModal('data', 'Open Data & Transparency Policy')}
            >
              Data Policy
            </button>
          </div>
        </div>
      </footer>

      {/* Footer Informational Modals */}
      <Modal
        isOpen={legalModal.isOpen}
        onClose={() => setLegalModal({ isOpen: false, type: '', title: '' })}
        title={legalModal.title}
        size="md"
      >
        <div className="footer-modal-content">
          {legalModal.type === 'privacy' && (
            <div className="legal-text">
              <p>
                <strong>YUVATECH-AI</strong> is committed to strict state data privacy standards and parliamentary data protection protocols.
              </p>
              <ul>
                <li>Public fund tracking strictly handles non-confidential public expenditures and aggregate constituency analytics.</li>
                <li>Zero personal identifiable information (PII) of citizens is retained or processed without cryptographic anonymization.</li>
                <li>All data transit is guarded with TLS 1.3 encryption and Level 5 role-based access control.</li>
              </ul>
            </div>
          )}

          {legalModal.type === 'terms' && (
            <div className="legal-text">
              <p>
                This platform is deployed for official administrative oversight, public transparency and research purposes.
              </p>
              <ul>
                <li>AI risk indices and delay predictions are algorithmic decision-support telemetry designed to aid nodal officers.</li>
                <li>Red-flags generated by the Anomaly Radar require on-ground verification before formal audit notices are served.</li>
              </ul>
            </div>
          )}

          {legalModal.type === 'data' && (
            <div className="legal-text">
              <p>
                Platform data is indexed from verified government and open governance repositories:
              </p>
              <ul>
                <li>MoSPI Central MPLADS Portal data feeds</li>
                <li>Public Financial Management System (PFMS) transaction ledgers</li>
                <li>ISRO / Bhuvan GIS satellite imagery feeds</li>
                <li>GeM (Government e-Marketplace) procurement records</li>
              </ul>
            </div>
          )}

          {legalModal.type === 'docs' && (
            <div className="legal-text">
              <p>
                <strong>Technical Stack:</strong> React 19, Framer Motion, Recharts, Lucide Icons, and AI Inference Pipelines.
              </p>
              <p>
                Features multi-vector anomaly and risk detection, explainable AI (XAI) diagnostics, constituency comparisons, and predictive forecasting models.
              </p>
            </div>
          )}

          {(legalModal.type === 'help' || legalModal.type === 'contact') && (
            <div className="legal-text">
              <p>
                For technical queries or system deployment inquiries regarding <strong>YUVATECH-AI</strong>:
              </p>
              <div className="contact-card">
                <div><strong>Email:</strong> support@yuvatech-ai.in</div>
                <div><strong>Division:</strong> YUVATECH-AI Governance Analytics Division</div>
                <div><strong>Lead Authority:</strong> Ministry Administrator Operations Desk</div>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}
