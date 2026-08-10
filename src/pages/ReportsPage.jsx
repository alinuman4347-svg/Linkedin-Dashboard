import { useState } from 'react';
import { Download } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ActivityChart from '../components/dashboard/ActivityChart';
import DonutChart from '../components/dashboard/DonutChart';
import LocationBarChart from '../components/dashboard/LocationBarChart';
import CompanyBarChart from '../components/dashboard/CompanyBarChart';
import { useCollection } from '../firebase/hooks';
import { downloadCsv } from '../utils/exportCsv';

const REPORT_TYPES = ['Data Quality Summary', 'Employee Performance', 'Upload Activity', 'Lead Conversion'];

export default function ReportsPage() {
  const { showToast } = useApp();
  const { data: employees } = useCollection('employees');
  const [reportType, setReportType] = useState(REPORT_TYPES[0]);

  function generate() {
    downloadCsv(`${reportType.toLowerCase().replace(/\s+/g, '_')}.csv`, employees);
    showToast(`Generated report: ${reportType}`);
  }

  return (
    <div className="page-stack">
      <div className="panel report-controls">
        <div>
          <div className="panel-title" style={{ marginBottom: 4 }}>Generate a Report</div>
          <div className="form-hint">Choose a report type and export it as CSV.</div>
        </div>
        <div className="report-controls-actions">
          <select className="select" value={reportType} onChange={(e) => setReportType(e.target.value)}>
            {REPORT_TYPES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
          <button type="button" className="btn btn-primary" onClick={generate}>
            <Download size={15} strokeWidth={2} />
            Generate
          </button>
        </div>
      </div>

      <div className="grid-2-1">
        <ActivityChart />
        <DonutChart />
      </div>
      <div className="grid-1-1">
        <LocationBarChart />
        <CompanyBarChart />
      </div>
    </div>
  );
}
