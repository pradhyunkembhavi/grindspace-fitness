import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

/**
 * Membership plan card preserving the Stitch design and fixed INR pricing.
 */
export default function MembershipCard({
  plan,
  variant = 'full',
  ctaText,
}) {
  const features = variant === 'preview' ? plan.homeFeatures : plan.features;
  const buttonLabel = ctaText || (variant === 'preview' ? 'Choose Plan' : plan.ctaLabel);

  return (
    <article
      className={`bg-surface-container rounded-2xl p-6 flex flex-col justify-between gap-6 h-full transition-colors duration-150 ${
        plan.featured
          ? 'border-2 border-primary'
          : 'border border-outline-variant hover:border-outline'
      }`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <h3
            className={`font-display text-sm md:text-base font-bold uppercase tracking-wider ${
              plan.featured ? 'text-primary' : 'text-on-surface'
            }`}
          >
            {plan.name}
          </h3>
          {plan.featured ? (
            <StatusBadge status="FEATURED" label={plan.durationLabel} />
          ) : (
            <span className="font-mono text-xs text-on-surface-variant">
              {plan.durationLabel}
            </span>
          )}
        </div>

        <div className="flex items-baseline gap-1">
          <span className="font-display text-3xl md:text-4xl font-bold text-on-surface tabular-nums">
            {plan.formattedPrice}
          </span>
        </div>

        {variant === 'full' && plan.description && (
          <p className="font-body text-xs text-on-surface-variant leading-relaxed">
            {plan.description}
          </p>
        )}

        <ul
          className={`flex flex-col gap-2.5 pt-4 border-t border-outline-variant text-xs ${
            plan.featured ? 'text-on-surface' : 'text-on-surface-variant'
          }`}
        >
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <Link
        to={`/checkout?plan=${plan.id}`}
        state={{ selectedPlanId: plan.id }}
        className={`w-full inline-flex items-center justify-center px-6 py-3 rounded-[10px] font-display text-sm font-bold uppercase tracking-wider transition-colors duration-150 ${
          plan.featured
            ? 'bg-primary text-on-primary hover:bg-primary-hover'
            : 'bg-surface-container-high border border-outline text-on-surface hover:border-primary hover:text-primary'
        }`}
      >
        {buttonLabel}
      </Link>
    </article>
  );
}
