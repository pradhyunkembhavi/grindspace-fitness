import { Router } from 'express';
import { updateProfile, changePassword } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.put('/me', protect, updateProfile);
router.put('/change-password', protect, changePassword);

export default router;
