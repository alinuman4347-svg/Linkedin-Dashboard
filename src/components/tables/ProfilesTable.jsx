import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { LEAD_STATUS_STYLE } from '../../data/mockData';
import { useCollection } from '../../firebase/hooks';
import { deleteDocById } from '../../firebase/firestore';
import StatusBadge from '../common/StatusBadge';
import RowMenu from '../common/RowMenu';
import SearchInput from '../common/SearchInput';
import Pagination from '../common/Pagination';

const LEAD_OPTIONS = ['All', ...Object.keys(LEAD_STATUS_STYLE)];
const PAGE_SIZE = 8;

export default function ProfilesTable({ limit, title, showLeadFilter }) {
  const { isAdmin, showToast, currentEmployeeName } = useApp();
  const { data: allProfiles } = useCollection('profiles');
  const [search, setSearch] = useState('');
  const [lead, setLead] = useState('All');
  const [openId, setOpenId] = useState(null);
  const [page, setPage] = useState(1);

  const scoped = isAdmin ? allProfiles : allProfiles.filter((p) => p.by === currentEmployeeName);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return scoped.filter((p) => {
      if (q && !(p.name.toLowerCase().includes(q) || p.company.toLowerCase().includes(q) || p.location.toLowerCase().includes(q))) return false;
      if (lead !== 'All' && p.lead !== lead) return false;
      return true;
    });
  }, [scoped, search, lead]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = limit ? filtered.slice(0, limit) : filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function actionsFor(p) {
    return [
      { label: 'View', onClick: () => showToast(`Viewing ${p.name}`) },
      { label: 'Edit', onClick: () => showToast(`Editing ${p.name}`) },
      { label: 'Assign', onClick: () => showToast(`${p.name} assigned`) },
      { label: 'Mark as Duplicate', color: '#d97706', onClick: () => showToast(`${p.name} marked as duplicate`) },
      {
        label: 'Delete',
        color: '#dc2626',
        onClick: () => {
          deleteDocById('profiles', p.id);
          showToast(`${p.name} deleted`);
        },
      },
    ];
  }

  return (
    <div className="panel table-panel">
      <div className="table-head">
        <div className="panel-title">{title || (isAdmin ? 'Recent LinkedIn Profiles' : 'My Recent Profiles')}</div>
        <div className="table-filters">
          <SearchInput value={search} onChange={(v) => { setSearch(v); setPage(1); }} placeholder="Filter by name, company, location…" style={{ width: 230 }} />
          {showLeadFilter && (
            <select className="select" value={lead} onChange={(e) => { setLead(e.target.value); setPage(1); }}>
              {LEAD_OPTIONS.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          )}
        </div>
      </div>

      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>Full Name</th>
              <th>Location</th>
              <th>Company</th>
              <th>Job Title</th>
              <th>LinkedIn</th>
              <th>Collected By</th>
              <th>Date Added</th>
              <th>Lead Status</th>
              <th className="align-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((p) => {
              const st = LEAD_STATUS_STYLE[p.lead];
              return (
                <tr key={p.id}>
                  <td>
                    <div className="cell-name">{p.name}</div>
                    <div className="cell-sub">{p.email}</div>
                  </td>
                  <td className="cell-muted">{p.location}</td>
                  <td className="cell-muted">{p.company}</td>
                  <td className="cell-muted">{p.title}</td>
                  <td>
                    <a href={p.url} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
                      {p.url.replace('https://', '')}
                    </a>
                  </td>
                  <td className="cell-muted">{p.by}</td>
                  <td className="cell-muted">{p.date}</td>
                  <td><StatusBadge label={p.lead} bg={st.bg} color={st.color} /></td>
                  <td className="align-right">
                    <RowMenu id={p.id} openId={openId} onToggle={setOpenId} actions={actionsFor(p)} />
                  </td>
                </tr>
              );
            })}
            {visible.length === 0 && (
              <tr><td colSpan={9} className="empty-row">No profiles match these filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="table-foot">
        <span className="table-count">Showing {visible.length} of {filtered.length} profiles</span>
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      </div>
    </div>
  );
}
