import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useCollection } from '../firebase/hooks';
import { updateDocById } from '../firebase/firestore';
import RowMenu from '../components/common/RowMenu';

export default function FailedRecordsPage() {
  const { showToast } = useApp();
  const { data: failedRecords } = useCollection('failedRecords');
  const [openId, setOpenId] = useState(null);

  const visible = failedRecords.filter((f) => !f.fixed);

  function actionsFor(f) {
    return [
      { label: 'Edit & Retry', onClick: () => { updateDocById('failedRecords', f.id, { fixed: true }); showToast(`Row ${f.row} corrected and re-imported`); } },
      { label: 'View Source File', onClick: () => showToast(`Opening ${f.file}`) },
      { label: 'Ignore Row', color: '#dc2626', onClick: () => { updateDocById('failedRecords', f.id, { fixed: true }); showToast(`Row ${f.row} ignored`); } },
    ];
  }

  return (
    <div className="page-stack">
      <div className="panel table-panel">
        <div className="table-head">
          <div className="panel-title">Failed Records</div>
          <span className="table-count">{visible.length} rows need attention</span>
        </div>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Row</th>
                <th>Source File</th>
                <th>Name</th>
                <th>Email</th>
                <th>Failure Reason</th>
                <th>Uploaded By</th>
                <th>Date</th>
                <th className="align-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((f) => (
                <tr key={f.id}>
                  <td>#{f.row}</td>
                  <td className="cell-muted">{f.file}</td>
                  <td>{f.name}</td>
                  <td className="cell-muted">{f.email || '—'}</td>
                  <td><span className="badge" style={{ background: '#fee2e2', color: '#dc2626' }}>{f.reason}</span></td>
                  <td className="cell-muted">{f.by}</td>
                  <td className="cell-muted">{f.date}</td>
                  <td className="align-right">
                    <RowMenu id={f.id} openId={openId} onToggle={setOpenId} actions={actionsFor(f)} />
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr><td colSpan={8} className="empty-row">No failed records remaining.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
