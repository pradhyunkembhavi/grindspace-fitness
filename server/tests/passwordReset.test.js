import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import bcrypt from 'bcrypt';
import User from '../models/User.js';
import {
  requestPasswordReset,
  resetPasswordWithToken,
} from '../services/authService.js';
import { isEmailConfigured, maskEmail } from '../services/emailService.js';

const sha256 = (val) => crypto.createHash('sha256').update(val).digest('hex');

test('isEmailConfigured returns false when RESEND_API_KEY or EMAIL_FROM is missing', () => {
  const prevKey = process.env.RESEND_API_KEY;
  const prevFrom = process.env.EMAIL_FROM;
  delete process.env.RESEND_API_KEY;
  delete process.env.EMAIL_FROM;

  assert.equal(isEmailConfigured(), false);

  if (prevKey !== undefined) process.env.RESEND_API_KEY = prevKey;
  if (prevFrom !== undefined) process.env.EMAIL_FROM = prevFrom;
});

test('maskEmail masks personal email addresses for safe server logs', () => {
  assert.equal(maskEmail('pradhyun@example.com'), 'pr***@example.com');
  assert.equal(maskEmail('a@domain.in'), 'a***@domain.in');
  assert.equal(maskEmail('invalid'), '***');
});

test('requestPasswordReset rejects with 503 when Resend is not configured', async () => {
  const prevKey = process.env.RESEND_API_KEY;
  delete process.env.RESEND_API_KEY;

  await assert.rejects(
    () => requestPasswordReset('member@grindspace.example'),
    (err) => err.statusCode === 503
  );

  if (prevKey !== undefined) process.env.RESEND_API_KEY = prevKey;
});

test('resetPasswordWithToken validates valid, reused, invalid, and expired tokens', async () => {
  const rawToken = crypto.randomBytes(32).toString('hex');
  const tokenHash = sha256(rawToken);
  const initialHash = await bcrypt.hash('OldPass#2026', 10);

  const mockUser = {
    _id: 'usr_test_1',
    passwordHash: initialHash,
    accountStatus: 'ACTIVE',
    tokenVersion: 2,
    resetPasswordTokenHash: tokenHash,
    resetPasswordExpiresAt: new Date(Date.now() + 15 * 60 * 1000),
    async save() {
      return this;
    },
  };

  const originalFindOne = User.findOne;
  User.findOne = (query) => ({
    select: async () => {
      const matchesHash = query.resetPasswordTokenHash === mockUser.resetPasswordTokenHash;
      const notExpired =
        mockUser.resetPasswordExpiresAt &&
        mockUser.resetPasswordExpiresAt.getTime() > Date.now();
      return matchesHash && notExpired ? mockUser : null;
    },
  });

  try {
    // 1. Invalid token -> 400
    await assert.rejects(
      () =>
        resetPasswordWithToken({
          token: 'invalid_token_value',
          password: 'NewPass#2026',
          confirmPassword: 'NewPass#2026',
        }),
      (err) => err.statusCode === 400
    );

    // 2. Valid token -> updates password, clears token (single-use), increments tokenVersion
    await resetPasswordWithToken({
      token: rawToken,
      password: 'NewPass#2026',
      confirmPassword: 'NewPass#2026',
    });

    assert.equal(await bcrypt.compare('NewPass#2026', mockUser.passwordHash), true);
    assert.equal(mockUser.resetPasswordTokenHash, null);
    assert.equal(mockUser.resetPasswordExpiresAt, null);
    assert.equal(mockUser.tokenVersion, 3);

    // 3. Reused token -> 400
    await assert.rejects(
      () =>
        resetPasswordWithToken({
          token: rawToken,
          password: 'AnotherPass#2026',
          confirmPassword: 'AnotherPass#2026',
        }),
      (err) => err.statusCode === 400
    );

    // 4. Expired token -> 400
    const expiredRaw = crypto.randomBytes(32).toString('hex');
    mockUser.resetPasswordTokenHash = sha256(expiredRaw);
    mockUser.resetPasswordExpiresAt = new Date(Date.now() - 1000);
    await assert.rejects(
      () =>
        resetPasswordWithToken({
          token: expiredRaw,
          password: 'AnotherPass#2026',
          confirmPassword: 'AnotherPass#2026',
        }),
      (err) => err.statusCode === 400
    );
  } finally {
    User.findOne = originalFindOne;
  }
});
