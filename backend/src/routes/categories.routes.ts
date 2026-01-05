import { Router } from 'express';
import { body } from 'express-validator';
import {
  getCategoriesController,
  getCategoryByIdController,
  createCategoryController,
  updateCategoryController,
  deleteCategoryController,
} from '../controllers/categories.controller';
import { verifyToken, requireAdmin } from '../middleware/auth';
import { validateRequest } from '../middleware/validateRequest';

const router = Router();

router.get('/', getCategoriesController);
router.get('/:id', getCategoryByIdController);

router.post(
  '/',
  verifyToken,
  requireAdmin,
  validateRequest([body('name').notEmpty().trim()]),
  createCategoryController
);

router.put('/:id', verifyToken, requireAdmin, updateCategoryController);

router.delete('/:id', verifyToken, requireAdmin, deleteCategoryController);

export default router;
