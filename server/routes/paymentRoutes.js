import { Router } from 'express';
import {
  createOrder,
  verifyPayment,
  getPaymentStatus,
  getMyPayments,
} from '../controllers/paymentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/create-order', protect, createOrder);
router.post('/verify', protect, verifyPayment);
router.get('/status/:orderId', protect, getPaymentStatus);
router.get('/me', protect, getMyPayments);

export default router;
