import { useState } from 'react';
import { DownloadCloud } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useCollection } from '../firebase/hooks';
import { downloadCsv } from '../utils/exportCsv';

export default function DataExportPage() {
  const { showToast } = useApp();
  const { data: profiles } = useCollection('profiles');
  const { data: employees } = useCollection('employees');
  const { data: uploads } = useCollection('uploads');
  const ENTITIES = [
    { key: 'profiles', label: 'LinkedIn Profiles', rows: profiles },
    { key: 'employees', label: 'Employees', rows: employees },
    { key: 'uploads', label: 'Upload History', rows: uploads },
  ];
  const [checked, setChecked] = useState({ profiles: true, employees: false, uploads: false });
  const [format, setFormat] = useState('CSV');

  function toggle(key) {
    setChecked((c) => ({ ...c, [key]: !c[key] }));
  }

  function exportData() {
    const selected = ENTITIES.filter((e) => checked[e.key]);
    if (selected.length === 0) {
      showToast('Select at least one data set to export');
      return;
    }
    selected.forEach((e) => {
      if (format === 'JSON') {
        const blob = new Blob([JSON.stringify(e.rows, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${e.key}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      } else {
        downloadCsv(`${e.key}.csv`, e.rows);
      }
    });
    showToast(`Exported ${selected.map((s) => s.label).join(', ')} as ${format}`);
  }

  return (
    <div className="page-stack">
      <div className="panel form-panel" style={{ maxWidth: 560 }}>
        <div className="panel-title" style={{ marginBottom: 4 }}>Bulk Data Export</div>
        <div className="form-hint">Select the data sets and format you'd like to export.</div>

        <div className="export-options">
          {ENTITIES.map((e) => (
            <label key={e.key} className="checkbox-row">
              <input type="checkbox" checked={!!checked[e.key]} onChange={() => toggle(e.key)} />
              <span>{e.label}</span>
              <span className="cell-muted" style={{ marginLeft: 'auto' }}>{e.rows.length} records</span>
            </label>
          ))}
        </div>

        <label className="field" style={{ marginTop: 18 }}>
          <span>Export Format</span>
          <select className="select" value={format} onChange={(e) => setFormat(e.target.value)}>
            <option value="CSV">CSV</option>
            <option value="JSON">JSON</option>
          </select>
        </label>

        <div className="form-actions">
          <button type="button" className="btn btn-primary" onClick={exportData}>
            <DownloadCloud size={15} strokeWidth={2} />
            Export Selected Data
          </button>
        </div>
      </div>
    </div>
  );
}
