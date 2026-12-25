import AppError from '../utils/AppError.js';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

export const getAllowedOrigins = () => {
  const raw = process.env.CLIENT_URL || 'http://localhost:5173';
  const origins = raw
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  if (process.env.NODE_ENV !== 'production') {
    if (!origins.includes('http://localhost:5173')) origins.push('http://localhost:5173');
    if (!origins.includes('http://127.0.0.1:5173')) origins.push('http://127.0.0.1:5173');
  }

  return origins;
};

/**
 * Verifies request origin and custom header for cookie-authenticated mutations.
 */
export const verifyOrigin = (req, _res, next) => {
  if (SAFE_METHODS.has(req.method)) {
    return next();
  }

  const allowedOrigins = getAllowedOrigins();
  const origin = req.headers.origin;

  if (origin && !allowedOrigins.includes(origin)) {
    return next(new AppError('Cross-origin request blocked.', 403));
  }

  if (process.env.NODE_ENV === 'production') {
    if (!origin) {
      return next(new AppError('Origin header is required for state-changing requests.', 403));
    }
    if (req.headers['x-requested-with'] !== 'XMLHttpRequest') {
      return next(new AppError('Missing required CSRF header.', 403));
    }
  }

  return next();
};
