import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, ArrowRight, AlertTriangle } from 'lucide-react';
import { getDemoPaymentStatusRequest } from '../../services/demoService';
import StatusBadge from '../../components/StatusBadge';
import LoadingIndicator from '../../components/LoadingIndicator';
import { formatDate, formatINR } from '../../utils/formatters';

export default function PaymentSuccessPage() {
  const [searchParams] = useSearchParams();
  const demoOrderId = searchParams.get('demoOrderId');

  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(Boolean(demoOrderId));
  const [error, setError] = useState('');

  useEffect(() => {
    if (!demoOrderId) return;
    let active = true;

    getDemoPaymentStatusRequest(demoOrderId)
      .then((data) => {
        if (active) setPayment(data);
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
  }, [demoOrderId]);

  const isVerified = payment?.paymentStatus === 'CAPTURED';
  const membershipRef = payment?.demoMembershipId;
  const txId = payment?.demoTransactionId || payment?.demoOrderId;

  return (
    <main className="min-h-screen flex items-center justify-center p-4 md:p-8 bg-surface text-on-surface selection:bg-primary selection:text-on-primary">
      <div className="w-full max-w-lg bg-surface-container border border-outline-variant rounded-2xl p-6 md:p-12 flex flex-col items-center text-center gap-6">
        {loading ? (
          <LoadingIndicator label="Loading demo payment status..." />
        ) : error || !demoOrderId || !isVerified ? (
          <>
            <div className="w-16 h-16 rounded-full bg-warning-container border border-warning/40 flex items-center justify-center text-warning">
              <AlertTriangle className="w-8 h-8" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs uppercase tracking-widest text-warning">
                VERIFICATION REQUIRED
              </span>
              <h1 className="font-display text-2xl md:text-3xl font-bold uppercase text-on-surface">
                DEMO PAYMENT NOT FOUND
              </h1>
              <p className="font-body text-sm text-on-surface-variant">
                {error || 'No simulated demo payment record was found for this order.'}
              </p>
            </div>
            <Link
              to="/dashboard/payments"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[10px] bg-primary text-on-primary font-display text-sm font-bold uppercase tracking-wider hover:bg-primary-hover transition-colors"
            >
              <span>Check Payment History</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </>
        ) : (
          <>
            <div className="w-16 h-16 rounded-full bg-success-container border border-success/40 flex items-center justify-center text-success">
              <CheckCircle2 className="w-9 h-9" aria-hidden="true" />
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs uppercase tracking-widest text-success">
                DEMO PAYMENT SIMULATED
              </span>
              <h1 className="font-display text-2xl md:text-4xl font-bold uppercase text-on-surface">
                DEMO PASS ACTIVATED.
              </h1>
              <p className="font-body text-sm text-on-surface-variant">
                DEMO PAYMENT — No real money was transferred. This is a simulated demo membership.
              </p>
            </div>

            <div className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-6 flex flex-col gap-4 text-left">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-on-surface-variant">Demo Membership</span>
                <span className="font-title text-sm font-semibold text-on-surface">
                  {payment.planId?.name} ({payment.planId?.durationMonths} Months)
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-on-surface-variant">Simulated Amount</span>
                <span className="font-mono text-sm text-on-surface tabular-nums">
                  {formatINR(payment.amount)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-on-surface-variant">Transaction ID</span>
                <span className="font-mono text-sm text-on-surface tabular-nums">
                  {txId}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-on-surface-variant">Validity Window</span>
                <span className="font-mono text-sm text-on-surface tabular-nums">
                  {formatDate(membershipRef?.startDate)} —{' '}
                  {formatDate(membershipRef?.expiryDate)}
                </span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-outline-variant">
                <span className="text-xs text-on-surface-variant">Status</span>
                <div className="flex items-center gap-2">
                  <StatusBadge status="PENDING" label="DEMO" />
                  <StatusBadge status={membershipRef?.status || 'ACTIVE'} />
                </div>
              </div>
            </div>

            <div className="w-full flex flex-col sm:flex-row gap-4">
              <Link
                to="/dashboard"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[10px] bg-primary text-on-primary font-display text-sm font-bold uppercase tracking-wider hover:bg-primary-hover transition-colors"
              >
                <span>Go to Dashboard</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
