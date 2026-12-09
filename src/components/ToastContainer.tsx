import React from 'react';
import { usePassport } from '../context/PassportContext';
import { Icon } from './Icon';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = usePassport();

  if (toasts.length === 0) return null;

  return (
    <div
      className="no-print fixed bottom-gutter-lg right-gutter-lg z-50 flex flex-col gap-2 max-w-sm"
      aria-live="polite"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="px-4 py-3 rounded-md bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface shadow-lg flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2">
            <Icon
              name={t.tone === 'success' ? 'check_circle' : 'info'}
              filled
              className="text-body-lg shrink-0"
            />
            <span className="font-label text-label-md">{t.message}</span>
          </div>
          <button
            type="button"
            onClick={() => dismissToast(t.id)}
            aria-label="Dismiss notification"
            className="opacity-75 hover:opacity-100"
          >
            <Icon name="close" className="text-body-md" />
          </button>
        </div>
      ))}
    </div>
  );
};
