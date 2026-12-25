import { Loader2 } from 'lucide-react';

/**
 * Minimal loading spinner for async states.
 */
export default function LoadingIndicator({ label = 'Loading...', className = '' }) {
  return (
    <div
      role="status"
      className={`inline-flex items-center gap-2 text-sm text-on-surface-variant ${className}`}
    >
      <Loader2 className="w-4 h-4 animate-spin text-primary" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
