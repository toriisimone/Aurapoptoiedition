import { Router } from 'express';
import { body } from 'express-validator';
import {
  getOrdersController,
  getOrderByIdController,
  createOrderController,
  updateOrderStatusController,
} from '../controllers/orders.controller';
import { verifyToken, requireAdmin } from '../middleware/auth';
import { validateRequest } from '../middleware/validateRequest';

const router = Router();

router.get('/', verifyToken, getOrdersController);
router.get('/:id', verifyToken, getOrderByIdController);

router.post(
  '/',
  verifyToken,
  validateRequest([
    body('items').isArray({ min: 1 }),
    body('items.*.productId').notEmpty(),
    body('items.*.quantity').isInt({ min: 1 }),
    body('items.*.price').isFloat({ min: 0 }),
    body('shippingAddress.street').notEmpty(),
    body('shippingAddress.city').notEmpty(),
    body('shippingAddress.state').notEmpty(),
    body('shippingAddress.zipCode').notEmpty(),
  ]),
  createOrderController
);

router.put(
  '/:id/status',
  verifyToken,
  requireAdmin,
  validateRequest([body('status').isIn(['PENDING', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED'])]),
  updateOrderStatusController
);

export default router;
