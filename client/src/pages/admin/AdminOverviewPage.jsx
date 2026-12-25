import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Download } from 'lucide-react';
import AdminDashboardLayout from '../../layouts/AdminDashboardLayout';
import StatusBadge from '../../components/StatusBadge';
import LoadingIndicator from '../../components/LoadingIndicator';
import {
  getAdminDashboardRequest,
  downloadAdminCsvRequest,
} from '../../services/adminService';
import { formatDate, formatINR } from '../../utils/formatters';

export default function AdminOverviewPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [chartTab, setChartTab] = useState('revenue'); // revenue | registrations
  const [exporting, setExporting] = useState('');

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

  const handleExport = async (type) => {
    setExporting(type);
    try {
      await downloadAdminCsvRequest(type);
    } catch (err) {
      setError(err.message);
    } finally {
      setExporting('');
    }
  };

  const stats = data?.stats || {};
  const demoStats = data?.demoStats || {};
  const charts = data?.charts || {};
  const monthlyRevenue = charts.monthlyRevenue || [];
  const monthlyRegistrations = charts.monthlyRegistrations || [];
  const planDistribution = charts.planDistribution || data?.planDistribution || [];
  const paymentStatusBreakdown = charts.paymentStatusBreakdown || [];
  const recentTransactions = data?.recentTransactions || [];
  const upcomingRenewalsList = data?.upcomingRenewalsList || [];

  const maxRevenue = Math.max(1, ...monthlyRevenue.map((m) => m.revenue));
  const maxRegs = Math.max(1, ...monthlyRegistrations.map((m) => m.count));

  const kpiCards = [
    {
      label: 'Total Registered Users',
      value: stats.totalUsers ?? 0,
      subtext: 'Regular member accounts',
      valueClass: 'text-on-surface',
    },
    {
      label: 'Active Memberships',
      value: stats.activeMemberships ?? 0,
      subtext: 'Currently valid',
      valueClass: 'text-success',
    },
    {
      label: 'Expired Memberships',
      value: stats.expiredMemberships ?? 0,
      subtext: 'Ended validity',
      valueClass: 'text-on-error-container',
    },
    {
      label: 'Upcoming Expirations',
      value: stats.upcomingExpirations ?? 0,
      subtext: 'Next 14 days',
      valueClass: 'text-warning',
    },
    {
      label: 'Actual Verified Revenue',
      value: formatINR(stats.totalVerifiedRevenue || 0),
      subtext: `${stats.totalSuccessfulPayments ?? 0} verified payments`,
      valueClass: 'text-primary',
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
          {/* Quick CSV Export Bar */}
          <section className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-xs uppercase tracking-widest text-primary">
              LIVE PRODUCTION TELEMETRY
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {['users', 'memberships', 'payments'].map((type) => (
                <button
                  key={type}
                  type="button"
                  disabled={exporting === type}
                  onClick={() => handleExport(type)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] bg-surface-container border border-outline-variant text-xs font-mono uppercase text-on-surface hover:border-primary hover:text-primary transition-colors disabled:opacity-50"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{exporting === type ? 'Exporting...' : `Export ${type}`}</span>
                </button>
              ))}
            </div>
          </section>

          {/* 5 KPI Cards */}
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
                <p className={`font-display text-2xl md:text-3xl font-bold tabular-nums ${kpi.valueClass}`}>
                  {kpi.value}
                </p>
                <span className="font-mono text-xs text-on-surface-variant">
                  {kpi.subtext}
                </span>
              </article>
            ))}
          </section>

          {/* Interactive Analytics Charts */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <article className="lg:col-span-8 bg-surface-container border border-outline-variant rounded-2xl p-6 md:p-8 flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl font-semibold uppercase text-on-surface">
                    {chartTab === 'revenue'
                      ? 'Monthly Verified Revenue (INR)'
                      : 'Monthly User Registrations'}
                  </h2>
                  <p className="text-xs text-on-surface-variant mt-1">
                    Last 6 months — excludes simulated demo transactions
                  </p>
                </div>

                <div className="flex items-center gap-1 bg-surface-container-low border border-outline-variant rounded-xl p-1 self-start">
                  <button
                    type="button"
                    onClick={() => setChartTab('revenue')}
                    className={`px-3 py-1.5 rounded-[8px] font-mono text-xs uppercase transition-colors ${
                      chartTab === 'revenue'
                        ? 'bg-primary text-on-primary font-semibold'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    Revenue
                  </button>
                  <button
                    type="button"
                    onClick={() => setChartTab('registrations')}
                    className={`px-3 py-1.5 rounded-[8px] font-mono text-xs uppercase transition-colors ${
                      chartTab === 'registrations'
                        ? 'bg-primary text-on-primary font-semibold'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    Registrations
                  </button>
                </div>
              </div>

              <div className="w-full overflow-x-auto">
                <svg
                  viewBox="0 0 600 210"
                  className="w-full min-w-[440px] h-52"
                  role="img"
                  aria-label="Analytics bar chart"
                >
                  <line x1="0" y1="170" x2="600" y2="170" stroke="#292929" strokeWidth="1" />
                  <line x1="0" y1="110" x2="600" y2="110" stroke="#292929" strokeDasharray="4 4" strokeWidth="1" />
                  <line x1="0" y1="50" x2="600" y2="50" stroke="#292929" strokeDasharray="4 4" strokeWidth="1" />
                  {(chartTab === 'revenue' ? monthlyRevenue : monthlyRegistrations).map(
                    (item, idx) => {
                      const val = chartTab === 'revenue' ? item.revenue : item.count;
                      const max = chartTab === 'revenue' ? maxRevenue : maxRegs;
                      const barHeight = val > 0 ? Math.max(12, Math.round((val / max) * 140)) : 4;
                      const y = 170 - barHeight;
                      const x = 35 + idx * 92;
                      const isLast = idx === 5;

                      return (
                        <g key={item.month}>
                          <rect
                            x={x}
                            y={y}
                            width="44"
                            height={barHeight}
                            rx="6"
                            fill={val === 0 ? '#292929' : isLast ? '#C6FF00' : '#404040'}
                          />
                          <text
                            x={x + 22}
                            y={Math.max(16, y - 6)}
                            fill="#A3A3A3"
                            fontSize="10"
                            fontFamily="Space Mono, monospace"
                            textAnchor="middle"
                          >
                            {chartTab === 'revenue' ? formatINR(val) : val}
                          </text>
                          <text
                            x={x + 22}
                            y="192"
                            fill={isLast ? '#C6FF00' : '#A3A3A3'}
                            fontSize="11"
                            fontFamily="Space Mono, monospace"
                            textAnchor="middle"
                          >
                            {item.month}
                          </text>
                        </g>
                      );
                    }
                  )}
                </svg>
              </div>
            </article>

            {/* Distribution & Payment Status */}
            <article className="lg:col-span-4 bg-surface-container border border-outline-variant rounded-2xl p-6 md:p-8 flex flex-col justify-between gap-6">
              <div>
                <h2 className="font-display text-xl font-semibold uppercase text-on-surface">
                  Plan &amp; Payment Breakdown
                </h2>
                <p className="text-xs text-on-surface-variant mt-1">
                  Active memberships &amp; real payment statuses
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {planDistribution.map((tier) => (
                  <div key={tier.planId}>
                    <div className="flex justify-between text-xs mb-1">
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

              <div className="pt-4 border-t border-outline-variant grid grid-cols-3 gap-2 text-center">
                {paymentStatusBreakdown.map((item) => (
                  <div
                    key={item.status}
                    className="bg-surface-container-low border border-outline-variant rounded-xl p-2.5"
                  >
                    <span className="block font-mono text-[10px] uppercase text-on-surface-variant">
                      {item.status}
                    </span>
                    <span className="font-display text-lg font-bold tabular-nums text-on-surface">
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          </section>

          {/* Separate Demo Analytics Card */}
          <section className="bg-surface-container border border-warning/40 rounded-2xl p-6 md:p-8 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-outline-variant pb-4">
              <div>
                <span className="font-mono text-xs uppercase text-warning">
                  ISOLATED SANDBOX METRICS
                </span>
                <h2 className="font-display text-xl font-semibold uppercase text-on-surface">
                  Demo Simulation Analytics
                </h2>
              </div>
              <StatusBadge status="PENDING" label="EXCLUDED FROM ACTUAL REVENUE" />
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4">
                <span className="block font-mono text-xs uppercase text-on-surface-variant">
                  Total Demo Attempts
                </span>
                <span className="font-display text-2xl font-bold tabular-nums text-on-surface">
                  {demoStats.totalDemoPayments ?? 0}
                </span>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4">
                <span className="block font-mono text-xs uppercase text-on-surface-variant">
                  Simulated Success
                </span>
                <span className="font-display text-2xl font-bold tabular-nums text-success">
                  {demoStats.capturedDemoPayments ?? 0}
                </span>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4">
                <span className="block font-mono text-xs uppercase text-on-surface-variant">
                  Simulated Failed
                </span>
                <span className="font-display text-2xl font-bold tabular-nums text-on-error-container">
                  {demoStats.failedDemoPayments ?? 0}
                </span>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4">
                <span className="block font-mono text-xs uppercase text-on-surface-variant">
                  Active Demo Passes
                </span>
                <span className="font-display text-2xl font-bold tabular-nums text-warning">
                  {demoStats.activeDemoMemberships ?? 0}
                </span>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4 col-span-2 lg:col-span-1">
                <span className="block font-mono text-xs uppercase text-on-surface-variant">
                  Simulated Volume
                </span>
                <span className="font-display text-2xl font-bold tabular-nums text-on-surface-variant">
                  {formatINR(demoStats.simulatedRevenue || 0)}
                </span>
              </div>
            </div>
          </section>

          {/* Upcoming Renewals & Recent Real Transactions */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <article className="lg:col-span-5 bg-surface-container border border-outline-variant rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-outline-variant flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-semibold uppercase text-on-surface">
                    Upcoming Expirations
                  </h2>
                  <p className="text-xs text-on-surface-variant">Next 14 days</p>
                </div>
                <Link
                  to="/admin/memberships"
                  className="font-display text-xs font-bold uppercase text-primary hover:underline"
                >
                  View All
                </Link>
              </div>
              {upcomingRenewalsList.length === 0 ? (
                <div className="p-8 text-center text-sm text-on-surface-variant">
                  No memberships expiring in the next 14 days.
                </div>
              ) : (
                <div className="divide-y divide-outline-variant">
                  {upcomingRenewalsList.map((m) => (
                    <div key={m._id} className="p-4 flex items-center justify-between gap-2 text-sm">
                      <div>
                        <p className="font-semibold text-on-surface">
                          {m.userId?.fullName || 'Member'}
                        </p>
                        <p className="text-xs text-on-surface-variant">
                          {m.planId?.name} • Expires {formatDate(m.expiryDate)}
                        </p>
                      </div>
                      <StatusBadge status="PENDING" label="EXPIRING" />
                    </div>
                  ))}
                </div>
              )}
            </article>

            <article className="lg:col-span-7 bg-surface-container border border-outline-variant rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-outline-variant flex items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-lg font-semibold uppercase text-on-surface">
                    Recent Real Transactions
                  </h2>
                  <p className="text-xs text-on-surface-variant">
                    Latest records from Payment collection
                  </p>
                </div>
                <Link
                  to="/admin/payments"
                  className="font-display text-xs font-bold uppercase text-primary hover:underline"
                >
                  View All
                </Link>
              </div>

              {recentTransactions.length === 0 ? (
                <div className="p-8 text-center text-sm text-on-surface-variant">
                  No real payment transactions recorded yet.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[520px]">
                    <thead>
                      <tr className="border-b border-outline-variant bg-surface-container-low">
                        <th scope="col" className="px-4 py-3 font-mono text-xs uppercase text-on-surface-variant">
                          Transaction
                        </th>
                        <th scope="col" className="px-4 py-3 font-mono text-xs uppercase text-on-surface-variant">
                          Customer
                        </th>
                        <th scope="col" className="px-4 py-3 font-mono text-xs uppercase text-on-surface-variant">
                          Amount
                        </th>
                        <th scope="col" className="px-4 py-3 font-mono text-xs uppercase text-on-surface-variant">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant text-sm">
                      {recentTransactions.map((tx) => (
                        <tr key={tx._id} className="hover:bg-surface-container-high transition-colors">
                          <td className="px-4 py-3 font-mono text-xs tabular-nums">
                            {tx.razorpayPaymentId || tx.razorpayOrderId}
                          </td>
                          <td className="px-4 py-3 font-semibold">
                            {tx.userId?.fullName || 'Unknown'}
                          </td>
                          <td className="px-4 py-3 font-mono tabular-nums">
                            {formatINR(tx.amount)}
                          </td>
                          <td className="px-4 py-3">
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
            </article>
          </section>
        </>
      )}
    </AdminDashboardLayout>
  );
}
