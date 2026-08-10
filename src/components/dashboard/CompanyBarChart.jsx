import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell, LabelList, ResponsiveContainer } from 'recharts';
import { COMPANIES, fmt } from '../../data/mockData';

function CoTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-row">
        <span className="chart-tooltip-dot" style={{ background: '#2563eb' }} />
        <span className="chart-tooltip-name">{d.name}</span>
        <span className="chart-tooltip-value">{fmt(d.value)}</span>
      </div>
    </div>
  );
}

export default function CompanyBarChart() {
  const max = Math.max(...COMPANIES.map((c) => c.value));

  return (
    <div className="panel">
      <div className="panel-title" style={{ marginBottom: 16 }}>Profiles by Company</div>
      <ResponsiveContainer width="100%" height={230}>
        <BarChart data={COMPANIES} margin={{ top: 20, right: 8, left: -18, bottom: 0 }} barCategoryGap={22}>
          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: '#8a90a3' }}
          />
          <YAxis hide domain={[0, max * 1.15]} />
          <Tooltip content={<CoTooltip />} cursor={{ fill: '#f6f7fb' }} />
          <Bar dataKey="value" radius={[8, 8, 3, 3]} maxBarSize={40}>
            {COMPANIES.map((c) => <Cell key={c.name} fill="#2563eb" />)}
            <LabelList dataKey="value" position="top" formatter={fmt} style={{ fontSize: 11.5, fill: '#7a8194', fontWeight: 600 }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
