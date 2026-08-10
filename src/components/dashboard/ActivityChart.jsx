import { useState } from 'react';
import {
  ComposedChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { LINE_DATA, fmt } from '../../data/mockData';

const PERIODS = ['daily', 'weekly', 'monthly'];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-label">{label}</div>
      {payload.map((p) => (
        <div className="chart-tooltip-row" key={p.dataKey}>
          <span className="chart-tooltip-dot" style={{ background: p.color }} />
          <span className="chart-tooltip-name">{p.name}</span>
          <span className="chart-tooltip-value">{fmt(p.value)}</span>
        </div>
      ))}
    </div>
  );
}

export default function ActivityChart() {
  const { isAdmin } = useApp();
  const [period, setPeriod] = useState('weekly');

  const src = LINE_DATA[period];
  const data = src.labels.map((label, i) => ({
    label,
    uploaded: src.uploaded[i],
    imported: src.imported[i],
    failed: src.failed[i],
  }));

  return (
    <div className="panel activity-panel">
      <div className="panel-head">
        <div className="panel-title">{isAdmin ? 'Profile Collection Activity' : 'My Profile Collection Activity'}</div>
        <div className="segmented">
          {PERIODS.map((p) => (
            <button
              key={p}
              type="button"
              className={`segmented-btn${period === p ? ' active' : ''}`}
              onClick={() => setPeriod(p)}
            >
              {p[0].toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="chart-legend">
        <span className="legend-item"><i style={{ background: '#94a3b8' }} />Uploaded</span>
        <span className="legend-item"><i style={{ background: '#2563eb' }} />Imported</span>
        <span className="legend-item"><i style={{ background: '#ef4444' }} />Failed</span>
      </div>

      <ResponsiveContainer width="100%" height={230}>
        <ComposedChart data={data} margin={{ top: 6, right: 8, left: -18, bottom: 0 }}>
          <defs>
            <linearGradient id="uploadedFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity={0.14} />
              <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="#eef0f6" />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: '#a3a8b8' }}
          />
          <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#a3a8b8' }} width={40} />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#e2e5ef' }} />
          <Area type="monotone" dataKey="uploaded" name="Uploaded" stroke="#94a3b8" strokeWidth={2} fill="url(#uploadedFill)" dot={false} activeDot={{ r: 4 }} />
          <Line type="monotone" dataKey="imported" name="Imported" stroke="#2563eb" strokeWidth={2.5} dot={{ r: 3, fill: '#2563eb', strokeWidth: 0 }} activeDot={{ r: 5 }} />
          <Line type="monotone" dataKey="failed" name="Failed" stroke="#ef4444" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
