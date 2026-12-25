import { useState, useEffect, useCallback } from 'react';
import { Search } from 'lucide-react';
import AdminDashboardLayout from '../../layouts/AdminDashboardLayout';
import StatusBadge from '../../components/StatusBadge';
import LoadingIndicator from '../../components/LoadingIndicator';
import { getAdminPaymentsRequest } from '../../services/adminService';
import { formatDate, formatINR } from '../../utils/formatters';

const PAYMENT_FILTERS = ['ALL', 'CAPTURED', 'FAILED', 'CREATED'];

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchPayments = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = { page, limit: 10 };
      if (searchQuery.trim()) params.search = searchQuery.trim();
      if (statusFilter !== 'ALL') params.status = statusFilter;

      const data = await getAdminPaymentsRequest(params);
      setPayments(data.payments || []);
      setPagination(data.pagination || { page: 1, totalPages: 1, total: 0 });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page, searchQuery, statusFilter]);

  useEffect(() => {
    const timer = setTimeout(fetchPayments, 200);
    return () => clearTimeout(timer);
  }, [fetchPayments]);

  return (
    <AdminDashboardLayout pageTitle="Payment Management">
      <div className="bg-surface-container border border-outline-variant rounded-2xl overflow-hidden">
        <div className="p-4 md:p-6 border-b border-outline-variant bg-surface-container-low flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search Razorpay Transaction ID or customer..."
              aria-label="Search payments"
              className="w-full rounded-[10px] bg-surface-container border border-outline-variant pl-10 pr-4 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus-visible:ring-1 focus-visible:ring-primary"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {PAYMENT_FILTERS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setStatusFilter(opt);
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-[8px] font-mono text-xs uppercase transition-colors ${
                  statusFilter === opt
                    ? 'bg-primary text-on-primary font-semibold'
                    : 'bg-surface-container border border-outline-variant text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div role="alert" className="m-4 rounded-xl border border-error/40 bg-error-container/40 px-4 py-3 text-xs text-on-error-container">
            {error}
          </div>
        )}

        {loading ? (
          <div className="p-8 flex flex-col gap-4">
            <LoadingIndicator label="Loading payment records..." />
            <div className="h-10 bg-surface-container-high rounded animate-pulse" />
          </div>
        ) : payments.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center gap-2">
            <p className="font-display text-lg font-bold uppercase text-on-surface">
              No Payments Found
            </p>
            <p className="text-sm text-on-surface-variant">
              No Razorpay payment records exist in the database yet or match your filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low">
                  <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                    Transaction ID
                  </th>
                  <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                    Customer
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
                    Payment Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant text-sm">
                {payments.map((tx) => (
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

        <div className="p-4 border-t border-outline-variant bg-surface-container-low flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-mono text-xs text-on-surface-variant tabular-nums">
            Total: {pagination.total} payment(s)
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded bg-surface-container border border-outline-variant text-on-surface disabled:opacity-50 font-mono text-xs"
            >
              Prev
            </button>
            <button
              type="button"
              disabled={page >= pagination.totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1.5 rounded bg-surface-container border border-outline-variant text-on-surface disabled:opacity-50 font-mono text-xs"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </AdminDashboardLayout>
  );
}
