import { Router } from 'express';
import {
  getDashboardStats,
  getUsers,
  getMemberships,
  getPayments,
  updateUserStatus,
  getAdminPlans,
  updateAdminPlan,
  exportAdminCsv,
  getAdminActivityLogs,
} from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect, adminOnly);

router.get('/dashboard', getDashboardStats);
router.get('/users', getUsers);
router.patch('/users/:id/status', updateUserStatus);
router.get('/memberships', getMemberships);
router.get('/payments', getPayments);
router.get('/plans', getAdminPlans);
router.patch('/plans/:id', updateAdminPlan);
router.get('/export/:type', exportAdminCsv);
router.get('/activity-logs', getAdminActivityLogs);

export default router;
