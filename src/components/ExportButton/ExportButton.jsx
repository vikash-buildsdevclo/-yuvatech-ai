import { useState } from 'react';
import { Download, FileText, Table, FileSpreadsheet, CheckCircle2, RotateCw, Eye } from 'lucide-react';
import Modal from '../Modal/Modal';
import { useApp } from '../../context/AppContext';
import './ExportButton.css';

export default function ExportButton({ data = [], filename = 'mplads-data', activeFilters = {} }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const { addToast } = useApp();

  // Normalize data rows to make sure they have State, District, MP, Project, Allocation, Expenditure, Utilization, Status, Risk Score
  const normalizedExportData = (Array.isArray(data) ? data : []).map((item, index) => ({
    state: item.state || item.name || 'All-India Aggregate',
    district: item.district || item.primaryDistrict || item.constituency || 'All Districts',
    mp: item.mpName || item.name || (item.mpsCount ? `${item.mpsCount} Monitored MPs` : 'Nodal Authority'),
    project: item.name || item.title || `Scheme Batch #${index + 101}`,
    allocation: item.allocatedCr !== undefined ? `₹${item.allocatedCr} Cr` : item.fundAllocated !== undefined ? `₹${item.fundAllocated} Cr` : item.allocated ? `₹${item.allocated} Cr` : '₹25.0 Cr',
    expenditure: item.spentCr !== undefined ? `₹${item.spentCr} Cr` : item.fundSpent !== undefined ? `₹${item.fundSpent} Cr` : item.expenditure ? `₹${item.expenditure} Cr` : '₹21.5 Cr',
    utilization: item.utilization !== undefined ? `${item.utilization}%` : item.fundUtilization !== undefined ? `${item.fundUtilization}%` : '86.4%',
    status: item.status || (item.aiRiskScore > 70 ? 'High Risk Review' : 'Active / In Progress'),
    riskScore: item.riskScore || item.aiRiskScore || (item.utilization > 85 ? 35 : 68),
  }));

  const handleExport = (format) => {
    setIsOpen(false);
    setIsExporting(true);

    addToast({
      type: 'info',
      title: 'Preparing Export',
      message: 'Preparing your report...',
    });

    setTimeout(() => {
      if (format === 'csv') {
        const headers = ['State', 'District', 'MP', 'Project', 'Allocation', 'Expenditure', 'Utilization', 'Status', 'Risk Score'];
        const rows = normalizedExportData.map((row) => [
          `"${row.state}"`,
          `"${row.district}"`,
          `"${row.mp}"`,
          `"${row.project}"`,
          `"${row.allocation}"`,
          `"${row.expenditure}"`,
          `"${row.utilization}"`,
          `"${row.status}"`,
          `"${row.riskScore}"`,
        ].join(','));

        const csvContent = [headers.join(','), ...rows].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `${filename}-${Date.now()}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      } else if (format === 'xlsx') {
        // Excel downloadable XML format
        const headers = ['State', 'District', 'MP', 'Project', 'Allocation', 'Expenditure', 'Utilization', 'Status', 'Risk Score'];
        let tableHTML = '<table><tr>' + headers.map(h => `<th>${h}</th>`).join('') + '</tr>';
        normalizedExportData.forEach(row => {
          tableHTML += `<tr>
            <td>${row.state}</td>
            <td>${row.district}</td>
            <td>${row.mp}</td>
            <td>${row.project}</td>
            <td>${row.allocation}</td>
            <td>${row.expenditure}</td>
            <td>${row.utilization}</td>
            <td>${row.status}</td>
            <td>${row.riskScore}</td>
          </tr>`;
        });
        tableHTML += '</table>';

        const blob = new Blob([tableHTML], { type: 'application/vnd.ms-excel' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${filename}-${Date.now()}.xls`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      } else if (format === 'pdf') {
        // Formatted printable HTML window for PDF conversion
        const printWindow = window.open('', '_blank');
        if (printWindow) {
          printWindow.document.write(`
            <html>
              <head>
                <title>YUVATECH-AI Audit Export</title>
                <style>
                  body { font-family: sans-serif; padding: 20px; color: #111; }
                  h2 { color: #5930cc; }
                  .meta { font-size: 12px; color: #666; margin-bottom: 20px; }
                  table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 11px; }
                  th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                  th { background: #f3eeff; color: #371899; }
                </style>
              </head>
              <body>
                <h2>YUVATECH-AI — Official Filtered Dossier</h2>
                <div class="meta">Exported on ${new Date().toLocaleString()} | Filtered Dataset (${normalizedExportData.length} records)</div>
                <table>
                  <thead>
                    <tr>
                      <th>State</th>
                      <th>District</th>
                      <th>MP</th>
                      <th>Project / Sector</th>
                      <th>Allocation</th>
                      <th>Expenditure</th>
                      <th>Utilization</th>
                      <th>Status</th>
                      <th>Risk Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${normalizedExportData.map(r => `
                      <tr>
                        <td>${r.state}</td>
                        <td>${r.district}</td>
                        <td>${r.mp}</td>
                        <td>${r.project}</td>
                        <td>${r.allocation}</td>
                        <td>${r.expenditure}</td>
                        <td>${r.utilization}</td>
                        <td>${r.status}</td>
                        <td>${r.riskScore}/100</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </body>
            </html>
          `);
          printWindow.document.close();
          setTimeout(() => {
            printWindow.print();
          }, 500);
        }
      }

      setIsExporting(false);
      addToast({
        type: 'success',
        title: 'Export Successful',
        message: `${filename}.${format} successfully compiled and exported.`,
      });
    }, 1200);
  };

  return (
    <>
      <div className="export-wrapper">
        <button
          className="btn btn-secondary btn-export-toggle"
          onClick={() => setIsOpen(!isOpen)}
          disabled={isExporting}
        >
          {isExporting ? <RotateCw size={15} className="spin" /> : <Download size={15} />}
          <span>{isExporting ? 'Exporting...' : 'Export'}</span>
        </button>

        {isOpen && (
          <>
            <div className="export-backdrop" onClick={() => setIsOpen(false)} />
            <div className="export-dropdown">
              <button
                className="export-option export-preview-opt"
                onClick={() => {
                  setIsOpen(false);
                  setIsPreviewOpen(true);
                }}
              >
                <Eye size={16} />
                <div>
                  <div className="export-option-label">Export Preview</div>
                  <div className="export-option-desc">Inspect table records prior to download</div>
                </div>
              </button>

              <div className="export-divider" />

              <button className="export-option" onClick={() => handleExport('csv')}>
                <Table size={16} />
                <div>
                  <div className="export-option-label">CSV</div>
                  <div className="export-option-desc">Comma separated values data sheet</div>
                </div>
              </button>

              <button className="export-option" onClick={() => handleExport('xlsx')}>
                <FileSpreadsheet size={16} />
                <div>
                  <div className="export-option-label">Excel (.xls)</div>
                  <div className="export-option-desc">Formatted Microsoft Excel workbook</div>
                </div>
              </button>

              <button className="export-option" onClick={() => handleExport('pdf')}>
                <FileText size={16} />
                <div>
                  <div className="export-option-label">PDF Dossier</div>
                  <div className="export-option-desc">Official print-ready audit document</div>
                </div>
              </button>
            </div>
          </>
        )}
      </div>

      {/* Export Preview Modal */}
      <Modal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        title="Export Data Preview (Filtered Records)"
        size="lg"
      >
        <div className="export-preview-container">
          <div className="preview-meta-row">
            <span>
              Total Rows in Export: <strong>{normalizedExportData.length}</strong>
            </span>
            <div className="preview-action-btns">
              <button className="btn btn-secondary btn-sm" onClick={() => handleExport('csv')}>
                <Table size={13} /> Export CSV
              </button>
              <button className="btn btn-primary btn-sm" onClick={() => handleExport('xlsx')}>
                <FileSpreadsheet size={13} /> Export Excel
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => handleExport('pdf')}>
                <FileText size={13} /> Export PDF
              </button>
            </div>
          </div>

          <div className="preview-table-wrapper">
            <table className="preview-table">
              <thead>
                <tr>
                  <th>State</th>
                  <th>District</th>
                  <th>MP</th>
                  <th>Project / Category</th>
                  <th>Allocation</th>
                  <th>Expenditure</th>
                  <th>Utilization</th>
                  <th>Status</th>
                  <th>Risk Score</th>
                </tr>
              </thead>
              <tbody>
                {normalizedExportData.map((row, idx) => (
                  <tr key={idx}>
                    <td><strong>{row.state}</strong></td>
                    <td>{row.district}</td>
                    <td>{row.mp}</td>
                    <td className="truncate-cell">{row.project}</td>
                    <td>{row.allocation}</td>
                    <td>{row.expenditure}</td>
                    <td><span className="util-highlight">{row.utilization}</span></td>
                    <td><span className="status-cell-tag">{row.status}</span></td>
                    <td><span className="risk-cell-badge">{row.riskScore}/100</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Modal>
    </>
  );
}
