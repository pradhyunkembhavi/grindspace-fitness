import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { RefreshCw, CreditCard } from 'lucide-react';
import UserDashboardLayout from '../../layouts/UserDashboardLayout';
import StatusBadge from '../../components/StatusBadge';
import LoadingIndicator from '../../components/LoadingIndicator';
import { getMyMembershipsRequest } from '../../services/userService';
import { getMyDemoMembershipsRequest } from '../../services/demoService';
import { formatDate, formatINR } from '../../utils/formatters';

export default function MyMembershipPage() {
  const [memberships, setMemberships] = useState([]);
  const [demoMemberships, setDemoMemberships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([getMyMembershipsRequest(), getMyDemoMembershipsRequest()])
      .then(([mData, dmData]) => {
        if (!active) return;
        setMemberships(mData);
        setDemoMemberships(dmData);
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
    <UserDashboardLayout pageTitle="My Membership">
      <div className="max-w-[1040px] flex flex-col gap-8">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            MEMBERSHIP PASS
          </span>
          <h2 className="font-display text-2xl font-bold uppercase text-on-surface mt-1">
            Current &amp; Upcoming Plans
          </h2>
        </div>

        {loading ? (
          <div className="py-12">
            <LoadingIndicator label="Loading your memberships..." />
          </div>
        ) : error ? (
          <div role="alert" className="rounded-xl border border-error/40 bg-error-container/40 p-6 text-sm text-on-error-container">
            {error}
          </div>
        ) : (
          <>
            {memberships.length === 0 ? (
              <div className="bg-surface-container border border-outline-variant rounded-2xl p-12 flex flex-col items-center text-center gap-4">
                <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant">
                  <CreditCard className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold uppercase text-on-surface">
                  No Real Paid Memberships Found
                </h3>
                <p className="text-sm text-on-surface-variant max-w-sm">
                  You have not purchased a real paid Grindspace Fitness membership yet.
                </p>
                <Link
                  to="/memberships"
                  className="px-6 py-3 rounded-[10px] bg-primary text-on-primary font-display text-sm font-bold uppercase tracking-wider hover:bg-primary-hover transition-colors"
                >
                  Explore Plans
                </Link>
              </div>
            ) : (
              <div className="flex flex-col gap-6">
                {memberships.map((m) => {
                  const borderClass =
                    m.status === 'ACTIVE'
                      ? 'border-primary/60'
                      : m.status === 'SCHEDULED'
                      ? 'border-warning/50'
                      : 'border-outline-variant';

                  return (
                    <article
                      key={m._id}
                      className={`bg-surface-container border rounded-2xl p-6 md:p-8 flex flex-col gap-8 ${borderClass}`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant pb-6">
                        <div className="flex flex-col gap-1">
                          <span className="font-mono text-xs uppercase text-on-surface-variant">
                            MEMBERSHIP TYPE
                          </span>
                          <h3 className="font-display text-2xl md:text-3xl font-bold uppercase text-on-surface">
                            {m.planId?.name || 'Membership'} — {m.planId?.durationMonths || 0} Months
                          </h3>
                        </div>
                        <StatusBadge status={m.status} />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4">
                          <span className="block font-mono text-xs uppercase text-on-surface-variant">
                            Start Date
                          </span>
                          <span className="block font-mono text-lg text-on-surface tabular-nums mt-1">
                            {formatDate(m.startDate)}
                          </span>
                        </div>
                        <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4">
                          <span className="block font-mono text-xs uppercase text-on-surface-variant">
                            Expiry Date
                          </span>
                          <span className="block font-mono text-lg text-on-surface tabular-nums mt-1">
                            {formatDate(m.expiryDate)}
                          </span>
                        </div>
                        <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4">
                          <span className="block font-mono text-xs uppercase text-on-surface-variant">
                            Plan Fee
                          </span>
                          <span className="block font-mono text-lg text-primary tabular-nums mt-1">
                            {formatINR(m.planId?.price)}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-outline-variant">
                        <p className="text-sm text-on-surface-variant">
                          Full access to all Grindspace Fitness training zones.
                        </p>
                        <Link
                          to="/memberships"
                          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-[10px] bg-primary text-on-primary font-display text-sm font-bold uppercase tracking-wider hover:bg-primary-hover transition-colors shrink-0"
                        >
                          <RefreshCw className="w-4 h-4" aria-hidden="true" />
                          <span>Renew Membership</span>
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Separate Demo Memberships Section */}
            {demoMemberships.length > 0 && (
              <div className="flex flex-col gap-4 pt-4 border-t border-outline-variant">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-warning">
                    SIMULATED TEST RECORDS
                  </span>
                  <h3 className="font-display text-xl font-bold uppercase text-on-surface mt-1">
                    Demo Memberships
                  </h3>
                </div>

                {demoMemberships.map((dm) => (
                  <article
                    key={dm._id}
                    className="bg-surface-container border border-warning/40 rounded-2xl p-6 flex flex-col gap-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant pb-4">
                      <div>
                        <span className="font-mono text-xs uppercase text-warning">
                          DEMO PASS (NO REAL PAYMENT)
                        </span>
                        <h4 className="font-display text-xl font-bold uppercase text-on-surface">
                          {dm.planId?.name || 'Plan'} — {dm.planId?.durationMonths || 0} Months
                        </h4>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusBadge status="PENDING" label="DEMO" />
                        <StatusBadge status={dm.status} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4">
                        <span className="block font-mono text-xs uppercase text-on-surface-variant">
                          Start Date
                        </span>
                        <span className="block font-mono text-base text-on-surface tabular-nums mt-1">
                          {formatDate(dm.startDate)}
                        </span>
                      </div>
                      <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4">
                        <span className="block font-mono text-xs uppercase text-on-surface-variant">
                          Expiry Date
                        </span>
                        <span className="block font-mono text-base text-on-surface tabular-nums mt-1">
                          {formatDate(dm.expiryDate)}
                        </span>
                      </div>
                      <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4">
                        <span className="block font-mono text-xs uppercase text-on-surface-variant">
                          Simulated Fee
                        </span>
                        <span className="block font-mono text-base text-primary tabular-nums mt-1">
                          {formatINR(dm.planId?.price)}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </UserDashboardLayout>
  );
}
