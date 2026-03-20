import { AlertCircle, RefreshCcw } from "lucide-react";

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="w-14 h-14 bg-red-50 border border-red-100 flex items-center justify-center mb-4">
        <AlertCircle size={22} className="text-red-400" />
      </div>
      <p className="font-display text-2xl font-light text-ink-800 mb-2">
        Something went wrong
      </p>
      <p className="text-ink-500 text-sm max-w-sm mb-6">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 bg-ink-950 text-cream px-6 py-3 text-sm font-medium hover:bg-ink-800 transition-colors"
        >
          <RefreshCcw size={14} />
          Try Again
        </button>
      )}
    </div>
  );
}
