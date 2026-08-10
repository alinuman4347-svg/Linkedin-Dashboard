import { useEffect, useRef } from 'react';
import { MoreHorizontal } from 'lucide-react';

export default function RowMenu({ id, openId, onToggle, actions }) {
  const ref = useRef(null);
  const open = openId === id;

  useEffect(() => {
    if (!open) return undefined;
    function onDocClick(e) {
      if (ref.current && !ref.current.contains(e.target)) onToggle(null);
    }
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open, onToggle]);

  return (
    <div className="row-menu" ref={ref}>
      <button
        type="button"
        className="icon-btn"
        aria-label="Row actions"
        onClick={(e) => { e.stopPropagation(); onToggle(open ? null : id); }}
      >
        <MoreHorizontal size={16} />
      </button>
      {open && (
        <div className="row-menu-panel" role="menu">
          {actions.map((act) => (
            <div
              key={act.label}
              role="menuitem"
              className="row-menu-item"
              style={{ color: act.color || '#33394c' }}
              onClick={(e) => { e.stopPropagation(); onToggle(null); act.onClick(); }}
            >
              {act.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
