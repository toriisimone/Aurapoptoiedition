import { Router } from 'express';
import { body } from 'express-validator';
import {
  getWishlistController,
  addToWishlistController,
  removeFromWishlistController,
} from '../controllers/wishlist.controller';
import { verifyToken } from '../middleware/auth';
import { validateRequest } from '../middleware/validateRequest';

const router = Router();

router.get('/', verifyToken, getWishlistController);

router.post(
  '/items',
  verifyToken,
  validateRequest([body('productId').notEmpty()]),
  addToWishlistController
);

router.delete('/items/:id', verifyToken, removeFromWishlistController);

export default router;
