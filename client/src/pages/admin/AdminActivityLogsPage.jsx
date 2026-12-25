import { useState, useEffect, useCallback } from 'react';
import AdminDashboardLayout from '../../layouts/AdminDashboardLayout';
import StatusBadge from '../../components/StatusBadge';
import LoadingIndicator from '../../components/LoadingIndicator';
import { getAdminActivityLogsRequest } from '../../services/adminService';
import { formatDate } from '../../utils/formatters';

export default function AdminActivityLogsPage() {
  const [logs, setLogs] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getAdminActivityLogsRequest({ page, limit: 15 });
      setLogs(data.logs || []);
      setPagination(data.pagination || { page: 1, totalPages: 1, total: 0 });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  return (
    <AdminDashboardLayout pageTitle="Activity Logs">
      <div className="bg-surface-container border border-outline-variant rounded-2xl overflow-hidden">
        <div className="p-4 md:p-6 border-b border-outline-variant bg-surface-container-low">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            AUDIT TRAIL
          </span>
          <h2 className="font-display text-xl font-bold uppercase text-on-surface mt-1">
            Administrator Actions
          </h2>
        </div>

        {error && (
          <div role="alert" className="m-4 rounded-xl border border-error/40 bg-error-container/40 px-4 py-3 text-xs text-on-error-container">
            {error}
          </div>
        )}

        {loading ? (
          <div className="p-8 flex flex-col gap-4">
            <LoadingIndicator label="Loading activity logs..." />
            <div className="h-10 bg-surface-container-high rounded animate-pulse" />
          </div>
        ) : logs.length === 0 ? (
          <div className="p-12 text-center text-sm text-on-surface-variant">
            No administrative actions recorded yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low">
                  <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                    Timestamp
                  </th>
                  <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                    Administrator
                  </th>
                  <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                    Action
                  </th>
                  <th scope="col" className="px-6 py-3.5 font-mono text-xs uppercase text-on-surface-variant">
                    Summary
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant text-sm">
                {logs.map((log) => (
                  <tr key={log._id} className="hover:bg-surface-container-high transition-colors">
                    <td className="px-6 py-4 font-mono text-xs tabular-nums text-on-surface-variant">
                      {formatDate(log.createdAt)}
                    </td>
                    <td className="px-6 py-4">
                      {log.adminId?.fullName || log.adminId?.email || 'Admin'}
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status="FEATURED" label={log.action} />
                    </td>
                    <td className="px-6 py-4 text-on-surface-variant">{log.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="p-4 border-t border-outline-variant bg-surface-container-low flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-mono text-xs text-on-surface-variant tabular-nums">
            Total: {pagination.total} log(s) — Page {pagination.page} of {pagination.totalPages}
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
