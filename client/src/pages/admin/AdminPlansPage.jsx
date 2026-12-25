import { useState, useEffect } from 'react';
import AdminDashboardLayout from '../../layouts/AdminDashboardLayout';
import StatusBadge from '../../components/StatusBadge';
import LoadingIndicator from '../../components/LoadingIndicator';
import {
  getAdminPlansRequest,
  updateAdminPlanRequest,
} from '../../services/adminService';
import { formatINR } from '../../utils/formatters';

export default function AdminPlansPage() {
  const [plans, setPlans] = useState([]);
  const [draftPrices, setDraftPrices] = useState({});
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState('');
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    let active = true;
    getAdminPlansRequest()
      .then((data) => {
        if (!active) return;
        setPlans(data);
        const drafts = {};
        data.forEach((p) => {
          drafts[p._id] = String(p.price);
        });
        setDraftPrices(drafts);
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

  const handleSavePlan = async (plan) => {
    const nextPrice = Number(draftPrices[plan._id]);
    if (!Number.isInteger(nextPrice) || nextPrice <= 0) {
      setError('Price must be a positive whole number in INR.');
      return;
    }

    setError('');
    setFeedback('');
    setSavingId(plan._id);

    try {
      const data = await updateAdminPlanRequest(plan._id, {
        price: nextPrice,
      });
      setPlans((prev) =>
        prev.map((p) => (p._id === plan._id ? data.plan : p))
      );
      setFeedback(
        `${plan.name} updated to ${formatINR(data.plan.price)}. Historical payments remain unchanged.`
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setSavingId('');
    }
  };

  const handleToggleAvailability = async (plan) => {
    setError('');
    setFeedback('');
    setSavingId(plan._id);

    try {
      const data = await updateAdminPlanRequest(plan._id, {
        isActive: !plan.isActive,
      });
      setPlans((prev) =>
        prev.map((p) => (p._id === plan._id ? data.plan : p))
      );
      setFeedback(
        `${plan.name} is now ${data.plan.isActive ? 'active' : 'inactive'}.`
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setSavingId('');
    }
  };

  return (
    <AdminDashboardLayout pageTitle="Plan Management">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-xs uppercase tracking-widest text-primary">
          MEMBERSHIP CATALOG
        </span>
        <p className="text-sm text-on-surface-variant">
          Update plan pricing or availability. Existing payment and membership records retain their original transaction amounts.
        </p>
      </div>

      {feedback && (
        <div
          role="status"
          className="rounded-xl border border-success/40 bg-success-container/40 px-4 py-3 text-xs text-on-success-container"
        >
          {feedback}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-error/40 bg-error-container/40 px-4 py-3 text-xs text-on-error-container"
        >
          {error}
        </div>
      )}

      {loading ? (
        <div className="py-12">
          <LoadingIndicator label="Loading membership plans..." />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {plans.map((plan) => (
            <article
              key={plan._id}
              className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col gap-5"
            >
              <div className="flex items-center justify-between gap-2 border-b border-outline-variant pb-4">
                <div>
                  <span className="font-mono text-xs uppercase text-on-surface-variant">
                    {plan.durationMonths} Month(s) • {plan.slug}
                  </span>
                  <h2 className="font-display text-xl font-bold uppercase text-on-surface">
                    {plan.name}
                  </h2>
                </div>
                <StatusBadge
                  status={plan.isActive ? 'ACTIVE' : 'CANCELLED'}
                  label={plan.isActive ? 'ACTIVE' : 'INACTIVE'}
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end gap-4">
                <label className="flex-1 flex flex-col gap-1.5">
                  <span className="font-label text-xs font-semibold text-on-surface-variant">
                    Price (INR)
                  </span>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={draftPrices[plan._id] ?? plan.price}
                    onChange={(e) =>
                      setDraftPrices((prev) => ({
                        ...prev,
                        [plan._id]: e.target.value,
                      }))
                    }
                    className="w-full rounded-[10px] bg-surface-container-low border border-outline-variant px-4 py-2.5 font-mono text-sm text-on-surface focus:border-primary focus:outline-none"
                  />
                </label>

                <button
                  type="button"
                  disabled={savingId === plan._id}
                  onClick={() => handleSavePlan(plan)}
                  className="px-5 py-2.5 rounded-[10px] bg-primary text-on-primary font-display text-xs font-bold uppercase tracking-wider hover:bg-primary-hover transition-colors disabled:opacity-50"
                >
                  {savingId === plan._id ? 'Saving...' : 'Update Price'}
                </button>
              </div>

              <div className="pt-3 border-t border-outline-variant flex items-center justify-between">
                <span className="text-xs text-on-surface-variant">
                  Current catalog price: <strong className="font-mono text-on-surface">{formatINR(plan.price)}</strong>
                </span>
                <button
                  type="button"
                  disabled={savingId === plan._id}
                  onClick={() => handleToggleAvailability(plan)}
                  className="font-display text-xs font-bold uppercase tracking-wider text-primary hover:underline disabled:opacity-50"
                >
                  {plan.isActive ? 'Disable Plan' : 'Enable Plan'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </AdminDashboardLayout>
  );
}
