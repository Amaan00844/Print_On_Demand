import { Router } from 'express';
import { saveDesign, getUserDesigns, getDesignById } from '../controllers/designController';
import { protect } from '../middleware/auth';

const router = Router();

router.route('/')
  .post(protect, saveDesign)
  .get(protect, getUserDesigns);

router.route('/:id')
  .get(protect, getDesignById);

export default router;
