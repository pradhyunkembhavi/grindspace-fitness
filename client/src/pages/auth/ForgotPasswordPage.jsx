import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import AuthLayout from '../../layouts/AuthLayout';
import FormInput from '../../components/FormInput';
import PrimaryButton from '../../components/PrimaryButton';
import LoadingIndicator from '../../components/LoadingIndicator';
import { forgotPasswordRequest } from '../../services/authService';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid registered email address.');
      return;
    }

    setError('');
    setSuccessMessage('');
    setServerError('');
    setSubmitting(true);

    try {
      const data = await forgotPasswordRequest({ email });
      setSuccessMessage(data.message);
    } catch (err) {
      setServerError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="ACCOUNT RECOVERY"
      panelTitle="GET BACK TO THE GRIND."
      panelDescription="Enter your registered email address to request password recovery instructions."
    >
      <div className="flex flex-col gap-1">
        <h1 className="font-display text-2xl md:text-4xl font-bold uppercase text-on-surface">
          FORGOT PASSWORD
        </h1>
        <p className="font-body text-sm text-on-surface-variant">
          We will send a secure 15-minute reset link to your registered email.
        </p>
      </div>

      {successMessage && (
        <div
          role="status"
          className="rounded-[10px] border border-success/40 bg-success-container/40 px-4 py-3 text-xs text-on-success-container"
        >
          {successMessage}
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="rounded-[10px] border border-warning/40 bg-warning-container/40 px-4 py-3 text-xs text-on-warning-container"
        >
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <FormInput
          id="forgot-email"
          label="Email Address"
          type="email"
          inputMode="email"
          required
          placeholder="arjun@grindspace.example"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError('');
            if (successMessage) setSuccessMessage('');
            if (serverError) setServerError('');
          }}
          error={error}
        />

        <PrimaryButton type="submit" fullWidth disabled={submitting} className="mt-2">
          {submitting ? <LoadingIndicator label="Sending..." /> : 'Request Reset Link'}
        </PrimaryButton>
      </form>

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
