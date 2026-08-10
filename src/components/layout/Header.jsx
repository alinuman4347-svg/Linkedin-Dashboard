import { useEffect, useRef, useState } from 'react';
import { Search, Calendar, Download, Bell, ChevronDown, Plus, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Avatar from '../common/Avatar';
import { useCollection } from '../../firebase/hooks';
import { downloadCsv } from '../../utils/exportCsv';

const NAV_TITLES = {
  dashboard: ['Dashboard Overview', null],
  profiles: ['All Profiles', 'Browse every LinkedIn profile collected by the team'],
  add: ['Add Profile', 'Manually add a new LinkedIn profile record'],
  history: ['Upload History', 'Every Excel / CSV file imported into the system'],
  employees: ['Employees', 'Manage employee accounts and performance'],
  reports: ['Reports', 'Company-wide performance and data-quality reporting'],
  duplicates: ['Duplicate Records', 'Profiles flagged as possible duplicates'],
  failed: ['Failed Records', 'Rows that failed validation during import'],
  activity: ['Activity Log', 'An audit trail of actions across the workspace'],
  export: ['Data Export', 'Export collected data in bulk'],
  settings: ['Settings', 'Account and workspace preferences'],
};

const DATE_PRESETS = ['Today', 'Last 7 days', 'Last 30 days', 'Month to date', 'Custom range'];

const NOTIFICATIONS = [
  { title: 'New Excel upload from Elena Popescu', time: '12 minutes ago', dot: '#2563eb' },
  { title: '42 duplicate profiles need review', time: '1 hour ago', dot: '#f59e0b' },
  { title: 'Weekly data quality report is ready', time: 'Yesterday', dot: '#16a34a' },
];

export default function Header() {
  const { isAdmin, setRoute, route, showToast, openUpload, currentUser, currentEmployeeName, logout } = useApp();
  const { data: profiles } = useCollection('profiles');
  const [search, setSearch] = useState('');
  const [dateLabel, setDateLabel] = useState('Last 30 days');
  const [dateOpen, setDateOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const dateRef = useRef(null);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    function onDocClick(e) {
      if (dateRef.current && !dateRef.current.contains(e.target)) setDateOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    }
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const [titleBase, subtitleOverride] = NAV_TITLES[route] || NAV_TITLES.dashboard;
  const title = route === 'dashboard' ? titleBase : titleBase;
  const subtitle = subtitleOverride
    || (isAdmin ? 'Monitor employee uploads, collected profiles, and data quality' : 'Track your own uploads, collected profiles, and data quality');

  function onExport() {
    const rows = isAdmin ? profiles : profiles.filter((p) => p.by === currentEmployeeName);
    downloadCsv('dashboard_report.csv', rows);
    showToast('Report exported: dashboard_report.csv');
  }

  return (
    <header className="app-header">
      <div className="header-titles">
        <div className="header-title">{title}</div>
        <div className="header-subtitle">{subtitle}</div>
      </div>

      <div className="header-search">
        <Search size={16} strokeWidth={2} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search profiles, employees, files…"
        />
      </div>

      <div className="header-dropdown" ref={dateRef}>
        <div className="header-pill" onClick={() => setDateOpen((o) => !o)}>
          <Calendar size={16} strokeWidth={2} />
          <span>{dateLabel}</span>
          <ChevronDown size={14} />
        </div>
        {dateOpen && (
          <div className="dropdown-panel date-panel">
            {DATE_PRESETS.map((d) => (
              <div
                key={d}
                className="dropdown-item"
                onClick={() => { setDateLabel(d); setDateOpen(false); showToast(`Date range set to "${d}"`); }}
              >
                <span>{d}</span>
                {d === dateLabel && <Check size={14} strokeWidth={2.5} />}
              </div>
            ))}
          </div>
        )}
      </div>

      <button type="button" className="btn btn-ghost" onClick={onExport}>
        <Download size={15} strokeWidth={2} />
        Export Report
      </button>

      <button type="button" className="btn btn-primary" onClick={openUpload}>
        <Plus size={15} strokeWidth={2} />
        Upload Excel
      </button>

      <div className="header-dropdown" ref={notifRef}>
        <button type="button" className="icon-btn bordered" onClick={() => setNotifOpen((o) => !o)} aria-label="Notifications">
          <Bell size={17} strokeWidth={2} />
          <span className="dot-badge" />
        </button>
        {notifOpen && (
          <div className="dropdown-panel notif-panel">
            <div className="dropdown-header">Notifications</div>
            {NOTIFICATIONS.map((n) => (
              <div className="notif-item" key={n.title}>
                <span className="notif-dot" style={{ background: n.dot }} />
                <div>
                  <div className="notif-title">{n.title}</div>
                  <div className="notif-time">{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="header-dropdown" ref={profileRef}>
        <div className="profile-trigger" onClick={() => setProfileOpen((o) => !o)}>
          <Avatar name={currentUser.name} size={32} />
          <ChevronDown size={14} strokeWidth={2} />
        </div>
        {profileOpen && (
          <div className="dropdown-panel profile-panel">
            <div className="profile-panel-head">
              <div className="profile-panel-name">{currentUser.name}</div>
              <div className="profile-panel-role">{currentUser.roleLabel}</div>
            </div>
            <div className="dropdown-item" onClick={() => { setRoute('settings'); setProfileOpen(false); }}>
              Account Settings
            </div>
            <div className="dropdown-item danger" onClick={() => logout()}>
              Log Out
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
