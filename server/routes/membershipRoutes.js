import { Router } from 'express';
import { getMyMemberships } from '../controllers/membershipController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/me', protect, getMyMemberships);

export default router;
