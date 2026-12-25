import PublicLayout from '../../layouts/PublicLayout';
import usePageMeta from '../../hooks/usePageMeta';

export default function TermsPage() {
  usePageMeta(
    'Terms & Conditions (Draft)',
    'Draft Terms and Conditions for Grindspace Fitness memberships, account usage, and demo mode.'
  );

  return (
    <PublicLayout>
      <section className="py-12 lg:py-20 bg-surface">
        <div className="max-w-[900px] mx-auto px-4 md:px-8 flex flex-col gap-8">
          <div className="border-b border-outline-variant pb-6 flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-primary">
              LEGAL DRAFT — PLACEHOLDER BUSINESS DETAILS
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-bold uppercase text-on-surface">
              Terms &amp; Conditions
            </h1>
            <p className="font-body text-sm text-on-surface-variant">
              Draft terms governing access to the Grindspace Fitness platform and membership plans. Replace placeholder business details prior to commercial launch.
            </p>
          </div>

          <div className="flex flex-col gap-6 font-body text-sm text-on-surface-variant leading-relaxed">
            <section className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col gap-2">
              <h2 className="font-display text-lg font-bold uppercase text-on-surface">
                1. Account Eligibility &amp; Conduct
              </h2>
              <p>
                You are responsible for maintaining accurate account details and safeguarding your login credentials. Grindspace Fitness reserves the right to suspend accounts that violate club rules or platform security policies.
              </p>
            </section>

            <section className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col gap-2">
              <h2 className="font-display text-lg font-bold uppercase text-on-surface">
                2. Membership Plans &amp; Validity
              </h2>
              <p>
                Membership plans are offered in calendar-month durations (Monthly: ₹2,000, Quarterly: ₹5,000, Half Yearly: ₹9,000, Yearly: ₹12,000) unless updated by an administrator.
              </p>
            </section>

            <section className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col gap-2">
              <h2 className="font-display text-lg font-bold uppercase text-on-surface">
                3. Demo Checkout Mode
              </h2>
              <p>
                The online checkout currently runs in Demo UPI QR Simulation mode for testing purposes only. Simulated transactions do not transfer real funds and do not activate real paid gym memberships.
              </p>
            </section>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
