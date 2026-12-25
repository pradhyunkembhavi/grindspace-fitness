import { Router } from 'express';
import {
  register,
  login,
  logout,
  getMe,
  forgotPassword,
} from '../controllers/authController.js';
import { protect, requireDatabase } from '../middleware/authMiddleware.js';
import { authRateLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.post('/register', authRateLimiter, requireDatabase, register);
router.post('/login', authRateLimiter, requireDatabase, login);
router.post('/logout', logout);
router.post('/forgot-password', authRateLimiter, forgotPassword);
router.get('/me', protect, getMe);

export default router;
