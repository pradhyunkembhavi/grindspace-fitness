import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import AuthLayout from '../../layouts/AuthLayout';
import FormInput from '../../components/FormInput';
import PrimaryButton from '../../components/PrimaryButton';
import LoadingIndicator from '../../components/LoadingIndicator';
import { resetPasswordRequest } from '../../services/authService';

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';

  const [form, setForm] = useState({ password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    if (serverError) setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      setServerError('Reset token is missing from the URL. Request a new reset link.');
      return;
    }

    const nextErrors = {};
    if (form.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }
    if (!form.confirmPassword || form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setServerError('');
    setSubmitting(true);

    try {
      const data = await resetPasswordRequest({
        token,
        password: form.password,
        confirmPassword: form.confirmPassword,
      });
      setSuccessMessage(data.message);
      setForm({ password: '', confirmPassword: '' });
    } catch (err) {
      setServerError(err.message || 'Unable to reset password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="PASSWORD RECOVERY"
      panelTitle="SET YOUR NEW PASSWORD."
      panelDescription="Choose a strong new password to regain access to your Grindspace Fitness account."
    >
      <div className="flex flex-col gap-1">
        <h1 className="font-display text-2xl md:text-4xl font-bold uppercase text-on-surface">
          RESET PASSWORD
        </h1>
        <p className="font-body text-sm text-on-surface-variant">
          Enter and confirm your new password below.
        </p>
      </div>

      {!token && !successMessage && (
        <div
          role="alert"
          className="rounded-[10px] border border-error/40 bg-error-container/40 px-4 py-3 text-xs text-on-error-container"
        >
          Invalid password reset link: missing token. Please request a new reset link.
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="rounded-[10px] border border-error/40 bg-error-container/40 px-4 py-3 text-xs text-on-error-container"
        >
          {serverError}
        </div>
      )}

      {successMessage ? (
        <div className="bg-surface-container border border-success/40 rounded-2xl p-6 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-success">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            <span className="font-display text-sm font-bold uppercase">
              Password Updated
            </span>
          </div>
          <p className="text-sm text-on-surface-variant">{successMessage}</p>
          <PrimaryButton to="/login" fullWidth>
            Proceed to Login
          </PrimaryButton>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <FormInput
            id="reset-password"
            label="New Password"
            type="password"
            required
            placeholder="Minimum 8 characters"
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange('password')}
            error={errors.password}
          />

          <FormInput
            id="reset-confirm"
            label="Confirm New Password"
            type="password"
            required
            placeholder="Re-enter new password"
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={handleChange('confirmPassword')}
            error={errors.confirmPassword}
          />

          <PrimaryButton
            type="submit"
            fullWidth
            disabled={submitting || !token}
            className="mt-2"
          >
            {submitting ? <LoadingIndicator label="Resetting..." /> : 'Reset Password'}
          </PrimaryButton>
        </form>
      )}

      <div className="pt-4 border-t border-outline-variant text-center">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-sm text-primary font-semibold hover:underline"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Login</span>
        </Link>
      </div>
    </AuthLayout>
  );
}
