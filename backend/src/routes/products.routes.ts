import { Router } from 'express';
import { body } from 'express-validator';
import {
  getProductsController,
  getProductByIdController,
  createProductController,
  updateProductController,
  deleteProductController,
} from '../controllers/products.controller';
import { verifyToken, requireAdmin } from '../middleware/auth';
import { validateRequest } from '../middleware/validateRequest';

const router = Router();

router.get('/', getProductsController);
router.get('/:id', getProductByIdController);

router.post(
  '/',
  verifyToken,
  requireAdmin,
  validateRequest([
    body('name').notEmpty().trim(),
    body('price').isFloat({ min: 0 }),
    body('categoryId').notEmpty(),
    body('images').isArray(),
    body('stock').isInt({ min: 0 }),
  ]),
  createProductController
);

router.put(
  '/:id',
  verifyToken,
  requireAdmin,
  updateProductController
);

router.delete('/:id', verifyToken, requireAdmin, deleteProductController);

export default router;
