import { Router } from 'express';
import { createProductReview } from '../controllers/reviewController';
import { protect } from '../middleware/auth';

const router = Router();

router.post('/:id/reviews', protect, createProductReview);

export default router;
