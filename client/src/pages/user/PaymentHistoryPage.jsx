import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Receipt, AlertTriangle } from 'lucide-react';
import UserDashboardLayout from '../../layouts/UserDashboardLayout';
import StatusBadge from '../../components/StatusBadge';
import LoadingIndicator from '../../components/LoadingIndicator';
import { getMyPaymentsRequest } from '../../services/userService';
import { formatDate, formatINR } from '../../utils/formatters';

export default function PaymentHistoryPage() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchPayments = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getMyPaymentsRequest();
      setPayments(data);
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
          RAZORPAY RECEIPTS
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
      ) : payments.length === 0 ? (
        <div className="bg-surface-container border border-outline-variant rounded-2xl p-12 flex flex-col items-center text-center gap-4">
          <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant">
            <Receipt className="w-6 h-6" aria-hidden="true" />
          </div>
          <h3 className="font-display text-lg font-bold uppercase text-on-surface">
            No Payments Recorded
          </h3>
          <p className="text-sm text-on-surface-variant max-w-sm">
            Once you purchase or renew a Grindspace Fitness membership, your Razorpay receipts will appear here.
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
    </UserDashboardLayout>
  );
}
