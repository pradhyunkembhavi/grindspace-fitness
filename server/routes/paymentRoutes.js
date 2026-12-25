import { Router } from 'express';
import { getMyPayments } from '../controllers/paymentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/me', protect, getMyPayments);

export default router;
