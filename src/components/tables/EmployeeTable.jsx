import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { EMP_STATUS_STYLE, fmt } from '../../data/mockData';
import { useCollection } from '../../firebase/hooks';
import { updateDocById } from '../../firebase/firestore';
import Avatar from '../common/Avatar';
import StatusBadge from '../common/StatusBadge';
import RowMenu from '../common/RowMenu';
import SearchInput from '../common/SearchInput';
import Pagination from '../common/Pagination';

const STATUS_OPTIONS = ['All', ...Object.keys(EMP_STATUS_STYLE)];
const PAGE_SIZE = 6;

export default function EmployeeTable({ limit, onViewAll }) {
  const { showToast, setRoute } = useApp();
  const { data: employees } = useCollection('employees');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [location, setLocation] = useState('All');
  const [openId, setOpenId] = useState(null);
  const [page, setPage] = useState(1);

  const locationOptions = useMemo(() => ['All', ...new Set(employees.map((e) => e.location))], [employees]);

  const filtered = useMemo(() => {
    return employees.filter((e) => {
      if (search && !e.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (status !== 'All' && e.status !== status) return false;
      if (location !== 'All' && e.location !== location) return false;
      return true;
    });
  }, [employees, search, status, location]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = limit
    ? filtered.slice(0, limit)
    : filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function actionsFor(emp) {
    return [
      { label: 'View Employee', onClick: () => showToast(`Viewing ${emp.name}`) },
      { label: 'View Uploaded Files', onClick: () => { setRoute('history'); showToast(`Opening files for ${emp.name}`); } },
      { label: 'View Collected Profiles', onClick: () => { setRoute('profiles'); showToast(`Opening profiles for ${emp.name}`); } },
      { label: 'Download Report', onClick: () => showToast(`Downloading report for ${emp.name}`) },
      {
        label: 'Disable Account',
        color: '#dc2626',
        onClick: () => {
          updateDocById('employees', emp.id, { status: 'Inactive' });
          showToast(`${emp.name} account disabled`);
        },
      },
    ];
  }

  return (
    <div className="panel table-panel">
      <div className="table-head">
        <div className="panel-title">Employee Performance</div>
        <div className="table-filters">
          <SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Search employee…" style={{ width: 170 }} />
          <select className="select" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
            {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select className="select" value={location} onChange={(e) => { setLocation(e.target.value); setPage(1); }}>
            {locationOptions.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
      </div>

      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Files</th>
              <th>Total Records</th>
              <th>Valid</th>
              <th>Duplicate</th>
              <th>Failed</th>
              <th>Completion</th>
              <th>Last Upload</th>
              <th>Status</th>
              <th className="align-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((e) => {
              const st = EMP_STATUS_STYLE[e.status];
              return (
                <tr key={e.id}>
                  <td>
                    <div className="cell-person">
                      <Avatar name={e.name} size={32} />
                      <div>
                        <div className="cell-name">{e.name}</div>
                        <div className="cell-sub">{e.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>{e.files}</td>
                  <td>{fmt(e.total)}</td>
                  <td className="text-good">{fmt(e.valid)}</td>
                  <td className="text-warn">{e.dup}</td>
                  <td className="text-bad">{e.failed}</td>
                  <td style={{ minWidth: 110 }}>
                    <div className="rate-cell">
                      <div className="rate-track"><div className="rate-fill" style={{ width: `${e.rate}%` }} /></div>
                      <span>{e.rate}%</span>
                    </div>
                  </td>
                  <td className="cell-muted">{e.last}</td>
                  <td><StatusBadge label={e.status} bg={st.bg} color={st.color} /></td>
                  <td className="align-right">
                    <RowMenu id={e.id} openId={openId} onToggle={setOpenId} actions={actionsFor(e)} />
                  </td>
                </tr>
              );
            })}
            {visible.length === 0 && (
              <tr><td colSpan={10} className="empty-row">No employees match these filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="table-foot">
        <span className="table-count">
          Showing {visible.length} of {filtered.length} employees
        </span>
        {limit ? (
          <button type="button" className="btn btn-ghost" onClick={onViewAll}>View All Employees</button>
        ) : (
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        )}
      </div>
    </div>
  );
}
