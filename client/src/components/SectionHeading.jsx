/**
 * Standardized section header with mono eyebrow, Space Grotesk uppercase title, and optional subtitle.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const alignClass = align === 'center' ? 'text-center items-center mx-auto' : 'items-start';

  return (
    <div className={`flex flex-col gap-2 max-w-2xl ${alignClass} ${className}`}>
      {eyebrow && (
        <span className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-2xl md:text-4xl font-bold uppercase tracking-tight text-on-surface">
        {title}
      </h2>
      {description && (
        <p className="font-body text-sm md:text-base text-on-surface-variant">
          {description}
        </p>
      )}
    </div>
  );
}
