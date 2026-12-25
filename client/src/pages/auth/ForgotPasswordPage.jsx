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
  const [serverMessage, setServerMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid registered email address.');
      return;
    }

    setError('');
    setServerMessage('');
    setSubmitting(true);

    try {
      const data = await forgotPasswordRequest({ email });
      setServerMessage(data.message);
    } catch (err) {
      setServerMessage(err.message);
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
          We will help you regain access to your Grindspace Fitness account.
        </p>
      </div>

      {serverMessage && (
        <div
          role="alert"
          className="rounded-[10px] border border-warning/40 bg-warning-container/40 px-4 py-3 text-xs text-on-warning-container"
        >
          {serverMessage}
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
            if (serverMessage) setServerMessage('');
          }}
          error={error}
        />

        <PrimaryButton type="submit" fullWidth disabled={submitting} className="mt-2">
          {submitting ? <LoadingIndicator label="Checking..." /> : 'Request Reset Link'}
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
