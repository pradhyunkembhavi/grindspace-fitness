import rateLimit from 'express-rate-limit';

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts. Please try again in 15 minutes.',
  },
});

export const passwordResetRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    console.warn('[RateLimit] Password reset request limit reached:', {
      path: req.originalUrl,
    });
    res.status(429).json({
      success: false,
      message: 'Too many password reset requests. Please try again in 15 minutes.',
    });
  },
});

export const passwordResetConfirmRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    console.warn('[RateLimit] Password reset confirmation limit reached:', {
      path: req.originalUrl,
    });
    res.status(429).json({
      success: false,
      message: 'Too many password reset attempts. Please try again in 15 minutes.',
    });
  },
});
