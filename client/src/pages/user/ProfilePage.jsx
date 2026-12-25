import { useState, useEffect } from 'react';
import { Pencil, Check } from 'lucide-react';
import UserDashboardLayout from '../../layouts/UserDashboardLayout';
import FormInput from '../../components/FormInput';
import PrimaryButton from '../../components/PrimaryButton';
import LoadingIndicator from '../../components/LoadingIndicator';
import useAuth from '../../hooks/useAuth';
import { updateProfileRequest, changePasswordRequest } from '../../services/userService';

export default function ProfilePage() {
  const { user, setUser } = useAuth();

  const [editing, setEditing] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profile, setProfile] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });
  const [profileErrors, setProfileErrors] = useState({});
  const [profileFeedback, setProfileFeedback] = useState('');
  const [profileErrorBanner, setProfileErrorBanner] = useState('');

  useEffect(() => {
    if (user) {
      setProfile({
        fullName: user.fullName || '',
        email: user.email || '',
        phone: user.phone || '',
      });
    }
  }, [user]);

  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
  });
  const [pwErrors, setPwErrors] = useState({});
  const [pwFeedback, setPwFeedback] = useState('');
  const [pwErrorBanner, setPwErrorBanner] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);

  const handleToggleEdit = async () => {
    if (!editing) {
      setEditing(true);
      setProfileFeedback('');
      setProfileErrorBanner('');
      return;
    }

    const nextErrors = {};
    if (!profile.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (profile.phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setProfileErrors(nextErrors);
      return;
    }

    setProfileErrors({});
    setProfileErrorBanner('');
    setSavingProfile(true);

    try {
      const data = await updateProfileRequest(profile);
      setUser(data.user);
      setEditing(false);
      setProfileFeedback(data.message || 'Profile updated successfully.');
    } catch (err) {
      setProfileErrorBanner(err.message);
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!passwords.currentPassword) {
      nextErrors.currentPassword = 'Current password is required.';
    }
    if (passwords.newPassword.length < 8) {
      nextErrors.newPassword = 'New password must be at least 8 characters.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setPwErrors(nextErrors);
      return;
    }

    setPwErrors({});
    setPwErrorBanner('');
    setPwFeedback('');
    setSavingPassword(true);

    try {
      const data = await changePasswordRequest(passwords);
      setPasswords({ currentPassword: '', newPassword: '' });
      setPwFeedback(data.message || 'Password updated successfully.');
    } catch (err) {
      setPwErrorBanner(err.message);
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <UserDashboardLayout pageTitle="Member Profile">
      <div className="max-w-[920px] flex flex-col gap-8">
        <section className="bg-surface-container border border-outline-variant rounded-2xl p-6 md:p-8 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant pb-4">
            <div>
              <h2 className="font-display text-xl font-semibold uppercase text-on-surface">
                Personal Information
              </h2>
              <p className="text-xs text-on-surface-variant mt-1">
                Keep your member contact details up to date.
              </p>
            </div>
            <button
              type="button"
              disabled={savingProfile}
              onClick={handleToggleEdit}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-[10px] bg-surface-container-high border border-outline text-on-surface font-display text-sm font-bold uppercase tracking-wider hover:border-primary hover:text-primary transition-colors self-start sm:self-auto disabled:opacity-50"
            >
              {savingProfile ? (
                <LoadingIndicator label="Saving..." />
              ) : (
                <>
                  {editing ? (
                    <Check className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Pencil className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{editing ? 'Save Profile' : 'Edit Profile'}</span>
                </>
              )}
            </button>
          </div>

          {profileFeedback && (
            <div
              role="status"
              className="rounded-[10px] border border-success/40 bg-success-container/40 px-4 py-3 text-xs text-on-success-container"
            >
              {profileFeedback}
            </div>
          )}

          {profileErrorBanner && (
            <div
              role="alert"
              className="rounded-[10px] border border-error/40 bg-error-container/40 px-4 py-3 text-xs text-on-error-container"
            >
              {profileErrorBanner}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="prof-name" className="font-label text-xs font-semibold text-on-surface-variant">
                Full Name
              </label>
              <input
                id="prof-name"
                type="text"
                disabled={!editing}
                value={profile.fullName}
                onChange={(e) => {
                  setProfile((p) => ({ ...p, fullName: e.target.value }));
                  if (profileErrors.fullName) setProfileErrors((er) => ({ ...er, fullName: '' }));
                }}
                className="w-full rounded-[10px] bg-surface-container-low border border-outline-variant px-4 py-3 text-sm text-on-surface focus:border-primary focus:outline-none disabled:opacity-70"
              />
              {profileErrors.fullName && (
                <span role="alert" className="text-xs text-on-error-container">
                  {profileErrors.fullName}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="prof-email" className="font-label text-xs font-semibold text-on-surface-variant">
                Email Address
              </label>
              <input
                id="prof-email"
                type="email"
                disabled={!editing}
                value={profile.email}
                onChange={(e) => {
                  setProfile((p) => ({ ...p, email: e.target.value }));
                  if (profileErrors.email) setProfileErrors((er) => ({ ...er, email: '' }));
                }}
                className="w-full rounded-[10px] bg-surface-container-low border border-outline-variant px-4 py-3 text-sm text-on-surface focus:border-primary focus:outline-none disabled:opacity-70"
              />
              {profileErrors.email && (
                <span role="alert" className="text-xs text-on-error-container">
                  {profileErrors.email}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label htmlFor="prof-phone" className="font-label text-xs font-semibold text-on-surface-variant">
                Phone Number
              </label>
              <input
                id="prof-phone"
                type="tel"
                disabled={!editing}
                value={profile.phone}
                onChange={(e) => {
                  setProfile((p) => ({ ...p, phone: e.target.value }));
                  if (profileErrors.phone) setProfileErrors((er) => ({ ...er, phone: '' }));
                }}
                className="w-full rounded-[10px] bg-surface-container-low border border-outline-variant px-4 py-3 text-sm text-on-surface focus:border-primary focus:outline-none disabled:opacity-70"
              />
              {profileErrors.phone && (
                <span role="alert" className="text-xs text-on-error-container">
                  {profileErrors.phone}
                </span>
              )}
            </div>
          </div>
        </section>

        <section className="bg-surface-container border border-outline-variant rounded-2xl p-6 md:p-8 flex flex-col gap-6">
          <div className="border-b border-outline-variant pb-4">
            <h2 className="font-display text-xl font-semibold uppercase text-on-surface">
              Change Password
            </h2>
            <p className="text-xs text-on-surface-variant mt-1">
              Use a strong password with at least 8 characters.
            </p>
          </div>

          {pwFeedback && (
            <div
              role="status"
              className="rounded-[10px] border border-success/40 bg-success-container/40 px-4 py-3 text-xs text-on-success-container"
            >
              {pwFeedback}
            </div>
          )}

          {pwErrorBanner && (
            <div
              role="alert"
              className="rounded-[10px] border border-error/40 bg-error-container/40 px-4 py-3 text-xs text-on-error-container"
            >
              {pwErrorBanner}
            </div>
          )}

          <form
            onSubmit={handlePasswordSubmit}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start"
            noValidate
          >
            <FormInput
              id="current-password"
              label="Current Password"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              value={passwords.currentPassword}
              onChange={(e) => {
                setPasswords((p) => ({ ...p, currentPassword: e.target.value }));
                if (pwErrors.currentPassword) setPwErrors((er) => ({ ...er, currentPassword: '' }));
              }}
              error={pwErrors.currentPassword}
            />

            <FormInput
              id="new-password"
              label="New Password"
              type="password"
              placeholder="Min 8 characters"
              autoComplete="new-password"
              value={passwords.newPassword}
              onChange={(e) => {
                setPasswords((p) => ({ ...p, newPassword: e.target.value }));
                if (pwErrors.newPassword) setPwErrors((er) => ({ ...er, newPassword: '' }));
              }}
              error={pwErrors.newPassword}
            />

            <div className="md:pt-[22px]">
              <PrimaryButton type="submit" fullWidth disabled={savingPassword}>
                {savingPassword ? <LoadingIndicator label="Updating..." /> : 'Update Password'}
              </PrimaryButton>
            </div>
          </form>
        </section>
      </div>
    </UserDashboardLayout>
  );
}
