import crypto from 'crypto';
import bcrypt from 'bcrypt';
import User from '../models/User.js';
import AppError from '../utils/AppError.js';
import {
  isEmailConfigured,
  maskEmail,
  sendPasswordResetEmail,
} from './emailService.js';

const SALT_ROUNDS = 12;
const RESET_TOKEN_TTL_MS = 15 * 60 * 1000; // 15 minutes

const hashResetToken = (rawToken) =>
  crypto.createHash('sha256').update(rawToken).digest('hex');

const getFrontendBaseUrl = () => {
  const raw = process.env.CLIENT_URL || 'http://localhost:5173';
  return raw.split(',')[0].trim().replace(/\/+$/, '');
};

export const registerUser = async ({
  fullName,
  email,
  phone,
  password,
  confirmPassword,
}) => {
  if (!fullName || !email || !phone || !password || !confirmPassword) {
    throw new AppError(
      'fullName, email, phone, password, and confirmPassword are required.',
      400
    );
  }

  if (password.length < 8) {
    throw new AppError('Password must be at least 8 characters long.', 400);
  }

  if (password !== confirmPassword) {
    throw new AppError('Password and confirmPassword do not match.', 400);
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    throw new AppError('An account with this email already exists.', 409);
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  // Public registration is strictly limited to USER role.
  const user = await User.create({
    fullName: fullName.trim(),
    email: normalizedEmail,
    phone: phone.trim(),
    passwordHash,
    role: 'USER',
    accountStatus: 'ACTIVE',
  });

  return user;
};

export const authenticateUser = async ({ email, password }) => {
  if (!email || !password) {
    throw new AppError('Email and password are required.', 400);
  }

  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail }).select('+passwordHash');

  if (!user) {
    throw new AppError('Invalid email or password.', 401);
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new AppError('Invalid email or password.', 401);
  }

  if (user.accountStatus === 'SUSPENDED') {
    throw new AppError('Your account has been suspended. Please contact support.', 403);
  }

  return user;
};

export const requestPasswordReset = async (email) => {
  if (!isEmailConfigured()) {
    console.warn('[PasswordReset] Request rejected: Resend environment variables not configured.');
    throw new AppError(
      'Email delivery is not configured on the server. Password reset emails cannot be sent yet.',
      503
    );
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    throw new AppError('Please provide a valid registered email address.', 400);
  }

  const normalizedEmail = email.trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });

  // Prevent email enumeration: silently succeed for unknown or suspended accounts.
  if (!user || user.accountStatus === 'SUSPENDED') {
    console.info('[PasswordReset] Request skipped (no active user):', {
      to: maskEmail(normalizedEmail),
      reason: !user ? 'user_not_found' : 'account_suspended',
    });
    return;
  }

  const rawToken = crypto.randomBytes(32).toString('hex');
  user.resetPasswordTokenHash = hashResetToken(rawToken);
  user.resetPasswordExpiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MS);
  await user.save();

  console.info('[PasswordReset] Token generated, dispatching email:', {
    userId: String(user._id),
    to: maskEmail(user.email),
  });

  const resetUrl = `${getFrontendBaseUrl()}/reset-password?token=${rawToken}`;
  await sendPasswordResetEmail({
    toEmail: user.email,
    fullName: user.fullName,
    resetUrl,
  });
};

export const resetPasswordWithToken = async ({
  token,
  password,
  confirmPassword,
}) => {
  if (!token || !String(token).trim()) {
    throw new AppError('Password reset token is required.', 400);
  }

  if (!password || password.length < 8) {
    throw new AppError('Password must be at least 8 characters long.', 400);
  }

  if (password !== confirmPassword) {
    throw new AppError('Password and confirmPassword do not match.', 400);
  }

  const tokenHash = hashResetToken(String(token).trim());

  const user = await User.findOne({
    resetPasswordTokenHash: tokenHash,
    resetPasswordExpiresAt: { $gt: new Date() },
  }).select('+passwordHash +resetPasswordTokenHash +resetPasswordExpiresAt');

  if (!user) {
    throw new AppError('Password reset link is invalid or has expired.', 400);
  }

  if (user.accountStatus === 'SUSPENDED') {
    user.resetPasswordTokenHash = null;
    user.resetPasswordExpiresAt = null;
    await user.save();
    throw new AppError('Your account has been suspended. Please contact support.', 403);
  }

  user.passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  user.resetPasswordTokenHash = null;
  user.resetPasswordExpiresAt = null;
  user.tokenVersion += 1; // Invalidate all existing JWT sessions
  await user.save();
};
