import { Router } from 'express';
import { getStats, getAllOrders } from '../controllers/adminController';
import { protect, admin } from '../middleware/auth';

const router = Router();

router.get('/stats', protect, admin, getStats);
router.get('/orders', protect, admin, getAllOrders);

export default router;
