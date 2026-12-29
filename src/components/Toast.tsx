import React from 'react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Toast: React.FC = () => {
  const { toast, dismissToast } = useStore();

  if (!toast) return null;

  return (
    <div
      className="athar-toast"
      role="status"
      aria-live="polite"
      data-tone={toast.tone ?? 'bronze'}
    >
      <span className="athar-toast-dot" aria-hidden="true" />
      <span>{toast.text}</span>
      <button
        type="button"
        className="athar-toast-close"
        aria-label="إغلاق الإشعار"
        onClick={dismissToast}
      >
        <X size={16} strokeWidth={1.7} />
      </button>
    </div>
  );
};
