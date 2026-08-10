import {
  Users, PlusCircle, FileSpreadsheet, CheckCircle2, AlertTriangle, Copy, XCircle, Target,
  TrendingUp, TrendingDown,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const ADMIN_CARDS = [
  { label: 'Total Profiles', value: '12,840', delta: '+8.2%', up: true, icon: Users, bg: '#eef4ff', color: '#2563eb', compare: 'vs last period: 11,860' },
  { label: 'Profiles Added Today', value: '286', delta: '+14.1%', up: true, icon: PlusCircle, bg: '#eef4ff', color: '#2563eb', compare: 'vs yesterday: 251' },
  { label: 'Total Employees', value: '18', delta: '+2', up: true, icon: Users, bg: '#f3f0ff', color: '#7c3aed', compare: 'vs last month: 16' },
  { label: 'Excel Files Uploaded', value: '142', delta: '+6.5%', up: true, icon: FileSpreadsheet, bg: '#e6f9f2', color: '#0d9488', compare: 'vs last period: 133' },
  { label: 'Valid Profiles', value: '11,430', delta: '+9.0%', up: true, icon: CheckCircle2, bg: '#dcfce7', color: '#16a34a', compare: '89% of total' },
  { label: 'Incomplete Profiles', value: '690', delta: '-3.4%', up: false, icon: AlertTriangle, bg: '#ffedd5', color: '#d97706', compare: '5.4% of total' },
  { label: 'Duplicate Profiles', value: '420', delta: '-5.1%', up: false, icon: Copy, bg: '#dbeafe', color: '#2563eb', compare: '3.3% of total' },
  { label: 'Failed Records', value: '300', delta: '+1.8%', up: true, icon: XCircle, bg: '#fee2e2', color: '#dc2626', compare: '2.3% of total' },
];

const EMPLOYEE_CARDS = [
  { label: 'My Total Profiles', value: '3,200', delta: '+11.4%', up: true, icon: Users, bg: '#eef4ff', color: '#2563eb', compare: 'vs last period: 2,873' },
  { label: 'Profiles Added Today', value: '42', delta: '+9.0%', up: true, icon: PlusCircle, bg: '#eef4ff', color: '#2563eb', compare: 'vs yesterday: 38' },
  { label: 'My Excel Uploads', value: '24', delta: '+3', up: true, icon: FileSpreadsheet, bg: '#e6f9f2', color: '#0d9488', compare: 'vs last period: 21' },
  { label: 'Successfully Imported', value: '2,890', delta: '+8.7%', up: true, icon: CheckCircle2, bg: '#dcfce7', color: '#16a34a', compare: '90% success rate' },
  { label: 'Incomplete Profiles', value: '112', delta: '-2.1%', up: false, icon: AlertTriangle, bg: '#ffedd5', color: '#d97706', compare: '3.5% of my total' },
  { label: 'Duplicate Profiles', value: '180', delta: '-4.0%', up: false, icon: Copy, bg: '#dbeafe', color: '#2563eb', compare: '5.6% of my total' },
  { label: 'Failed Records', value: '130', delta: '+0.9%', up: true, icon: XCircle, bg: '#fee2e2', color: '#dc2626', compare: '4.1% of my total' },
  { label: 'My Qualified Leads', value: '96', delta: '+15.2%', up: true, icon: Target, bg: '#f3f0ff', color: '#7c3aed', compare: 'vs last period: 83' },
];

export default function KpiCards() {
  const { isAdmin, showToast } = useApp();
  const cards = isAdmin ? ADMIN_CARDS : EMPLOYEE_CARDS;

  return (
    <div className="kpi-grid">
      {cards.map((c) => {
        const Icon = c.icon;
        const DeltaIcon = c.up ? TrendingUp : TrendingDown;
        return (
          <div
            key={c.label}
            className="kpi-card"
            onClick={() => showToast(`Opening "${c.label}" detail view`)}
          >
            <div className="kpi-top">
              <div className="kpi-icon" style={{ background: c.bg }}>
                <Icon size={18} strokeWidth={2} color={c.color} />
              </div>
              <div
                className="kpi-delta"
                style={{ color: c.up ? '#006300' : '#dc2626', background: c.up ? '#f0fdf4' : '#fef2f2' }}
              >
                <DeltaIcon size={12} strokeWidth={2.5} />
                <span>{c.delta}</span>
              </div>
            </div>
            <div>
              <div className="kpi-value">{c.value}</div>
              <div className="kpi-label">{c.label}</div>
            </div>
            <div className="kpi-compare">{c.compare}</div>
          </div>
        );
      })}
    </div>
  );
}
