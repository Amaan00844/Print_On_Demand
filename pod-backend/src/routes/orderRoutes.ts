import { Router } from 'express';
import { addOrderItems, getOrderById, getMyOrders, updateOrderToPaid, updateOrderToDelivered } from '../controllers/orderController';
import { protect } from '../middleware/auth';

const router = Router();

router.route('/')
  .post(protect, addOrderItems);

router.route('/myorders')
  .get(protect, getMyOrders);

router.route('/:id')
  .get(protect, getOrderById);

router.route('/:id/pay')
  .put(protect, updateOrderToPaid);

router.route('/:id/deliver')
  .put(protect, updateOrderToDelivered);

export default router;
