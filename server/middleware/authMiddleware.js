import User from '../models/User.js';
import AppError from '../utils/AppError.js';
import { AUTH_COOKIE_NAME, verifyAuthToken } from '../utils/jwt.js';
import { isDatabaseConnected } from '../config/db.js';

/**
 * Ensures MongoDB is connected before executing database-dependent handlers.
 */
export const requireDatabase = (_req, _res, next) => {
  if (!isDatabaseConnected()) {
    return next(
      new AppError('Database is not connected. Configure MONGODB_URI in server/.env.', 503)
    );
  }
  return next();
};

/**
 * Authenticates requests using the HTTP-only JWT cookie.
 */
export const protect = async (req, _res, next) => {
  try {
    if (!isDatabaseConnected()) {
      return next(
        new AppError('Database is not connected. Configure MONGODB_URI in server/.env.', 503)
      );
    }

    const token = req.cookies?.[AUTH_COOKIE_NAME];
    if (!token) {
      return next(new AppError('Authentication required. Please log in.', 401));
    }

    const decoded = verifyAuthToken(token);
    const user = await User.findById(decoded.sub);

    if (!user) {
      return next(new AppError('User account no longer exists.', 401));
    }

    if (user.accountStatus === 'SUSPENDED') {
      return next(new AppError('Your account has been suspended.', 403));
    }

    if (user.tokenVersion !== decoded.tokenVersion) {
      return next(new AppError('Session has been invalidated. Please log in again.', 401));
    }

    req.user = user;
    return next();
  } catch (error) {
    return next(error);
  }
};

/**
 * Restricts route access to authenticated ADMIN accounts.
 */
export const adminOnly = (req, _res, next) => {
  if (!req.user || req.user.role !== 'ADMIN') {
    return next(new AppError('Administrator access required.', 403));
  }
  return next();
};
