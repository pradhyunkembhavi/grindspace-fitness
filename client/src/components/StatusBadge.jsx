const STATUS_STYLES = {
  ACTIVE: 'bg-success-container text-on-success-container border-success/40',
  SCHEDULED: 'bg-warning-container text-on-warning-container border-warning/40',
  PENDING: 'bg-warning-container text-on-warning-container border-warning/40',
  EXPIRED: 'bg-error-container text-on-error-container border-error/40',
  CANCELLED: 'bg-surface-container-high text-on-surface-variant border-outline',
  FEATURED: 'bg-primary-container text-on-primary-container border-primary/40',
};

/**
 * Semantic pill badge for membership, payment, and plan statuses.
 */
export default function StatusBadge({ status = 'ACTIVE', label, className = '' }) {
  const key = String(status).toUpperCase();
  const style = STATUS_STYLES[key] || STATUS_STYLES.FEATURED;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full border font-mono text-xs font-medium uppercase tracking-wider ${style} ${className}`}
    >
      {label || status}
    </span>
  );
}
