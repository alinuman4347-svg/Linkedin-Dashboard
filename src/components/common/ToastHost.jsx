import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function ToastHost() {
  const { toast } = useApp();
  if (!toast) return null;

  return (
    <div className="toast">
      <CheckCircle2 size={15} strokeWidth={2} color="#4ade80" />
      {toast}
    </div>
  );
}
