import { useState } from 'react';
import {
  UploadCloud, ShieldCheck, Copy, UserPlus, AlertOctagon,
} from 'lucide-react';
import { useCollection } from '../firebase/hooks';

const TYPE_META = {
  upload: { icon: UploadCloud, color: '#2563eb', bg: '#eef4ff' },
  admin: { icon: ShieldCheck, color: '#7c3aed', bg: '#f3f0ff' },
  duplicate: { icon: Copy, color: '#d97706', bg: '#ffedd5' },
  profile: { icon: UserPlus, color: '#16a34a', bg: '#dcfce7' },
  failed: { icon: AlertOctagon, color: '#dc2626', bg: '#fee2e2' },
};

const FILTERS = ['All', 'upload', 'admin', 'duplicate', 'profile', 'failed'];
const FILTER_LABELS = { All: 'All', upload: 'Uploads', admin: 'Admin', duplicate: 'Duplicates', profile: 'Profiles', failed: 'Failures' };

export default function ActivityLogPage() {
  const { data: activityLog } = useCollection('activityLog');
  const [filter, setFilter] = useState('All');
  const visible = filter === 'All' ? activityLog : activityLog.filter((a) => a.type === filter);

  return (
    <div className="page-stack">
      <div className="panel">
        <div className="table-head" style={{ marginBottom: 18 }}>
          <div className="panel-title">Activity Log</div>
          <div className="segmented">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={`segmented-btn${filter === f ? ' active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {FILTER_LABELS[f]}
              </button>
            ))}
          </div>
        </div>

        <div className="timeline">
          {visible.map((a) => {
            const meta = TYPE_META[a.type];
            const Icon = meta.icon;
            return (
              <div className="timeline-row" key={a.id}>
                <div className="timeline-icon" style={{ background: meta.bg }}>
                  <Icon size={15} strokeWidth={2} color={meta.color} />
                </div>
                <div className="timeline-body">
                  <div className="timeline-text"><b>{a.who}</b> {a.action} <b>{a.target}</b></div>
                  <div className="timeline-time">{a.time}</div>
                </div>
              </div>
            );
          })}
          {visible.length === 0 && <div className="empty-row">No activity of this type yet.</div>}
        </div>
      </div>
    </div>
  );
}
