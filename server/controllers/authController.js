import {
  registerUser,
  authenticateUser,
  requestPasswordReset,
  resetPasswordWithToken,
} from '../services/authService.js';
import User from '../models/User.js';
import {
  AUTH_COOKIE_NAME,
  signAuthToken,
  verifyAuthToken,
  getAuthCookieOptions,
  getClearCookieOptions,
} from '../utils/jwt.js';
import { isDatabaseConnected } from '../config/db.js';

export const register = async (req, res, next) => {
  try {
    const user = await registerUser(req.body);
    const token = signAuthToken(user);

    res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());

    res.status(201).json({
      success: true,
      message: 'Account created successfully.',
      user: user.toSafeJSON(),
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const user = await authenticateUser(req.body);
    const token = signAuthToken(user);

    res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());

    res.status(200).json({
      success: true,
      message: 'Logged in successfully.',
      user: user.toSafeJSON(),
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    const token = req.cookies?.[AUTH_COOKIE_NAME];

    if (token && isDatabaseConnected()) {
      try {
        const decoded = verifyAuthToken(token);
        await User.findByIdAndUpdate(decoded.sub, { $inc: { tokenVersion: 1 } });
      } catch {
        // Ignore invalid/expired token during logout; cookie is still cleared.
      }
    }

    res.clearCookie(AUTH_COOKIE_NAME, getClearCookieOptions());

    res.status(200).json({
      success: true,
      message: 'Logged out successfully.',
    });
  } catch (error) {
    next(error);
  }
};

export const getMe = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      user: req.user.toSafeJSON(),
    });
  } catch (error) {
    next(error);
  }
};

export const forgotPassword = async (req, res, next) => {
  try {
    await requestPasswordReset(req.body?.email);

    res.status(200).json({
      success: true,
      message:
        'If an active account exists for this email, a password reset link has been sent.',
    });
  } catch (error) {
    next(error);
  }
};

export const resetPassword = async (req, res, next) => {
  try {
    await resetPasswordWithToken(req.body || {});

    res.status(200).json({
      success: true,
      message: 'Password reset successful. Please log in with your new password.',
    });
  } catch (error) {
    next(error);
  }
};
