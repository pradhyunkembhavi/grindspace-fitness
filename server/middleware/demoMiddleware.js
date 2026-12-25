import AppError from '../utils/AppError.js';

const getDemoTestEmails = () => {
  const raw = process.env.DEMO_TEST_EMAILS || '';
  return raw
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
};

/**
 * Restricts demo payment simulation to authorized test accounts only
 * (ADMIN role, User.isDemoTester === true, or listed in DEMO_TEST_EMAILS).
 */
export const requireDemoTester = (req, _res, next) => {
  const user = req.user;
  if (!user) {
    return next(new AppError('Authentication required.', 401));
  }

  const allowedEmails = getDemoTestEmails();
  const isAuthorized =
    user.role === 'ADMIN' ||
    user.isDemoTester === true ||
    allowedEmails.includes(user.email.toLowerCase());

  if (!isAuthorized) {
    return next(
      new AppError(
        'Demo payment simulation is restricted to authorized test accounts.',
        403
      )
    );
  }

  return next();
};
