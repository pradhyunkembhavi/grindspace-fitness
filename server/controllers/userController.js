import bcrypt from 'bcrypt';
import User from '../models/User.js';
import AppError from '../utils/AppError.js';
import { AUTH_COOKIE_NAME, signAuthToken, getAuthCookieOptions } from '../utils/jwt.js';

const SALT_ROUNDS = 12;

export const updateProfile = async (req, res, next) => {
  try {
    const { fullName, email, phone } = req.body;

    if (!fullName?.trim() || !email?.trim() || !phone?.trim()) {
      return next(new AppError('Full name, email, and phone are required.', 400));
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (normalizedEmail !== req.user.email) {
      const existing = await User.findOne({ email: normalizedEmail });
      if (existing) {
        return next(new AppError('This email address is already in use.', 409));
      }
      req.user.email = normalizedEmail;
    }

    req.user.fullName = fullName.trim();
    req.user.phone = phone.trim();
    await req.user.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      user: req.user.toSafeJSON(),
    });
  } catch (error) {
    next(error);
  }
};

export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return next(new AppError('Current password and new password are required.', 400));
    }

    if (newPassword.length < 8) {
      return next(new AppError('New password must be at least 8 characters long.', 400));
    }

    const user = await User.findById(req.user._id).select('+passwordHash');
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return next(new AppError('Current password is incorrect.', 401));
    }

    user.passwordHash = await bcrypt.hash(newPassword, SALT_ROUNDS);
    user.tokenVersion += 1;
    await user.save();

    const token = signAuthToken(user);
    res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());

    res.status(200).json({
      success: true,
      message: 'Password updated successfully.',
    });
  } catch (error) {
    next(error);
  }
};
