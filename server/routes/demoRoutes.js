import { Router } from 'express';
import {
  simulateDemoPayment,
  getDemoPaymentStatus,
  getMyDemoMemberships,
  getMyDemoPayments,
} from '../controllers/demoController.js';
import { protect } from '../middleware/authMiddleware.js';
import { requireDemoTester } from '../middleware/demoMiddleware.js';

const router = Router();

router.post('/payments/simulate', protect, requireDemoTester, simulateDemoPayment);
router.get('/payments/status/:orderId', protect, getDemoPaymentStatus);
router.get('/payments/me', protect, getMyDemoPayments);
router.get('/memberships/me', protect, getMyDemoMemberships);

export default router;
