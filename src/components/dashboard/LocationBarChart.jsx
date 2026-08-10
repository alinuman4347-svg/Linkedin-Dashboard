import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell, LabelList, ResponsiveContainer } from 'recharts';
import { LOCATIONS, fmt } from '../../data/mockData';

function LocTooltip({ active, payload }) {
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

export default function LocationBarChart() {
  const max = Math.max(...LOCATIONS.map((l) => l.value));

  return (
    <div className="panel">
      <div className="panel-title" style={{ marginBottom: 16 }}>Profiles by Location</div>
      <ResponsiveContainer width="100%" height={230}>
        <BarChart
          data={LOCATIONS}
          layout="vertical"
          margin={{ top: 0, right: 24, left: 0, bottom: 0 }}
          barCategoryGap={14}
        >
          <XAxis type="number" hide domain={[0, max * 1.05]} />
          <YAxis
            type="category"
            dataKey="name"
            width={130}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12.5, fill: '#3b4053', fontWeight: 600 }}
          />
          <Tooltip content={<LocTooltip />} cursor={{ fill: '#f6f7fb' }} />
          <Bar dataKey="value" radius={[0, 6, 6, 0]} maxBarSize={14}>
            {LOCATIONS.map((l) => <Cell key={l.name} fill="#2563eb" />)}
            <LabelList
              dataKey="value"
              position="right"
              formatter={fmt}
              style={{ fontSize: 12, fill: '#7a8194', fontWeight: 600 }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
