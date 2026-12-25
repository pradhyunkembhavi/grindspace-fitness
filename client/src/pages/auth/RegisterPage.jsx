import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import AuthLayout from '../../layouts/AuthLayout';
import FormInput from '../../components/FormInput';
import PrimaryButton from '../../components/PrimaryButton';
import LoadingIndicator from '../../components/LoadingIndicator';
import useAuth from '../../hooks/useAuth';

export default function RegisterPage() {
  const { state } = useLocation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { register, isAuthenticated, isAdmin } = useAuth();

  const selectedPlanId = state?.selectedPlanId || searchParams.get('plan');

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      if (selectedPlanId) {
        navigate(`/checkout?plan=${selectedPlanId}`, { replace: true });
      } else {
        navigate(isAdmin ? '/admin' : '/dashboard', { replace: true });
      }
    }
  }, [isAuthenticated, isAdmin, selectedPlanId, navigate]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
    if (serverError) setServerError('');
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (form.phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number.';
    }
    if (form.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }
    if (!form.confirmPassword || form.password !== form.confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match. Please re-enter.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setServerError('');
    setSubmitting(true);

    try {
      await register(form);
      if (selectedPlanId) {
        navigate(`/checkout?plan=${selectedPlanId}`, { replace: true });
      } else {
        navigate('/dashboard', { replace: true });
      }
    } catch (err) {
      setServerError(err.message || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="MEMBER ACCESS"
      panelTitle="BUILT BY DISCIPLINE. DEFINED BY GRIND."
      panelDescription="Create your account to choose a membership, track your validity, and manage renewals."
    >
      <div className="flex flex-col gap-1">
        <h1 className="font-display text-2xl md:text-4xl font-bold uppercase text-on-surface">
          CREATE ACCOUNT
        </h1>
        <p className="font-body text-sm text-on-surface-variant">
          Join Grindspace Fitness to unlock full floor access.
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
          id="reg-fullname"
          label="Full Name"
          type="text"
          required
          placeholder="Arjun Mehta"
          autoComplete="name"
          value={form.fullName}
          onChange={handleChange('fullName')}
          error={errors.fullName}
        />

        <FormInput
          id="reg-email"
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
          id="reg-phone"
          label="Phone Number"
          type="tel"
          inputMode="tel"
          required
          placeholder="+91 98201 00000"
          autoComplete="tel"
          hint="10-digit mobile number for membership alerts"
          value={form.phone}
          onChange={handleChange('phone')}
          error={errors.phone}
        />

        <FormInput
          id="reg-password"
          label="Password"
          type="password"
          required
          placeholder="Minimum 8 characters"
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange('password')}
          error={errors.password}
        />

        <FormInput
          id="reg-confirm"
          label="Confirm Password"
          type="password"
          required
          placeholder="Re-enter password"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange('confirmPassword')}
          error={errors.confirmPassword}
        />

        <PrimaryButton type="submit" fullWidth disabled={submitting} className="mt-2">
          {submitting ? <LoadingIndicator label="Creating Account..." /> : 'Create Account'}
        </PrimaryButton>
      </form>

      <p className="text-sm text-on-surface-variant text-center">
        Already a member?
        <Link
          to="/login"
          state={{ selectedPlanId, from: state?.from }}
          className="text-primary font-semibold hover:underline ml-1"
        >
          Login here
        </Link>
      </p>
    </AuthLayout>
  );
}
