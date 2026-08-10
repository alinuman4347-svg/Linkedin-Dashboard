export default function StatusBadge({ label, bg, color }) {
  return (
    <span className="badge" style={{ background: bg, color }}>
      {label}
    </span>
  );
}
