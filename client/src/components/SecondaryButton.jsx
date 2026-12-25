import { Link } from 'react-router-dom';

/**
 * Secondary dark-surface outlined button matching the Grindspace design system.
 */
export default function SecondaryButton({
  children,
  to,
  type = 'button',
  onClick,
  disabled = false,
  fullWidth = false,
  className = '',
}) {
  const baseClasses = `inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[10px] bg-surface-container-high border border-outline text-on-surface font-display text-sm font-bold uppercase tracking-wider hover:border-primary hover:text-primary transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${
    fullWidth ? 'w-full' : ''
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={baseClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {children}
    </button>
  );
}
