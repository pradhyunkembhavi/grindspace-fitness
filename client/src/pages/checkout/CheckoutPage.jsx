import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Lock, Info, ShieldCheck, XCircle } from 'lucide-react';
import { getPlansRequest } from '../../services/planService';
import {
  createOrderRequest,
  verifyPaymentRequest,
} from '../../services/paymentService';
import { loadRazorpayScript } from '../../utils/loadRazorpay';
import useAuth from '../../hooks/useAuth';
import StatusBadge from '../../components/StatusBadge';
import LoadingIndicator from '../../components/LoadingIndicator';

export default function CheckoutPage() {
  const [searchParams] = useSearchParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [checkoutState, setCheckoutState] = useState('ready'); // ready | processing | cancelled
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [paymentError, setPaymentError] = useState('');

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

  const requestedPlanId =
    searchParams.get('plan') || state?.selectedPlanId || 'half-yearly';
  const matchedPlan = plans.find((p) => p.id === requestedPlanId);
  const selectedPlan =
    matchedPlan || plans.find((p) => p.id === 'half-yearly') || plans[0];
  const isInvalidPlanParam =
    !loading && plans.length > 0 && Boolean(searchParams.get('plan')) && !matchedPlan;

  const handlePayNow = async () => {
    if (!selectedPlan) return;
    setPaymentError('');
    setCheckoutState('processing');

    try {
      const sdkLoaded = await loadRazorpayScript();
      if (!sdkLoaded) {
        setCheckoutState('ready');
        setPaymentError('Unable to load Razorpay Checkout SDK. Check your connection.');
        return;
      }

      const orderData = await createOrderRequest(selectedPlan.slug);

      const options = {
        key: orderData.keyId,
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: 'GRINDSPACE FITNESS',
        description: `${selectedPlan.name} Membership (${selectedPlan.durationLabel})`,
        order_id: orderData.order.id,
        prefill: {
          name: user?.fullName || '',
          email: user?.email || '',
          contact: user?.phone || '',
        },
        theme: {
          color: '#C6FF00',
        },
        handler: async (response) => {
          setCheckoutState('processing');
          try {
            await verifyPaymentRequest(response);
            navigate(`/payment/success?orderId=${orderData.order.id}`, {
              replace: true,
            });
          } catch (verifyErr) {
            navigate(
              `/payment/failed?orderId=${orderData.order.id}&plan=${selectedPlan.id}`,
              {
                replace: true,
                state: { reason: verifyErr.message },
              }
            );
          }
        },
        modal: {
          ondismiss: () => {
            setCheckoutState('cancelled');
          },
        },
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.on('payment.failed', (failureResp) => {
        navigate(
          `/payment/failed?orderId=${orderData.order.id}&plan=${selectedPlan.id}`,
          {
            replace: true,
            state: {
              reason:
                failureResp?.error?.description || 'Payment failed at Razorpay gateway.',
            },
          }
        );
      });
      razorpayInstance.open();
    } catch (err) {
      setCheckoutState('ready');
      setPaymentError(err.message || 'Unable to initiate Razorpay payment.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface selection:bg-primary selection:text-on-primary">
      <header className="bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-[1040px] mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          <Link
            to="/memberships"
            className="inline-flex items-center gap-1.5 font-display text-sm font-bold uppercase tracking-wider text-on-surface-variant hover:text-on-surface transition-colors"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            <span>Back to Plans</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-[10px] bg-primary text-on-primary flex items-center justify-center font-display font-bold text-base">
              G
            </span>
            <span className="font-display text-base font-bold uppercase tracking-wider text-on-surface hidden sm:inline">
              Grindspace <span className="text-primary">Checkout</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-success font-mono text-xs uppercase">
            <Lock className="w-4 h-4" aria-hidden="true" />
            <span>Secure</span>
          </div>
        </div>
      </header>

      <main className="flex-1 py-8 lg:py-12">
        <div className="max-w-[1040px] mx-auto px-4 md:px-8 flex flex-col gap-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-primary">
              ORDER CONFIRMATION
            </span>
            <h1 className="font-display text-2xl md:text-4xl font-bold uppercase text-on-surface mt-1">
              COMPLETE MEMBERSHIP
            </h1>
          </div>

          {loading ? (
            <div className="py-12 flex justify-center">
              <LoadingIndicator label="Loading authoritative plan pricing..." />
            </div>
          ) : error || !selectedPlan ? (
            <div
              role="alert"
              className="rounded-xl border border-error/40 bg-error-container/40 p-6 text-sm text-on-error-container"
            >
              {error || 'Unable to load membership plan details.'}
            </div>
          ) : (
            <>
              {isInvalidPlanParam && (
                <div
                  role="alert"
                  className="rounded-xl border border-warning/40 bg-warning-container/40 px-4 py-3 text-xs text-on-warning-container flex items-center justify-between gap-4"
                >
                  <span>
                    The requested plan identifier was not recognized. Showing the default{' '}
                    {selectedPlan.name} plan.
                  </span>
                  <Link to="/memberships" className="underline font-semibold shrink-0">
                    Choose Plan
                  </Link>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <section className="lg:col-span-7 bg-surface-container border border-outline-variant rounded-2xl p-6 md:p-8 flex flex-col gap-6">
                  <div className="flex items-center justify-between border-b border-outline-variant pb-4">
                    <h2 className="font-display text-xl font-semibold uppercase text-on-surface">
                      Order Summary
                    </h2>
                    <StatusBadge status="FEATURED" label="Selected Plan" />
                  </div>

                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between py-1">
                      <span className="text-sm text-on-surface-variant">Selected Plan</span>
                      <span className="font-title text-base font-semibold text-on-surface">
                        {selectedPlan.name} Membership
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-sm text-on-surface-variant">
                        Membership Duration
                      </span>
                      <span className="font-mono text-sm text-on-surface tabular-nums">
                        {selectedPlan.durationLabel}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-sm text-on-surface-variant">
                        Membership Amount
                      </span>
                      <span className="font-mono text-sm text-on-surface tabular-nums">
                        {selectedPlan.formattedPrice}
                      </span>
                    </div>
                    <div className="pt-4 border-t border-outline-variant flex items-center justify-between">
                      <span className="font-display text-lg font-bold uppercase text-on-surface">
                        Total Amount
                      </span>
                      <span className="font-display text-3xl md:text-4xl font-bold text-primary tabular-nums">
                        {selectedPlan.formattedPrice}
                      </span>
                    </div>
                  </div>

                  <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4 flex items-start gap-3">
                    <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Plan pricing is retrieved from MongoDB on the server. Memberships activate only after server-side Razorpay signature verification.
                    </p>
                  </div>
                </section>

                <section className="lg:col-span-5 bg-surface-container border border-outline-variant rounded-2xl p-6 md:p-8 flex flex-col gap-6">
                  <div className="flex items-center justify-between border-b border-outline-variant pb-4">
                    <div>
                      <span className="font-mono text-xs uppercase text-on-surface-variant">
                        PAYMENT GATEWAY
                      </span>
                      <h2 className="font-display text-xl font-semibold uppercase text-on-surface">
                        Razorpay Secure
                      </h2>
                    </div>
                    <span className="px-3 py-1 rounded-[8px] bg-surface-container-high border border-outline text-on-surface font-mono text-xs uppercase tracking-wider">
                      Test Mode
                    </span>
                  </div>

                  {paymentError && (
                    <div
                      role="alert"
                      className="rounded-[10px] border border-error/40 bg-error-container/40 px-4 py-3 text-xs text-on-error-container"
                    >
                      {paymentError}
                    </div>
                  )}

                  {checkoutState === 'ready' && (
                    <div className="flex flex-col gap-6">
                      <div className="flex flex-col gap-2 text-xs text-on-surface-variant leading-relaxed">
                        <div className="flex items-center gap-2 text-on-surface font-medium">
                          <ShieldCheck
                            className="w-4 h-4 text-success shrink-0"
                            aria-hidden="true"
                          />
                          <span>256-bit SSL Encrypted Razorpay Checkout</span>
                        </div>
                        <p>
                          Supports UPI, Debit &amp; Credit Cards, NetBanking, and Wallets inside Razorpay&apos;s hosted modal.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handlePayNow}
                        className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-[10px] bg-primary text-on-primary font-display text-sm font-bold uppercase tracking-wider hover:bg-primary-hover transition-colors duration-150"
                      >
                        <Lock className="w-4 h-4" aria-hidden="true" />
                        <span>Pay Now — {selectedPlan.formattedPrice}</span>
                      </button>
                    </div>
                  )}

                  {checkoutState === 'processing' && (
                    <div className="flex flex-col items-center text-center gap-4 py-6">
                      <LoadingIndicator label="Communicating with Razorpay..." />
                      <p className="text-xs text-on-surface-variant">
                        Do not refresh or close this window while your payment is being verified.
                      </p>
                    </div>
                  )}

                  {checkoutState === 'cancelled' && (
                    <div className="flex flex-col gap-4 py-2">
                      <div className="p-4 rounded-xl bg-warning-container border border-warning/30 flex items-start gap-3">
                        <XCircle
                          className="w-5 h-5 text-warning shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <h3 className="font-title text-sm font-semibold text-on-warning-container">
                            Payment Cancelled
                          </h3>
                          <p className="text-xs text-on-surface-variant mt-1">
                            You closed the Razorpay window before completing the transaction. No amount was deducted.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCheckoutState('ready')}
                        className="w-full py-3 rounded-[10px] bg-primary text-on-primary font-display text-sm font-bold uppercase tracking-wider hover:bg-primary-hover transition-colors"
                      >
                        Try Payment Again
                      </button>
                    </div>
                  )}
                </section>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
