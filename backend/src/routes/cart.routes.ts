import { Router } from 'express';
import { body } from 'express-validator';
import {
  getCartController,
  addToCartController,
  updateCartItemController,
  removeFromCartController,
  clearCartController,
} from '../controllers/cart.controller';
import { verifyToken } from '../middleware/auth';
import { validateRequest } from '../middleware/validateRequest';

const router = Router();

router.get('/', verifyToken, getCartController);

router.post(
  '/items',
  verifyToken,
  validateRequest([
    body('productId').notEmpty(),
    body('quantity').optional().isInt({ min: 1 }),
  ]),
  addToCartController
);

router.put(
  '/items/:id',
  verifyToken,
  validateRequest([body('quantity').isInt({ min: 1 })]),
  updateCartItemController
);

router.delete('/items/:id', verifyToken, removeFromCartController);
router.delete('/', verifyToken, clearCartController);

export default router;
