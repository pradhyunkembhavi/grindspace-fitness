import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../../layouts/AuthLayout';
import FormInput from '../../components/FormInput';
import PrimaryButton from '../../components/PrimaryButton';
import LoadingIndicator from '../../components/LoadingIndicator';
import useAuth from '../../hooks/useAuth';

export default function LoginPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { login, isAuthenticated, isAdmin } = useAuth();

  const selectedPlanId = state?.selectedPlanId;
  const redirectFrom = state?.from;

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      if (redirectFrom) {
        navigate(redirectFrom, { replace: true });
      } else if (selectedPlanId) {
        navigate(`/checkout?plan=${selectedPlanId}`, { replace: true });
      } else {
        navigate(isAdmin ? '/admin' : '/dashboard', { replace: true });
      }
    }
  }, [isAuthenticated, isAdmin, redirectFrom, selectedPlanId, navigate]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    if (serverError) setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!form.password) {
      nextErrors.password = 'Password is required.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setServerError('');
    setSubmitting(true);

    try {
      const loggedInUser = await login(form);
      if (redirectFrom) {
        navigate(redirectFrom, { replace: true });
      } else if (selectedPlanId) {
        navigate(`/checkout?plan=${selectedPlanId}`, { replace: true });
      } else if (loggedInUser.role === 'ADMIN') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/dashboard', { replace: true });
      }
    } catch (err) {
      setServerError(err.message || 'Invalid email or password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="WELCOME BACK"
      panelTitle="YOUR LIMITS ARE MADE TO BE BROKEN."
      panelDescription="Sign in to view your active membership, check validity, or renew your plan."
    >
      <div className="flex flex-col gap-1">
        <h1 className="font-display text-2xl md:text-4xl font-bold uppercase text-on-surface">
          MEMBER LOGIN
        </h1>
        <p className="font-body text-sm text-on-surface-variant">
          Access your Grindspace Fitness dashboard.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="rounded-[10px] border border-error/40 bg-error-container/40 px-4 py-3 text-xs text-on-error-container"
        >
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <FormInput
          id="login-email"
          label="Email Address"
          type="email"
          inputMode="email"
          required
          placeholder="arjun@grindspace.example"
          autoComplete="email"
          value={form.email}
          onChange={handleChange('email')}
          error={errors.email}
        />

        <FormInput
          id="login-password"
          label="Password"
          type="password"
          required
          placeholder="Enter your password"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange('password')}
          error={errors.password}
          rightLabel={
            <Link
              to="/forgot-password"
              className="font-body text-xs text-primary hover:underline"
            >
              Forgot Password?
            </Link>
          }
        />

        <PrimaryButton type="submit" fullWidth disabled={submitting} className="mt-2">
          {submitting ? <LoadingIndicator label="Signing In..." /> : 'Login'}
        </PrimaryButton>
      </form>

      <div className="pt-4 border-t border-outline-variant flex flex-col gap-2 text-center">
        <p className="text-sm text-on-surface-variant">
          New to Grindspace?
          <Link
            to="/register"
            state={{ selectedPlanId, from: redirectFrom }}
            className="text-primary font-semibold hover:underline ml-1"
          >
            Create Account
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
