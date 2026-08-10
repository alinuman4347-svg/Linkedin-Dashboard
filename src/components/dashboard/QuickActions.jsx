import {
  UploadCloud, UserPlus, Building2, AlertOctagon, Copy, Download, Clock,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function QuickActions() {
  const { isAdmin, showToast, setRoute, openUpload } = useApp();

  const adminActions = [
    { label: 'Upload Excel File', icon: UploadCloud, bg: '#eef4ff', color: '#2563eb', onClick: openUpload },
    { label: 'Add Profile Manually', icon: UserPlus, bg: '#f3f0ff', color: '#7c3aed', onClick: () => setRoute('add') },
    { label: 'Add Employee', icon: Building2, bg: '#e6f9f2', color: '#0d9488', onClick: () => showToast('Opening add employee form') },
    { label: 'Review Failed Records', icon: AlertOctagon, bg: '#fee2e2', color: '#dc2626', onClick: () => setRoute('failed') },
    { label: 'Review Duplicate Profiles', icon: Copy, bg: '#ffedd5', color: '#d97706', onClick: () => setRoute('duplicates') },
    { label: 'Export All Data', icon: Download, bg: '#eef4ff', color: '#2563eb', onClick: () => setRoute('export') },
  ];

  const empActions = [
    { label: 'Upload Excel', icon: UploadCloud, bg: '#eef4ff', color: '#2563eb', onClick: openUpload },
    { label: 'Add Profile', icon: UserPlus, bg: '#f3f0ff', color: '#7c3aed', onClick: () => setRoute('add') },
    { label: 'View My Uploads', icon: Clock, bg: '#e6f9f2', color: '#0d9488', onClick: () => setRoute('history') },
    { label: 'Correct Failed Records', icon: AlertOctagon, bg: '#fee2e2', color: '#dc2626', onClick: () => setRoute('failed') },
    { label: 'Review Duplicates', icon: Copy, bg: '#ffedd5', color: '#d97706', onClick: () => setRoute('duplicates') },
    { label: 'Export My Data', icon: Download, bg: '#eef4ff', color: '#2563eb', onClick: () => setRoute('export') },
  ];

  const actions = isAdmin ? adminActions : empActions;

  return (
    <div className="panel">
      <div className="panel-title" style={{ marginBottom: 16 }}>Quick Actions</div>
      <div className="quick-grid">
        {actions.map((qa) => {
          const Icon = qa.icon;
          return (
            <div key={qa.label} className="quick-card" onClick={qa.onClick}>
              <div className="quick-icon" style={{ background: qa.bg }}>
                <Icon size={16} strokeWidth={2} color={qa.color} />
              </div>
              <span>{qa.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
