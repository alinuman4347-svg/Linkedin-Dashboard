import { initials, avatarColor } from '../../data/mockData';

export default function Avatar({ name, size = 32 }) {
  return (
    <div
      className="avatar"
      style={{
        width: size,
        height: size,
        background: avatarColor(name),
        fontSize: Math.round(size * 0.38),
      }}
    >
      {initials(name)}
    </div>
  );
}
