import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AdminDashboardLayout from '../../layouts/AdminDashboardLayout';
import StatusBadge from '../../components/StatusBadge';
import LoadingIndicator from '../../components/LoadingIndicator';
import { getAdminDashboardRequest } from '../../services/adminService';
import { formatINR } from '../../utils/formatters';

export default function AdminOverviewPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getAdminDashboardRequest()
      .then((res) => {
        if (active) setData(res);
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

  const stats = data?.stats || {};
  const planDistribution = data?.planDistribution || [];
  const recentTransactions = data?.recentTransactions || [];

  const kpiCards = [
    {
      label: 'Total Registered Users',
      value: stats.totalUsers ?? 0,
      subtext: 'Regular member accounts',
      valueClass: 'text-on-surface',
      highlight: false,
    },
    {
      label: 'Active Memberships',
      value: stats.activeMemberships ?? 0,
      subtext: 'Currently valid',
      valueClass: 'text-success',
      highlight: false,
    },
    {
      label: 'Scheduled Memberships',
      value: stats.scheduledMemberships ?? 0,
      subtext: 'Queued renewals',
      valueClass: 'text-warning',
      highlight: false,
    },
    {
      label: 'Expired Memberships',
      value: stats.expiredMemberships ?? 0,
      subtext: 'Ended validity',
      valueClass: 'text-on-error-container',
      highlight: false,
    },
    {
      label: 'Successful Payments',
      value: stats.totalSuccessfulPayments ?? 0,
      subtext: `Verified: ${formatINR(stats.totalVerifiedRevenue || 0)}`,
      valueClass: 'text-on-surface',
      highlight: true,
    },
  ];

  return (
    <AdminDashboardLayout pageTitle="Admin Overview">
      {loading ? (
        <div className="py-12">
          <LoadingIndicator label="Loading administrator metrics..." />
        </div>
      ) : error ? (
        <div role="alert" className="rounded-xl border border-error/40 bg-error-container/40 p-6 text-sm text-on-error-container">
          {error}
        </div>
      ) : (
        <>
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
            {kpiCards.map((kpi) => (
              <article
                key={kpi.label}
                className={`bg-surface-container border rounded-2xl p-6 flex flex-col justify-between gap-2 ${
                  kpi.highlight
                    ? 'border-primary/50 sm:col-span-2 lg:col-span-1'
                    : 'border-outline-variant'
                }`}
              >
                <span className="font-mono text-xs uppercase text-on-surface-variant">
                  {kpi.label}
                </span>
                <p className={`font-display text-3xl md:text-4xl font-bold tabular-nums ${kpi.valueClass}`}>
                  {kpi.value}
                </p>
                <span className="font-mono text-xs text-on-surface-variant">
                  {kpi.subtext}
                </span>
              </article>
            ))}
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <article className="lg:col-span-8 bg-surface-container border border-outline-variant rounded-2xl p-6 md:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-xl font-semibold uppercase text-on-surface">
                    Verified Payment Revenue
                  </h2>
                  <p className="text-xs text-on-surface-variant mt-1">
                    Total verified Razorpay collections in MongoDB (INR)
                  </p>
                </div>
                <span className="font-mono text-lg text-primary tabular-nums">
                  {formatINR(stats.totalVerifiedRevenue || 0)}
                </span>
              </div>

              {stats.totalSuccessfulPayments === 0 ? (
                <div className="py-10 text-center border border-dashed border-outline-variant rounded-xl text-sm text-on-surface-variant">
                  No verified payments recorded yet. Revenue chart data will populate after Razorpay integration (Phase 6).
                </div>
              ) : (
                <div className="py-6 text-sm text-on-surface-variant">
                  {stats.totalSuccessfulPayments} verified payment(s) totaling{' '}
                  <span className="text-primary font-mono font-semibold">
                    {formatINR(stats.totalVerifiedRevenue)}
                  </span>
                  .
                </div>
              )}
            </article>

            <article className="lg:col-span-4 bg-surface-container border border-outline-variant rounded-2xl p-6 md:p-8 flex flex-col justify-between gap-6">
              <div>
                <h2 className="font-display text-xl font-semibold uppercase text-on-surface">
                  Plan Distribution
                </h2>
                <p className="text-xs text-on-surface-variant mt-1">
                  Active memberships by tier
                </p>
              </div>

              <div className="flex flex-col gap-4">
                {planDistribution.map((tier) => (
                  <div key={tier.planId}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span>
                        {tier.name} ({formatINR(tier.price)})
                      </span>
                      <span className="font-mono tabular-nums text-primary">
                        {tier.percent}% ({tier.count})
                      </span>
                    </div>
                    <div className="h-2 bg-surface-container-high rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${tier.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <section className="bg-surface-container border border-outline-variant rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-outline-variant flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-semibold uppercase text-on-surface">
                  Recent Transactions
                </h2>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Latest payment records from MongoDB
                </p>
              </div>
              <Link
                to="/admin/payments"
                className="font-display text-sm font-bold uppercase tracking-wider text-primary hover:underline"
              >
                View All
              </Link>
            </div>

            {recentTransactions.length === 0 ? (
              <div className="p-8 text-center text-sm text-on-surface-variant">
                No payment transactions recorded yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="border-b border-outline-variant bg-surface-container-low">
                      <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                        Transaction ID
                      </th>
                      <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                        Customer
                      </th>
                      <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                        Plan
                      </th>
                      <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                        Amount
                      </th>
                      <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant text-sm">
                    {recentTransactions.map((tx) => (
                      <tr key={tx._id} className="hover:bg-surface-container-high transition-colors">
                        <td className="px-6 py-4 font-mono tabular-nums">
                          {tx.razorpayPaymentId || tx.razorpayOrderId}
                        </td>
                        <td className="px-6 py-4 font-semibold">
                          {tx.userId?.fullName || 'Unknown'}
                        </td>
                        <td className="px-6 py-4 text-on-surface-variant">
                          {tx.membershipId?.planId?.name || 'Membership'}
                        </td>
                        <td className="px-6 py-4 font-mono tabular-nums">
                          {formatINR(tx.amount)}
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge
                            status={
                              tx.paymentStatus === 'CAPTURED'
                                ? 'ACTIVE'
                                : tx.paymentStatus === 'FAILED'
                                ? 'EXPIRED'
                                : 'PENDING'
                            }
                            label={tx.paymentStatus}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </AdminDashboardLayout>
  );
}
