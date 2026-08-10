import { useMemo, useState } from 'react';
import { FileSpreadsheet } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { UPLOAD_STATUS_STYLE } from '../../data/mockData';
import { useCollection } from '../../firebase/hooks';
import { deleteDocById } from '../../firebase/firestore';
import StatusBadge from '../common/StatusBadge';
import RowMenu from '../common/RowMenu';
import SearchInput from '../common/SearchInput';
import Pagination from '../common/Pagination';

const STATUS_OPTIONS = ['All', ...Object.keys(UPLOAD_STATUS_STYLE)];
const PAGE_SIZE = 6;

export default function UploadsTable({ limit, title, showFilters }) {
  const { isAdmin, showToast, currentEmployeeName } = useApp();
  const { data: uploads } = useCollection('uploads');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [openId, setOpenId] = useState(null);
  const [page, setPage] = useState(1);

  const scoped = isAdmin ? uploads : uploads.filter((u) => u.by === currentEmployeeName);

  const filtered = useMemo(() => {
    return scoped.filter((u) => {
      if (search && !u.file.toLowerCase().includes(search.toLowerCase())) return false;
      if (status !== 'All' && u.status !== status) return false;
      return true;
    });
  }, [scoped, search, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = limit ? filtered.slice(0, limit) : filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function actionsFor(u) {
    return [
      { label: 'View File', onClick: () => showToast(`Opening ${u.file}`) },
      { label: 'View Imported Data', onClick: () => showToast('Viewing imported data') },
      { label: 'Download Original', onClick: () => showToast('Downloading original file') },
      { label: 'Download Error Report', onClick: () => showToast('Downloading error report') },
      {
        label: 'Delete Upload',
        color: '#dc2626',
        onClick: () => {
          deleteDocById('uploads', u.id);
          showToast(`${u.file} deleted`);
        },
      },
    ];
  }

  return (
    <div className="panel table-panel">
      <div className="table-head">
        <div className="panel-title">{title || (isAdmin ? 'Recent Excel Uploads' : 'My Recent Uploads')}</div>
        {showFilters ? (
          <div className="table-filters">
            <SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search file name…" style={{ width: 190 }} />
            <select className="select" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
              {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        ) : (
          <span className="table-count">{filtered.length} files</span>
        )}
      </div>

      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>File Name</th>
              {isAdmin && <th>Uploaded By</th>}
              <th>Date</th>
              <th>Rows</th>
              <th>Imported</th>
              <th>Dup.</th>
              <th>Failed</th>
              <th>Status</th>
              <th className="align-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((u) => {
              const isProcessing = u.status === 'Processing';
              const st = UPLOAD_STATUS_STYLE[u.status];
              return (
                <tr key={u.id}>
                  <td>
                    <div className="cell-file">
                      <FileSpreadsheet size={15} strokeWidth={2} color="#16a34a" />
                      {u.file}
                    </div>
                  </td>
                  {isAdmin && <td className="cell-muted">{u.by}</td>}
                  <td className="cell-muted">{u.date}</td>
                  <td>{u.rows}</td>
                  <td className="text-good">{u.imported}</td>
                  <td className="text-warn">{u.dup}</td>
                  <td className="text-bad">{u.failed}</td>
                  <td style={{ minWidth: 130 }}>
                    {isProcessing ? (
                      <div className="progress-cell">
                        <span className="spinner" />
                        <div className="rate-track" style={{ width: 50 }}><div className="rate-fill" style={{ width: `${u.progress}%` }} /></div>
                        <span className="progress-pct">{u.progress}%</span>
                      </div>
                    ) : (
                      <StatusBadge label={u.status} bg={st.bg} color={st.color} />
                    )}
                  </td>
                  <td className="align-right">
                    <RowMenu id={u.id} openId={openId} onToggle={setOpenId} actions={actionsFor(u)} />
                  </td>
                </tr>
              );
            })}
            {visible.length === 0 && (
              <tr><td colSpan={9} className="empty-row">No uploads match these filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {!limit && (
        <div className="table-foot">
          <span className="table-count">Showing {visible.length} of {filtered.length} uploads</span>
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </div>
      )}
    </div>
  );
}
