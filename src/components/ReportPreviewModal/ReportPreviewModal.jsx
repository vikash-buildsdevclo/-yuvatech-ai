import React from 'react';
import { Download, FileSpreadsheet, Sparkles, Eye, CheckCircle2, BarChart3 } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import Modal from '../Modal/Modal';

export default function ReportPreviewModal({ isOpen, onClose, reportData }) {
  if (!reportData) return null;

  const handleDownloadPDF = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>${reportData.title} — Official Report</title>
            <style>
              body { font-family: sans-serif; padding: 30px; color: #111; line-height: 1.6; }
              h1 { color: #5930cc; font-size: 24px; margin-bottom: 4px; }
              .meta { font-size: 12px; color: #666; margin-bottom: 20px; border-bottom: 2px solid #eee; padding-bottom: 10px; }
              .section { margin-bottom: 25px; }
              .section-title { font-size: 14px; font-weight: bold; color: #371899; text-transform: uppercase; margin-bottom: 8px; }
              .summary-box { background: #f3eeff; padding: 15px; border-left: 4px solid #7c4dff; border-radius: 4px; font-size: 13px; }
              table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 12px; }
              th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
              th { background: #f8f9fa; color: #333; }
              .bullet { margin-bottom: 6px; }
            </style>
          </head>
          <body>
            <h1>${reportData.title}</h1>
            <div class="meta">Category: ${reportData.category} | Period: ${reportData.period || '2025'} | ID: ${reportData.id || reportData.auditId}</div>

            <div class="section">
              <div class="section-title">AI Executive Summary</div>
              <div class="summary-box">${reportData.aiSummary || reportData.summary || reportData.findings}</div>
            </div>

            <div class="section">
              <div class="section-title">Key Performance & Risk Metrics</div>
              <table>
                <thead>
                  <tr><th>Metric Indicator</th><th>Value / Status</th></tr>
                </thead>
                <tbody>
                  ${(reportData.metrics || [
                    { label: 'Risk Score', value: `${reportData.riskScore || 88}/100` },
                    { label: 'Risk Level', value: reportData.riskLevel || 'HIGH' },
                    { label: 'State & District', value: `${reportData.district}, ${reportData.state}` }
                  ]).map(m => `<tr><td>${m.label}</td><td><strong>${m.value}</strong></td></tr>`).join('')}
                </tbody>
              </table>
            </div>

            <div class="section">
              <div class="section-title">AI Risk Analysis Findings</div>
              <p>${reportData.riskAnalysis || reportData.aiRiskAnalysis || 'Multi-vector neural analysis flagged elevated financial and statutory compliance deviations.'}</p>
            </div>

            <div class="section">
              <div class="section-title">Statutory Recommendations</div>
              <ul>
                ${(reportData.recommendations || [reportData.recommendation]).map(r => `<li class="bullet">${r}</li>`).join('')}
              </ul>
            </div>
          </body>
        </html>
      `);
      printWindow.document.close();
      setTimeout(() => {
        printWindow.print();
      }, 400);
    }
  };

  const handleExportCSV = () => {
    const rows = [
      ['Report Title', reportData.title || reportData.project],
      ['Category / Audit Type', reportData.category || reportData.auditType],
      ['ID', reportData.id || reportData.auditId],
      ['Summary', reportData.aiSummary || reportData.summary || reportData.findings],
      ['Risk Analysis', reportData.riskAnalysis || reportData.aiRiskAnalysis],
      [],
      ['Recommendation'],
      ...(reportData.recommendations || [reportData.recommendation]).map((r, i) => [`#${i + 1}`, r])
    ];

    const csvContent = 'data:text/csv;charset=utf-8,' + rows.map(e => e.map(c => `"${c}"`).join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${reportData.id || 'report'}-dossier.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`${reportData.title || reportData.project} — Official Report Preview`}
      size="lg"
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)', maxHeight: '80vh', overflowY: 'auto' }}>
        {/* Header Actions Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--surface-800)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)' }}>
          <div>
            <span className="tag tag-purple">{reportData.category || reportData.auditType}</span>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginLeft: '8px' }}>
              {reportData.id || reportData.auditId}
            </span>
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <button className="btn btn-primary btn-sm" onClick={handleDownloadPDF}>
              <Download size={14} /> Download PDF
            </button>
            <button className="btn btn-secondary btn-sm" onClick={handleExportCSV}>
              <FileSpreadsheet size={14} /> Export CSV
            </button>
          </div>
        </div>

        {/* AI Executive Summary */}
        <div style={{ background: 'var(--surface-700)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)', borderLeft: '4px solid var(--cyan)' }}>
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'bold', color: 'var(--cyan)', textTransform: 'uppercase', marginBottom: '4px' }}>
            <Sparkles size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '6px' }} /> AI Executive Summary
          </div>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-primary)', lineHeight: '1.6' }}>
            {reportData.aiSummary || reportData.summary || reportData.findings}
          </p>
        </div>

        {/* Supporting Chart */}
        {reportData.chartData && (
          <div style={{ background: 'var(--surface-800)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)' }}>
            <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: 'var(--space-3)' }}>
              Analytical Category Breakdown Chart
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={reportData.chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--surface-600)" />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                <Tooltip />
                <Bar dataKey="value" fill="var(--accent-purple)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Data Metrics Table */}
        <div style={{ background: 'var(--surface-800)', padding: 'var(--space-4)', borderRadius: 'var(--radius-lg)' }}>
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: 'var(--space-3)' }}>
            Report Indicators & Key Metrics
          </div>
          <table className="payments-table" style={{ width: '100%', fontSize: 'var(--text-xs)' }}>
            <thead>
              <tr>
                <th>Indicator Label</th>
                <th>Audited Value / Metric</th>
              </tr>
            </thead>
            <tbody>
              {(reportData.metrics || [
                { label: 'Risk Score', value: `${reportData.riskScore || 88}/100` },
                { label: 'Risk Level', value: reportData.riskLevel || 'HIGH' },
                { label: 'State & District', value: `${reportData.district}, ${reportData.state}` },
                { label: 'Auditor Officer', value: reportData.auditor || 'CAG Audit Desk' }
              ]).map((m, idx) => (
                <tr key={idx}>
                  <td><strong>{m.label}</strong></td>
                  <td style={{ color: 'var(--cyan)' }}>{m.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* AI Findings */}
        <div style={{ background: 'var(--surface-750)', padding: 'var(--space-4)', borderRadius: 'var(--radius-md)' }}>
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'bold', color: 'var(--status-critical)', textTransform: 'uppercase', marginBottom: '4px' }}>
            AI Findings & Risk Analysis
          </div>
          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
            {reportData.riskAnalysis || reportData.aiRiskAnalysis || 'Multi-vector neural analysis flagged elevated financial and statutory compliance deviations.'}
          </p>
        </div>

        {/* Recommendations */}
        <div style={{ background: 'rgba(52, 211, 153, 0.1)', border: '1px solid rgba(52, 211, 153, 0.3)', padding: 'var(--space-4)', borderRadius: 'var(--radius-md)' }}>
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 'bold', color: 'var(--status-safe)', textTransform: 'uppercase', marginBottom: '4px' }}>
            Statutory Recommendations
          </div>
          <ul style={{ paddingLeft: '20px', fontSize: 'var(--text-xs)', color: 'var(--status-safe)', lineHeight: '1.6' }}>
            {(reportData.recommendations || [reportData.recommendation]).map((r, idx) => (
              <li key={idx}>{r}</li>
            ))}
          </ul>
        </div>
      </div>
    </Modal>
  );
}
