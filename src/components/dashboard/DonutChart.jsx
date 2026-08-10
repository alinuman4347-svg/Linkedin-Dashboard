import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { fmt } from '../../data/mockData';

const SEGMENTS = [
  { label: 'Complete Profiles', value: 10740, color: '#16a34a' },
  { label: 'Incomplete Profiles', value: 690, color: '#f59e0b' },
  { label: 'Duplicate Profiles', value: 420, color: '#3b82f6' },
  { label: 'Invalid Profiles', value: 990, color: '#ef4444' },
];

function DonutTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-row">
        <span className="chart-tooltip-dot" style={{ background: d.color }} />
        <span className="chart-tooltip-name">{d.label}</span>
        <span className="chart-tooltip-value">{fmt(d.value)}</span>
      </div>
    </div>
  );
}

export default function DonutChart() {
  const total = SEGMENTS.reduce((a, b) => a + b.value, 0);

  return (
    <div className="panel donut-panel">
      <div className="panel-title" style={{ marginBottom: 14 }}>Data Quality Overview</div>

      <div className="donut-wrap">
        <ResponsiveContainer width={180} height={180}>
          <PieChart>
            <Pie
              data={SEGMENTS}
              dataKey="value"
              nameKey="label"
              innerRadius={62}
              outerRadius={84}
              paddingAngle={2}
              stroke="#fff"
              strokeWidth={2}
              startAngle={90}
              endAngle={-270}
            >
              {SEGMENTS.map((s) => <Cell key={s.label} fill={s.color} />)}
            </Pie>
            <Tooltip content={<DonutTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="donut-center">
          <div className="donut-total">{fmt(total)}</div>
          <div className="donut-total-label">Total Records</div>
        </div>
      </div>

      <div className="donut-legend">
        {SEGMENTS.map((s) => (
          <div className="donut-legend-row" key={s.label}>
            <div className="donut-legend-name">
              <i style={{ background: s.color }} />
              {s.label}
            </div>
            <div className="donut-legend-value">{fmt(s.value)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
