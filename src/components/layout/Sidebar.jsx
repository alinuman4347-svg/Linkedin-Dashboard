import {
  LayoutGrid, List, UserPlus, UploadCloud, Clock, Users,
  BarChart2, Copy, AlertOctagon, Activity, DownloadCloud, Settings, LogOut, Menu,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { NAV_ITEMS } from '../../data/mockData';

const ICONS = {
  dashboard: LayoutGrid,
  profiles: List,
  add: UserPlus,
  excel: UploadCloud,
  history: Clock,
  employees: Users,
  reports: BarChart2,
  duplicates: Copy,
  failed: AlertOctagon,
  activity: Activity,
  export: DownloadCloud,
  settings: Settings,
  logout: LogOut,
};

export default function Sidebar() {
  const { isAdmin, collapsed, setCollapsed, route, setRoute, openUpload, logout } = useApp();

  const items = NAV_ITEMS.filter((n) => (isAdmin ? n.admin : n.emp));

  function handleClick(item) {
    if (item.key === 'logout') {
      logout();
      return;
    }
    if (item.key === 'excel') {
      openUpload();
      setRoute('history');
      return;
    }
    setRoute(item.key);
  }

  return (
    <aside className={`sidebar${collapsed ? ' collapsed' : ''}`}>
      <div className="sidebar-brand">
        <div className="brand-mark">LD</div>
        {!collapsed && <span className="brand-name">LinkedIn DCS</span>}
      </div>

      <nav className="sidebar-nav">
        {items.map((item) => {
          const Icon = ICONS[item.key];
          const active = route === item.key;
          return (
            <div
              key={item.key}
              className={`nav-item${active ? ' active' : ''}`}
              onClick={() => handleClick(item)}
              title={collapsed ? item.label : undefined}
            >
              <Icon size={18} strokeWidth={2} />
              {!collapsed && <span>{item.label}</span>}
            </div>
          );
        })}
      </nav>

      <div className="sidebar-collapse" onClick={() => setCollapsed((c) => !c)}>
        <Menu size={18} strokeWidth={2} />
        {!collapsed && <span>Collapse</span>}
      </div>
    </aside>
  );
}
