/**
 * Facility / training zone card matching the Stitch homepage design.
 */
export default function FeatureCard({
  image,
  imageAlt,
  title,
  description,
  icon: Icon,
  wide = false,
}) {
  return (
    <article
      className={`bg-surface-container border border-outline-variant rounded-2xl overflow-hidden flex flex-col h-full hover:border-primary/40 transition-colors duration-200 ${
        wide ? 'md:col-span-2 lg:col-span-2' : ''
      }`}
    >
      <img
        src={image}
        alt={imageAlt}
        loading="lazy"
        decoding="async"
        className="w-full h-52 object-cover"
      />
      <div className="p-6 flex flex-col gap-2 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-title text-lg font-semibold text-on-surface">
            {title}
          </h3>
          {Icon && (
            <Icon className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
          )}
        </div>
        <p
          className={`font-body text-sm text-on-surface-variant leading-relaxed ${
            wide ? 'max-w-2xl' : ''
          }`}
        >
          {description}
        </p>
      </div>
    </article>
  );
}
