import { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import PublicLayout from '../../layouts/PublicLayout';
import SectionHeading from '../../components/SectionHeading';
import MembershipCard from '../../components/MembershipCard';
import LoadingIndicator from '../../components/LoadingIndicator';
import { getPlansRequest } from '../../services/planService';

export default function MembershipPlansPage() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getPlansRequest()
      .then((data) => {
        if (active) setPlans(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <PublicLayout>
      {/* Header */}
      <section className="py-12 lg:py-16 border-b border-outline-variant bg-surface-container-low">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <SectionHeading
            eyebrow="TRANSPARENT PRICING"
            title="INVEST IN YOUR DISCIPLINE."
            description="Four straightforward membership commitments. No hidden initiation fees, no surprise charges—just full access to Grindspace Fitness."
            align="center"
          />
        </div>
      </section>

      {/* 4 Membership Cards */}
      <section className="py-12 lg:py-20 border-b border-outline-variant bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          {loading ? (
            <div className="py-12 flex justify-center">
              <LoadingIndicator label="Loading membership plans..." />
            </div>
          ) : error ? (
            <div role="alert" className="rounded-xl border border-error/40 bg-error-container/40 p-6 text-sm text-on-error-container">
              {error}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {plans.map((plan) => (
                <MembershipCard key={plan.id} plan={plan} variant="full" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Plan Comparison Table */}
      {!loading && !error && plans.length > 0 && (
        <section className="py-12 bg-surface-container-low">
          <div className="max-w-[1280px] mx-auto px-4 md:px-8">
            <h2 className="font-display text-2xl font-bold uppercase text-on-surface mb-6">
              Plan Comparison
            </h2>

            <div className="w-full overflow-x-auto bg-surface-container border border-outline-variant rounded-2xl">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-outline-variant bg-surface">
                    <th className="px-6 py-4 font-mono text-xs uppercase text-on-surface-variant">
                      Feature
                    </th>
                    {plans.map((plan) => (
                      <th
                        key={plan.id}
                        className={`px-6 py-4 font-mono text-xs uppercase ${
                          plan.featured ? 'text-primary' : 'text-on-surface'
                        }`}
                      >
                        {plan.name} ({plan.formattedPrice})
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant text-sm">
                  <tr>
                    <td className="px-6 py-4 text-on-surface-variant">Duration</td>
                    {plans.map((plan) => (
                      <td
                        key={plan.id}
                        className={`px-6 py-4 tabular-nums ${
                          plan.featured ? 'text-primary font-semibold' : ''
                        }`}
                      >
                        {plan.durationLabel}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-on-surface-variant">
                      Strength, Cardio &amp; Turf Zones
                    </td>
                    {plans.map((plan) => (
                      <td key={plan.id} className="px-6 py-4">
                        <Check className="w-4 h-4 text-primary" aria-hidden="true" />
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-on-surface-variant">
                      Coach Assessments
                    </td>
                    {plans.map((plan) => (
                      <td
                        key={plan.id}
                        className={`px-6 py-4 ${
                          plan.assessments === '—' ? 'text-on-surface-variant' : ''
                        }`}
                      >
                        {plan.assessments || '—'}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-on-surface-variant">
                      Guest Passes
                    </td>
                    {plans.map((plan) => (
                      <td
                        key={plan.id}
                        className={`px-6 py-4 ${
                          plan.guestPasses === '—' ? 'text-on-surface-variant' : ''
                        }`}
                      >
                        {plan.guestPasses || '—'}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </PublicLayout>
  );
}
