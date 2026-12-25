import { Router } from 'express';
import {
  getDashboardStats,
  getUsers,
  getMemberships,
  getPayments,
  updateUserStatus,
} from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect, adminOnly);

router.get('/dashboard', getDashboardStats);
router.get('/users', getUsers);
router.get('/memberships', getMemberships);
router.get('/payments', getPayments);
router.patch('/users/:id/status', updateUserStatus);

export default router;
