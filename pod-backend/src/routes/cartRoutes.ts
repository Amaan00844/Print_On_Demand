import { Router } from 'express';
import { getCart, addToCart, removeFromCart, updateCartItem } from '../controllers/cartController';
import { protect } from '../middleware/auth';

const router = Router();

router.route('/')
  .get(protect, getCart)
  .post(protect, addToCart);

router.route('/:itemId')
  .patch(protect, updateCartItem)
  .delete(protect, removeFromCart);

export default router;
