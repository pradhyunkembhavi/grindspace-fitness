import { Router } from 'express';
import { getPlans } from '../controllers/planController.js';
import { requireDatabase } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', requireDatabase, getPlans);

export default router;
