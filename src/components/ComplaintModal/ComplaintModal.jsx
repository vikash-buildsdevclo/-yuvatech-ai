import React, { useState } from 'react';
import {
  FilePlus,
  Upload,
  AlertTriangle,
  CheckCircle2,
  Lock,
  Building,
  MapPin,
  FolderKanban,
  FileText,
  X
} from 'lucide-react';
import Modal from '../Modal/Modal';
import { uniqueStates } from '../../data/demoData';
import { masterProjectsData } from '../../data/masterProjectsData';
import { saveComplaint } from '../../data/complaintsData';
import { useApp } from '../../context/AppContext';
import './ComplaintModal.css';

export default function ComplaintModal({ isOpen, onClose, onComplaintAdded }) {
  const { addToast } = useApp();

  const [formData, setFormData] = useState({
    category: 'Project Related',
    state: '',
    district: '',
    project: '',
    title: '',
    description: '',
    priority: 'Medium',
    isAnonymous: false,
    evidenceName: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdComplaintId, setCreatedComplaintId] = useState(null);

  // Filter available districts and projects based on state
  const availableProjects = masterProjectsData.filter((p) => {
    if (!formData.state) return true;
    return p.state === formData.state;
  });

  const availableDistricts = Array.from(
    new Set(availableProjects.map((p) => p.district))
  );

  const filteredProjectsByDistrict = availableProjects.filter((p) => {
    if (!formData.district) return true;
    return p.district === formData.district;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) {
      addToast({
        title: 'Required Fields Missing',
        message: 'Please provide a complaint title and detailed description.',
        type: 'warning',
      });
      return;
    }

    setIsSubmitting(true);

    // Generate unique Complaint ID
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const complaintId = `CMP-2026-${randomNum}`;

    const newComplaint = {
      id: complaintId,
      title: formData.title,
      category: formData.category,
      state: formData.state || 'National / General',
      district: formData.district || 'All Districts',
      project: formData.project || 'General MPLADS Scheme',
      priority: formData.priority,
      status: 'Submitted',
      date: new Date().toISOString().split('T')[0],
      isAnonymous: formData.isAnonymous,
      complainantName: formData.isAnonymous ? 'Anonymous Citizen' : 'Registered Citizen',
      description: formData.description,
      evidenceFiles: formData.evidenceName ? [formData.evidenceName] : ['affidavit_statement.pdf'],
      investigationNotes: 'Complaint logged into MoSPI Central Vigilance Queue. AI Anomaly review scheduled.',
      timeline: [
        { date: new Date().toISOString().split('T')[0], action: 'Complaint Submitted by Citizen' }
      ]
    };

    setTimeout(() => {
      saveComplaint(newComplaint);
      setIsSubmitting(false);
      setCreatedComplaintId(complaintId);
      if (onComplaintAdded) onComplaintAdded(newComplaint);

      addToast({
        title: 'Complaint Registered',
        message: `Your grievance has been submitted with Reference ID ${complaintId}.`,
        type: 'success',
      });
    }, 800);
  };

  const handleResetAndClose = () => {
    setCreatedComplaintId(null);
    setFormData({
      category: 'Project Related',
      state: '',
      district: '',
      project: '',
      title: '',
      description: '',
      priority: 'Medium',
      isAnonymous: false,
      evidenceName: '',
    });
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleResetAndClose}
      title={createdComplaintId ? "Complaint Registration Receipt" : "File Manual Grievance / Audit Complaint"}
      size="md"
    >
      {createdComplaintId ? (
        <div className="complaint-success-card">
          <div className="success-icon-box">
            <CheckCircle2 size={36} />
          </div>
          <h3>Complaint Successfully Filed</h3>
          <p>
            Your grievance has been securely logged into the parliamentary audit pipeline with cryptographic timestamping.
          </p>

          <div className="receipt-box">
            <div className="receipt-row">
              <span>Complaint ID:</span>
              <strong className="text-purple">{createdComplaintId}</strong>
            </div>
            <div className="receipt-row">
              <span>Current Status:</span>
              <span className="tag tag-safe">Submitted</span>
            </div>
            <div className="receipt-row">
              <span>Classification:</span>
              <span>{formData.category} ({formData.priority} Priority)</span>
            </div>
            <div className="receipt-row">
              <span>Anonymity:</span>
              <span>{formData.isAnonymous ? 'Protected Anonymous Whistleblower' : 'Public Citizen'}</span>
            </div>
          </div>

          <div className="receipt-actions">
            <button className="btn btn-primary" onClick={handleResetAndClose}>
              Done & View My Complaints
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="complaint-form">
          {/* Complaint Category */}
          <div className="form-group">
            <label className="form-label">Complaint Category *</label>
            <select
              className="form-select"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              <option value="Project Related">Project Related</option>
              <option value="Fund Misuse">Fund Misuse</option>
              <option value="Payment Issue">Payment Issue</option>
              <option value="Duplicate Work">Duplicate Work</option>
              <option value="Delay">Delay</option>
              <option value="Quality Issue">Quality Issue</option>
              <option value="Corruption Suspicion">Corruption Suspicion</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* State & District Selectors */}
          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">State</label>
              <select
                className="form-select"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value, district: '', project: '' })}
              >
                <option value="">Select State (Optional)</option>
                {uniqueStates.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">District</label>
              <select
                className="form-select"
                value={formData.district}
                onChange={(e) => setFormData({ ...formData, district: e.target.value, project: '' })}
              >
                <option value="">Select District</option>
                {availableDistricts.map((dst) => (
                  <option key={dst} value={dst}>{dst}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Project Selection */}
          <div className="form-group">
            <label className="form-label">Specific Project Association</label>
            <select
              className="form-select"
              value={formData.project}
              onChange={(e) => setFormData({ ...formData, project: e.target.value })}
            >
              <option value="">Select Related Project (Or leave general)</option>
              {filteredProjectsByDistrict.slice(0, 20).map((p) => (
                <option key={p.id} value={p.name}>
                  {p.id} - {p.name.substring(0, 45)}...
                </option>
              ))}
            </select>
          </div>

          {/* Complaint Title */}
          <div className="form-group">
            <label className="form-label">Complaint Title *</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. Substandard cement mix on check dam / 6-month delay"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Detailed Grievance Description *</label>
            <textarea
              className="form-textarea"
              rows={4}
              placeholder="Provide specific details of the anomaly, contractor name, location markers, or financial discrepancy..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>

          {/* Priority & Anonymity Row */}
          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">Priority Level</label>
              <select
                className="form-select"
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
                <option value="Critical">Critical Priority</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Anonymous Whistleblower Mode</label>
              <div className="anonymous-toggle-box">
                <label className="radio-label">
                  <input
                    type="radio"
                    name="isAnonymous"
                    checked={!formData.isAnonymous}
                    onChange={() => setFormData({ ...formData, isAnonymous: false })}
                  />
                  <span>No (Public)</span>
                </label>
                <label className="radio-label">
                  <input
                    type="radio"
                    name="isAnonymous"
                    checked={formData.isAnonymous}
                    onChange={() => setFormData({ ...formData, isAnonymous: true })}
                  />
                  <span>Yes (Anonymous)</span>
                </label>
              </div>
            </div>
          </div>

          {/* Evidence File Upload Simulated */}
          <div className="form-group">
            <label className="form-label">Evidence Upload (Images / PDF / Audit Documents)</label>
            <div className="file-upload-dropzone">
              <Upload size={18} className="upload-icon" />
              <span>Click or drag evidence files (Max 25MB)</span>
              <input
                type="file"
                className="file-hidden-input"
                accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    setFormData({ ...formData, evidenceName: e.target.files[0].name });
                  }
                }}
              />
            </div>
            {formData.evidenceName && (
              <div className="file-attached-pill">
                <FileText size={13} />
                <span>{formData.evidenceName}</span>
                <button type="button" onClick={() => setFormData({ ...formData, evidenceName: '' })}>
                  <X size={12} />
                </button>
              </div>
            )}
          </div>

          <div className="modal-form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'SUBMIT COMPLAINT'}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
