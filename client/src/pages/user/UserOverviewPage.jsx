import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';
import UserDashboardLayout from '../../layouts/UserDashboardLayout';
import StatusBadge from '../../components/StatusBadge';
import LoadingIndicator from '../../components/LoadingIndicator';
import useAuth from '../../hooks/useAuth';
import { getMyMembershipsRequest, getMyPaymentsRequest } from '../../services/userService';
import {
  getMyDemoMembershipsRequest,
  getMyDemoPaymentsRequest,
} from '../../services/demoService';
import { formatDate, formatINR, getDaysRemaining } from '../../utils/formatters';

export default function UserOverviewPage() {
  const { user } = useAuth();
  const [memberships, setMemberships] = useState([]);
  const [payments, setPayments] = useState([]);
  const [demoMemberships, setDemoMemberships] = useState([]);
  const [demoPayments, setDemoPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([
      getMyMembershipsRequest(),
      getMyPaymentsRequest(),
      getMyDemoMembershipsRequest(),
      getMyDemoPaymentsRequest(),
    ])
      .then(([mData, pData, dmData, dpData]) => {
        if (!active) return;
        setMemberships(mData);
        setPayments(pData);
        setDemoMemberships(dmData);
        setDemoPayments(dpData);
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

  const currentMembership =
    memberships.find((m) => m.status === 'ACTIVE') ||
    memberships.find((m) => m.status === 'SCHEDULED') ||
    memberships[0] ||
    null;

  const currentDemoMembership =
    demoMemberships.find((m) => m.status === 'ACTIVE') ||
    demoMemberships.find((m) => m.status === 'SCHEDULED') ||
    demoMemberships[0] ||
    null;

  const recentPayment = payments[0] || null;
  const recentDemoPayment = demoPayments[0] || null;

  return (
    <UserDashboardLayout pageTitle="Member Overview">
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            WELCOME BACK
          </span>
          <h2 className="font-display text-2xl md:text-4xl font-bold uppercase text-on-surface mt-1">
            {user?.fullName || 'Member'}
          </h2>
        </div>
        <Link
          to="/memberships"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[10px] bg-primary text-on-primary font-display text-sm font-bold uppercase tracking-wider hover:bg-primary-hover transition-colors self-start sm:self-auto"
        >
          <Zap className="w-4 h-4" aria-hidden="true" />
          <span>{currentMembership ? 'Renew Membership' : 'Explore Memberships'}</span>
        </Link>
      </section>

      {loading ? (
        <div className="py-12">
          <LoadingIndicator label="Loading your membership overview..." />
        </div>
      ) : error ? (
        <div role="alert" className="rounded-xl border border-error/40 bg-error-container/40 p-6 text-sm text-on-error-container">
          {error}
        </div>
      ) : (
        <>
          {currentMembership ? (
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              <article className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col justify-between gap-3 h-full">
                <span className="font-mono text-xs uppercase text-on-surface-variant">
                  Membership Status
                </span>
                <div>
                  <StatusBadge status={currentMembership.status} />
                </div>
              </article>

              <article className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col justify-between gap-3 h-full">
                <span className="font-mono text-xs uppercase text-on-surface-variant">
                  Selected Plan
                </span>
                <p className="font-display text-xl font-semibold uppercase text-on-surface">
                  {currentMembership.planId?.name || 'Plan'}
                  <span className="text-xs font-body font-normal text-on-surface-variant block mt-0.5">
                    {currentMembership.planId?.durationMonths || 0} Months Access
                  </span>
                </p>
              </article>

              <article className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col justify-between gap-3 h-full">
                <span className="font-mono text-xs uppercase text-on-surface-variant">
                  Validity Window
                </span>
                <div>
                  <p className="font-mono text-sm text-on-surface tabular-nums">
                    {formatDate(currentMembership.startDate)} — {formatDate(currentMembership.expiryDate)}
                  </p>
                  <p className="text-xs text-on-surface-variant mt-1">
                    Start to Expiry Date
                  </p>
                </div>
              </article>

              <article className="bg-surface-container border border-primary/50 rounded-2xl p-6 flex flex-col justify-between gap-3 h-full">
                <span className="font-mono text-xs uppercase text-primary">
                  Remaining Validity
                </span>
                <p className="font-display text-2xl font-bold text-on-surface tabular-nums">
                  {getDaysRemaining(currentMembership.expiryDate)} Days
                </p>
              </article>
            </section>
          ) : (
            <section className="bg-surface-container border border-outline-variant rounded-2xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h3 className="font-display text-xl font-bold uppercase text-on-surface">
                  No Active Membership
                </h3>
                <p className="text-sm text-on-surface-variant mt-1">
                  You do not have an active or scheduled real paid membership yet.
                </p>
              </div>
              <Link
                to="/memberships"
                className="px-6 py-3 rounded-[10px] bg-primary text-on-primary font-display text-sm font-bold uppercase tracking-wider hover:bg-primary-hover transition-colors shrink-0"
              >
                Choose a Plan
              </Link>
            </section>
          )}

          {/* Demo Membership Status (kept separate from real memberships) */}
          {currentDemoMembership && (
            <section className="bg-surface-container border border-warning/40 rounded-2xl p-6 md:p-8 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2 border-b border-outline-variant pb-4">
                <div>
                  <span className="font-mono text-xs uppercase text-warning">
                    SIMULATED TEST RECORD
                  </span>
                  <h3 className="font-display text-xl font-semibold uppercase text-on-surface">
                    Demo Membership Status
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <StatusBadge status="PENDING" label="DEMO" />
                  <StatusBadge status={currentDemoMembership.status} />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <span className="block font-mono text-xs uppercase text-on-surface-variant">
                    Demo Plan
                  </span>
                  <span className="text-sm font-semibold text-on-surface">
                    {currentDemoMembership.planId?.name} ({currentDemoMembership.planId?.durationMonths} Months)
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-xs uppercase text-on-surface-variant">
                    Demo Validity
                  </span>
                  <span className="font-mono text-sm text-on-surface tabular-nums">
                    {formatDate(currentDemoMembership.startDate)} — {formatDate(currentDemoMembership.expiryDate)}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-xs uppercase text-on-surface-variant">
                    Simulated Fee
                  </span>
                  <span className="font-mono text-sm text-primary tabular-nums">
                    {formatINR(currentDemoMembership.planId?.price)}
                  </span>
                </div>
              </div>
            </section>
          )}

          <section className="bg-surface-container border border-outline-variant rounded-2xl p-6 md:p-8 flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-outline-variant pb-4">
              <h3 className="font-display text-xl font-semibold uppercase text-on-surface">
                Recent Payment
              </h3>
              <Link
                to="/dashboard/payments"
                className="font-display text-sm font-bold uppercase tracking-wider text-primary hover:underline"
              >
                View All
              </Link>
            </div>

            {recentPayment ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <span className="block font-mono text-xs uppercase text-on-surface-variant">
                    Transaction ID
                  </span>
                  <span className="font-mono text-sm text-on-surface tabular-nums">
                    {recentPayment.razorpayPaymentId || recentPayment.razorpayOrderId}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-xs uppercase text-on-surface-variant">
                    Plan
                  </span>
                  <span className="text-sm text-on-surface">
                    {recentPayment.membershipId?.planId?.name || 'Membership'}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-xs uppercase text-on-surface-variant">
                    Amount Paid
                  </span>
                  <span className="font-mono text-sm text-on-surface tabular-nums">
                    {formatINR(recentPayment.amount)}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-xs uppercase text-on-surface-variant">
                    Payment Date
                  </span>
                  <span className="font-mono text-sm text-on-surface tabular-nums">
                    {formatDate(recentPayment.createdAt)}
                  </span>
                </div>
              </div>
            ) : recentDemoPayment ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <span className="block font-mono text-xs uppercase text-warning">
                    Demo Transaction ID
                  </span>
                  <span className="font-mono text-sm text-on-surface tabular-nums">
                    {recentDemoPayment.demoTransactionId || recentDemoPayment.demoOrderId}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-xs uppercase text-on-surface-variant">
                    Demo Plan
                  </span>
                  <span className="text-sm text-on-surface">
                    {recentDemoPayment.planId?.name || 'Membership'}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-xs uppercase text-on-surface-variant">
                    Simulated Amount
                  </span>
                  <span className="font-mono text-sm text-on-surface tabular-nums">
                    {formatINR(recentDemoPayment.amount)}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-xs uppercase text-on-surface-variant">
                    Status
                  </span>
                  <StatusBadge status="PENDING" label={`DEMO • ${recentDemoPayment.paymentStatus}`} />
                </div>
              </div>
            ) : (
              <p className="text-sm text-on-surface-variant">
                No payment transactions recorded on your account yet.
              </p>
            )}
          </section>
        </>
      )}
    </UserDashboardLayout>
  );
}
