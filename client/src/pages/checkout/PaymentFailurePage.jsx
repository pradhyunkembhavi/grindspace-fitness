import { useState, useEffect } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { getPaymentStatusRequest } from '../../services/paymentService';
import { getDemoPaymentStatusRequest } from '../../services/demoService';
import LoadingIndicator from '../../components/LoadingIndicator';
import { formatINR } from '../../utils/formatters';

export default function PaymentFailurePage() {
  const [searchParams] = useSearchParams();
  const { state } = useLocation();
  const orderId = searchParams.get('orderId');
  const demoOrderId = searchParams.get('demoOrderId');
  const isDemo = Boolean(demoOrderId);
  const planSlugParam = searchParams.get('plan') || 'half-yearly';

  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(Boolean(orderId || demoOrderId));

  useEffect(() => {
    if (!orderId && !demoOrderId) return;
    let active = true;
    const fetcher = demoOrderId
      ? getDemoPaymentStatusRequest(demoOrderId)
      : getPaymentStatusRequest(orderId);

    fetcher
      .then((data) => {
        if (active) setPayment(data);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [orderId, demoOrderId]);

  const retryPlanId =
    payment?.planId?.slug?.toLowerCase().replace('_', '-') || planSlugParam;

  return (
    <main className="min-h-screen flex items-center justify-center p-4 md:p-8 bg-surface text-on-surface selection:bg-primary selection:text-on-primary">
      <div className="w-full max-w-lg bg-surface-container border border-outline-variant rounded-2xl p-6 md:p-12 flex flex-col items-center text-center gap-6">
        <div className="w-16 h-16 rounded-full bg-error-container border border-error/40 flex items-center justify-center text-on-error-container">
          <AlertCircle className="w-9 h-9" aria-hidden="true" />
        </div>

        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs uppercase tracking-widest text-on-error-container">
            {isDemo ? 'DEMO PAYMENT FAILED' : 'PAYMENT FAILED'}
          </span>
          <h1 className="font-display text-2xl md:text-4xl font-bold uppercase text-on-surface">
            TRANSACTION UNSUCCESSFUL.
          </h1>
          <p className="font-body text-sm text-on-surface-variant">
            {state?.reason ||
              'The payment could not be completed. No membership was activated.'}
          </p>
        </div>

        {loading ? (
          <LoadingIndicator label="Checking order status..." />
        ) : (
          <div className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-6 flex flex-col gap-4 text-left">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-on-surface-variant">Selected Plan</span>
              <span className="font-title text-sm font-semibold text-on-surface">
                {payment?.planId
                  ? `${payment.planId.name} (${payment.planId.durationMonths} Months)`
                  : 'Membership Plan'}
              </span>
            </div>
            {payment?.amount && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-on-surface-variant">Attempted Amount</span>
                <span className="font-mono text-sm text-on-surface tabular-nums">
                  {formatINR(payment.amount)}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-on-surface-variant">Reference ID</span>
              <span className="font-mono text-sm text-on-surface tabular-nums">
                {demoOrderId || orderId || 'Unavailable'}
              </span>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-outline-variant">
              <span className="text-xs text-on-surface-variant">Status</span>
              <span className="font-mono text-xs uppercase text-on-error-container">
                {payment?.paymentStatus || 'FAILED'} — Not Activated
              </span>
            </div>
          </div>
        )}

        <div className="w-full flex flex-col sm:flex-row gap-4">
          <Link
            to={`/checkout?plan=${retryPlanId}`}
            state={{ selectedPlanId: retryPlanId }}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[10px] bg-primary text-on-primary font-display text-sm font-bold uppercase tracking-wider hover:bg-primary-hover transition-colors"
          >
            <span>Retry Payment</span>
          </Link>
          <Link
            to="/memberships"
            className="flex-1 inline-flex items-center justify-center px-6 py-3.5 rounded-[10px] bg-surface-container-high border border-outline text-on-surface font-display text-sm font-bold uppercase tracking-wider hover:border-primary transition-colors"
          >
            <span>Return to Memberships</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
