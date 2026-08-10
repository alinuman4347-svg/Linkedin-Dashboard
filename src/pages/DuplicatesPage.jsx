import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useCollection } from '../firebase/hooks';
import { updateDocById, deleteDocById } from '../firebase/firestore';
import RowMenu from '../components/common/RowMenu';

export default function DuplicatesPage() {
  const { showToast } = useApp();
  const { data: duplicates } = useCollection('duplicates');
  const [openId, setOpenId] = useState(null);

  const visible = duplicates.filter((d) => !d.resolved);

  function resolve(d, action) {
    if (action === 'duplicate deleted') deleteDocById('duplicates', d.id);
    else updateDocById('duplicates', d.id, { resolved: true });
    showToast(`${d.name}: ${action}`);
  }

  function actionsFor(d) {
    return [
      { label: 'Merge Records', onClick: () => resolve(d, 'records merged') },
      { label: 'Keep Both (Not a Duplicate)', onClick: () => resolve(d, 'kept as separate profiles') },
      { label: 'Delete Duplicate', color: '#dc2626', onClick: () => resolve(d, 'duplicate deleted') },
    ];
  }

  return (
    <div className="page-stack">
      <div className="panel table-panel">
        <div className="table-head">
          <div className="panel-title">Duplicate Records</div>
          <span className="table-count">{visible.length} pending review</span>
        </div>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Profile</th>
                <th>Matches</th>
                <th>Similarity</th>
                <th>Collected By</th>
                <th>Date</th>
                <th className="align-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((d) => (
                <tr key={d.id}>
                  <td><div className="cell-name">{d.name}</div><div className="cell-sub">{d.email}</div></td>
                  <td className="cell-muted">{d.matches}</td>
                  <td>
                    <span className="badge" style={{ background: d.similarity >= 97 ? '#fee2e2' : '#ffedd5', color: d.similarity >= 97 ? '#dc2626' : '#c2760a' }}>
                      {d.similarity}% match
                    </span>
                  </td>
                  <td className="cell-muted">{d.by}</td>
                  <td className="cell-muted">{d.date}</td>
                  <td className="align-right">
                    <RowMenu id={d.id} openId={openId} onToggle={setOpenId} actions={actionsFor(d)} />
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr><td colSpan={6} className="empty-row">All duplicates have been reviewed.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
