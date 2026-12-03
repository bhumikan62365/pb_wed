import { Info, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-indigo-500/30 bg-[#12151F]/95 px-4 py-3 text-sm text-zinc-100 shadow-2xl backdrop-blur-md"
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
      <p className="flex-1 leading-snug">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="text-zinc-400 hover:text-zinc-100 transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
