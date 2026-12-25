import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Receipt, AlertTriangle } from 'lucide-react';
import UserDashboardLayout from '../../layouts/UserDashboardLayout';
import StatusBadge from '../../components/StatusBadge';
import LoadingIndicator from '../../components/LoadingIndicator';
import { getMyPaymentsRequest } from '../../services/userService';
import { getMyDemoPaymentsRequest } from '../../services/demoService';
import { formatDate, formatINR } from '../../utils/formatters';

export default function PaymentHistoryPage() {
  const [payments, setPayments] = useState([]);
  const [demoPayments, setDemoPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchPayments = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [realData, demoData] = await Promise.all([
        getMyPaymentsRequest(),
        getMyDemoPaymentsRequest(),
      ]);
      setPayments(realData);
      setDemoPayments(demoData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPayments();
  }, [fetchPayments]);

  return (
    <UserDashboardLayout pageTitle="Payment History">
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-primary">
          PAYMENT RECEIPTS
        </span>
        <h2 className="font-display text-2xl font-bold uppercase text-on-surface mt-1">
          Transaction Ledger
        </h2>
      </div>

      {loading ? (
        <div className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col gap-4">
          <LoadingIndicator label="Loading payment history..." />
          <div className="h-6 bg-surface-container-high rounded w-1/3 animate-pulse" />
          <div className="h-12 bg-surface-container-high rounded w-full animate-pulse" />
          <div className="h-12 bg-surface-container-high rounded w-full animate-pulse" />
        </div>
      ) : error ? (
        <div className="bg-surface-container border border-error/40 rounded-2xl p-12 flex flex-col items-center text-center gap-4">
          <div className="w-12 h-12 rounded-full bg-error-container flex items-center justify-center text-on-error-container">
            <AlertTriangle className="w-6 h-6" aria-hidden="true" />
          </div>
          <h3 className="font-display text-lg font-bold uppercase text-on-surface">
            Unable to Load Payments
          </h3>
          <p className="text-sm text-on-surface-variant max-w-sm">{error}</p>
          <button
            type="button"
            onClick={fetchPayments}
            className="px-6 py-3 rounded-[10px] bg-surface-container-high border border-outline text-on-surface font-display text-sm font-bold uppercase tracking-wider hover:border-primary transition-colors"
          >
            Retry
          </button>
        </div>
      ) : (
        <>
          {payments.length === 0 ? (
            <div className="bg-surface-container border border-outline-variant rounded-2xl p-12 flex flex-col items-center text-center gap-4">
              <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant">
                <Receipt className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold uppercase text-on-surface">
                No Real Payments Recorded
              </h3>
              <p className="text-sm text-on-surface-variant max-w-sm">
                No real paid transactions are recorded on your account. Simulated payments appear in the Demo Payment History section below.
              </p>
              <Link
                to="/memberships"
                className="px-6 py-3 rounded-[10px] bg-primary text-on-primary font-display text-sm font-bold uppercase tracking-wider hover:bg-primary-hover transition-colors"
              >
                Explore Plans
              </Link>
            </div>
          ) : (
            <div className="w-full overflow-x-auto bg-surface-container border border-outline-variant rounded-2xl">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-outline-variant bg-surface-container-low">
                    <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                      Transaction ID
                    </th>
                    <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                      Membership Plan
                    </th>
                    <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                      Amount
                    </th>
                    <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                      Payment Date
                    </th>
                    <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant text-sm">
                  {payments.map((tx) => (
                    <tr key={tx._id} className="hover:bg-surface-container-high transition-colors">
                      <td className="px-6 py-4 font-mono tabular-nums">
                        {tx.razorpayPaymentId || tx.razorpayOrderId}
                      </td>
                      <td className="px-6 py-4">
                        {tx.membershipId?.planId?.name || 'Membership'}
                      </td>
                      <td className="px-6 py-4 font-mono tabular-nums">
                        {formatINR(tx.amount)}
                      </td>
                      <td className="px-6 py-4 font-mono tabular-nums text-on-surface-variant">
                        {formatDate(tx.createdAt)}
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

          {/* Separate Demo Payment History Table */}
          {demoPayments.length > 0 && (
            <div className="flex flex-col gap-4 pt-4 border-t border-outline-variant">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-warning">
                  SIMULATED TEST RECORDS
                </span>
                <h3 className="font-display text-xl font-bold uppercase text-on-surface mt-1">
                  Demo Payment History
                </h3>
              </div>

              <div className="w-full overflow-x-auto bg-surface-container border border-warning/40 rounded-2xl">
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="border-b border-outline-variant bg-surface-container-low">
                      <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                        Demo Transaction ID
                      </th>
                      <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                        Plan
                      </th>
                      <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                        Simulated Amount
                      </th>
                      <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                        Date
                      </th>
                      <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant text-sm">
                    {demoPayments.map((tx) => (
                      <tr key={tx._id} className="hover:bg-surface-container-high transition-colors">
                        <td className="px-6 py-4 font-mono tabular-nums">
                          {tx.demoTransactionId || tx.demoOrderId}
                        </td>
                        <td className="px-6 py-4">
                          {tx.planId?.name || 'Membership'}
                        </td>
                        <td className="px-6 py-4 font-mono tabular-nums">
                          {formatINR(tx.amount)}
                        </td>
                        <td className="px-6 py-4 font-mono tabular-nums text-on-surface-variant">
                          {formatDate(tx.createdAt)}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <StatusBadge status="PENDING" label="DEMO" />
                            <StatusBadge
                              status={
                                tx.paymentStatus === 'CAPTURED'
                                  ? 'ACTIVE'
                                  : tx.paymentStatus === 'FAILED'
                                  ? 'EXPIRED'
                                  : 'CANCELLED'
                              }
                              label={tx.paymentStatus}
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </UserDashboardLayout>
  );
}
