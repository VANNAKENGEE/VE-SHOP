import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import type { ToastMessage } from '../types/store';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
  alignLeft?: boolean;
}

export function ToastContainer({ toasts, onDismiss, alignLeft = false }: ToastContainerProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Store notifications"
      className={`pointer-events-none fixed bottom-5 z-50 flex w-[calc(100%-2.5rem)] max-w-sm flex-col gap-2.5 ${
        alignLeft ? 'left-5' : 'right-5'
      }`}
    >
      {toasts.map((toast) => {
        const toneStyles =
          toast.tone === 'success'
            ? 'border-emerald-400/35 text-emerald-300'
            : toast.tone === 'error'
              ? 'border-rose-400/40 text-rose-300'
              : toast.tone === 'warning'
                ? 'border-amber-400/40 text-amber-300'
                : 'border-cyan-400/35 text-cyan-300';

        const Icon =
          toast.tone === 'success'
            ? CheckCircle2
            : toast.tone === 'error' || toast.tone === 'warning'
              ? AlertCircle
              : Info;

        return (
          <div
            key={toast.id}
            role="status"
            className={`glass-panel pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-2xl ${toneStyles}`}
          >
            <Icon className="mt-0.5 h-4.5 w-4.5 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-white">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-xs text-slate-300">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="rounded p-1 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
