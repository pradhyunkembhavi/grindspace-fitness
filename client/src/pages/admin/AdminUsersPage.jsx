import { useState, useEffect, useCallback } from 'react';
import { Search, X, Download } from 'lucide-react';
import AdminDashboardLayout from '../../layouts/AdminDashboardLayout';
import StatusBadge from '../../components/StatusBadge';
import LoadingIndicator from '../../components/LoadingIndicator';
import {
  getAdminUsersRequest,
  updateAdminUserStatusRequest,
  downloadAdminCsvRequest,
} from '../../services/adminService';
import { formatDate } from '../../utils/formatters';

const ACCOUNT_FILTERS = ['ALL', 'ACTIVE', 'SUSPENDED'];
const MEMBERSHIP_FILTERS = ['ALL', 'ACTIVE', 'SCHEDULED', 'EXPIRED', 'NONE'];

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [membershipFilter, setMembershipFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [updatingId, setUpdatingId] = useState('');
  const [exporting, setExporting] = useState(false);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = { page, limit: 10 };
      if (searchQuery.trim()) params.search = searchQuery.trim();
      if (statusFilter !== 'ALL') params.accountStatus = statusFilter;
      if (membershipFilter !== 'ALL') params.membershipStatus = membershipFilter;

      const data = await getAdminUsersRequest(params);
      setUsers(data.users || []);
      setPagination(data.pagination || { page: 1, totalPages: 1, total: 0 });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page, searchQuery, statusFilter, membershipFilter]);

  useEffect(() => {
    const timer = setTimeout(fetchUsers, 200);
    return () => clearTimeout(timer);
  }, [fetchUsers]);

  const handleStatusToggle = async (user) => {
    const nextStatus = user.accountStatus === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
    setUpdatingId(user._id);
    try {
      const data = await updateAdminUserStatusRequest(user._id, nextStatus);
      setUsers((prev) =>
        prev.map((u) =>
          u._id === user._id ? { ...u, accountStatus: data.user.accountStatus } : u
        )
      );
      if (selectedUser?._id === user._id) {
        setSelectedUser((prev) => ({
          ...prev,
          accountStatus: data.user.accountStatus,
        }));
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId('');
    }
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      await downloadAdminCsvRequest('users');
    } catch (err) {
      setError(err.message);
    } finally {
      setExporting(false);
    }
  };

  return (
    <AdminDashboardLayout pageTitle="User Management">
      <div className="bg-surface-container border border-outline-variant rounded-2xl overflow-hidden">
        <div className="p-4 md:p-6 border-b border-outline-variant bg-surface-container-low flex flex-col gap-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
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
                placeholder="Search by name, email, or phone..."
                aria-label="Search users"
                className="w-full rounded-[10px] bg-surface-container border border-outline-variant pl-10 pr-4 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {ACCOUNT_FILTERS.map((opt) => (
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
              <button
                type="button"
                disabled={exporting}
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-surface-container border border-outline-variant text-xs font-mono uppercase text-on-surface hover:border-primary hover:text-primary transition-colors disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{exporting ? 'Exporting...' : 'CSV'}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono uppercase text-on-surface-variant mr-1">
              Membership:
            </span>
            {MEMBERSHIP_FILTERS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setMembershipFilter(opt);
                  setPage(1);
                }}
                className={`px-2.5 py-1 rounded-[6px] font-mono text-[11px] uppercase transition-colors ${
                  membershipFilter === opt
                    ? 'bg-primary-container text-on-primary-container border border-primary/40'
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
            <LoadingIndicator label="Loading registered users..." />
            <div className="h-10 bg-surface-container-high rounded animate-pulse" />
            <div className="h-10 bg-surface-container-high rounded animate-pulse" />
          </div>
        ) : users.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center gap-2">
            <p className="font-display text-lg font-bold uppercase text-on-surface">
              No Users Found
            </p>
            <p className="text-sm text-on-surface-variant">
              No registered member accounts match your current search or filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[860px]">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low">
                  <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                    User Name
                  </th>
                  <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                    Email
                  </th>
                  <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                    Phone
                  </th>
                  <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                    Registration Date
                  </th>
                  <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                    Membership Status
                  </th>
                  <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                    Account Status
                  </th>
                  <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant text-sm">
                {users.map((user) => (
                  <tr key={user._id} className="hover:bg-surface-container-high transition-colors">
                    <td className="px-6 py-4 font-semibold">{user.fullName}</td>
                    <td className="px-6 py-4 text-on-surface-variant">{user.email}</td>
                    <td className="px-6 py-4 font-mono tabular-nums">{user.phone}</td>
                    <td className="px-6 py-4 font-mono tabular-nums text-on-surface-variant">
                      {formatDate(user.createdAt)}
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge
                        status={user.membershipStatus === 'NONE' ? 'CANCELLED' : user.membershipStatus}
                        label={user.membershipStatus}
                      />
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge
                        status={user.accountStatus === 'ACTIVE' ? 'ACTIVE' : 'EXPIRED'}
                        label={user.accountStatus}
                      />
                    </td>
                    <td className="px-6 py-4 text-right space-x-3">
                      <button
                        type="button"
                        onClick={() => setSelectedUser(user)}
                        className="text-primary font-display text-xs font-bold uppercase hover:underline"
                      >
                        View
                      </button>
                      <button
                        type="button"
                        disabled={updatingId === user._id}
                        onClick={() => handleStatusToggle(user)}
                        className={`font-display text-xs font-bold uppercase hover:underline disabled:opacity-50 ${
                          user.accountStatus === 'ACTIVE'
                            ? 'text-on-error-container'
                            : 'text-success'
                        }`}
                      >
                        {user.accountStatus === 'ACTIVE' ? 'Suspend' : 'Reactivate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="p-4 border-t border-outline-variant bg-surface-container-low flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-mono text-xs text-on-surface-variant tabular-nums">
            Total: {pagination.total} user(s) — Page {pagination.page} of {pagination.totalPages}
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

      {selectedUser && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="user-detail-title"
          className="fixed inset-0 z-50 bg-surface/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col gap-6">
            <div className="flex items-center justify-between border-b border-outline-variant pb-4">
              <div>
                <span className="font-mono text-xs uppercase text-primary">
                  USER DETAILS
                </span>
                <h2 id="user-detail-title" className="font-display text-xl font-bold uppercase text-on-surface">
                  {selectedUser.fullName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedUser(null)}
                aria-label="Close user details"
                className="p-1.5 rounded-[8px] bg-surface-container-high text-on-surface-variant hover:text-on-surface"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-3 text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-on-surface-variant">Email</span>
                <span>{selectedUser.email}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-on-surface-variant">Phone</span>
                <span className="font-mono tabular-nums">{selectedUser.phone}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-on-surface-variant">Current Plan</span>
                <span>{selectedUser.currentPlan}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-on-surface-variant">Membership Status</span>
                <StatusBadge
                  status={
                    selectedUser.membershipStatus === 'NONE'
                      ? 'CANCELLED'
                      : selectedUser.membershipStatus
                  }
                  label={selectedUser.membershipStatus}
                />
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-on-surface-variant">Account Status</span>
                <StatusBadge
                  status={selectedUser.accountStatus === 'ACTIVE' ? 'ACTIVE' : 'EXPIRED'}
                  label={selectedUser.accountStatus}
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                disabled={updatingId === selectedUser._id}
                onClick={() => handleStatusToggle(selectedUser)}
                className="flex-1 py-3 rounded-[10px] bg-primary text-on-primary font-display text-sm font-bold uppercase tracking-wider hover:bg-primary-hover transition-colors disabled:opacity-50"
              >
                {selectedUser.accountStatus === 'ACTIVE' ? 'Suspend User' : 'Reactivate User'}
              </button>
              <button
                type="button"
                onClick={() => setSelectedUser(null)}
                className="flex-1 py-3 rounded-[10px] bg-surface-container-high border border-outline text-on-surface font-display text-sm font-bold uppercase tracking-wider hover:border-primary transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminDashboardLayout>
  );
}
