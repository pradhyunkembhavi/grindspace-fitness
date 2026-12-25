import { Link } from 'react-router-dom';
import { QrCode, ShieldAlert } from 'lucide-react';
import PublicLayout from '../../layouts/PublicLayout';
import usePageMeta from '../../hooks/usePageMeta';

export default function DemoDisclaimerPage() {
  usePageMeta(
    'Demo Payment Disclaimer',
    'Clarification that Grindspace Fitness checkout operates in Demo UPI QR simulation mode with no real money transferred.'
  );

  return (
    <PublicLayout>
      <section className="py-12 lg:py-20 bg-surface">
        <div className="max-w-[900px] mx-auto px-4 md:px-8 flex flex-col gap-8">
          <div className="border-b border-outline-variant pb-6 flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-primary">
              SIMULATION NOTICE
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-bold uppercase text-on-surface">
              Demo Payment Disclaimer
            </h1>
            <p className="font-body text-sm text-on-surface-variant">
              Important notice regarding online checkout and simulated transactions on Grindspace Fitness.
            </p>
          </div>

          <div className="bg-surface-container border border-primary/40 rounded-2xl p-6 flex items-start gap-4">
            <ShieldAlert className="w-6 h-6 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-2">
              <h2 className="font-display text-lg font-bold uppercase text-on-surface">
                DEMO — No Real Money Will Be Transferred
              </h2>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                All QR codes and checkout actions on this website are non-payable simulations. Real payment gateway processing (including Razorpay) has been permanently removed.
              </p>
            </div>
          </div>

          <div className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col gap-3 font-body text-sm text-on-surface-variant leading-relaxed">
            <div className="flex items-center gap-2 text-primary">
              <QrCode className="w-5 h-5" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold uppercase text-on-surface">
                How Demo Simulation Works
              </h2>
            </div>
            <ul className="list-disc pl-5 flex flex-col gap-2">
              <li>Demo simulation is restricted to authorized test accounts configured by the administrator.</li>
              <li>Simulated Success, Failure, and Cancellation records are stored separately from real financial and membership collections.</li>
              <li>Simulated payments never activate real paid gym memberships or contribute to real revenue metrics.</li>
            </ul>
            <div className="pt-3">
              <Link
                to="/memberships"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-[10px] bg-primary text-on-primary font-display text-sm font-bold uppercase tracking-wider hover:bg-primary-hover transition-colors"
              >
                Explore Membership Plans
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
