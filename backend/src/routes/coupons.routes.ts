import { Router } from 'express';
import { body } from 'express-validator';
import {
  getCouponsController,
  getCouponByIdController,
  createCouponController,
  updateCouponController,
  deleteCouponController,
  validateCouponController,
} from '../controllers/coupons.controller';
import { verifyToken, requireAdmin } from '../middleware/auth';
import { validateRequest } from '../middleware/validateRequest';

const router = Router();

router.get('/', getCouponsController);
router.get('/:id', getCouponByIdController);

router.post(
  '/validate',
  validateRequest([
    body('code').notEmpty(),
    body('cartTotal').isFloat({ min: 0 }),
  ]),
  validateCouponController
);

router.post(
  '/',
  verifyToken,
  requireAdmin,
  validateRequest([
    body('code').notEmpty().trim(),
    body('type').isIn(['PERCENTAGE', 'FIXED', 'BOGO']),
    body('value').isFloat({ min: 0 }),
  ]),
  createCouponController
);

router.put('/:id', verifyToken, requireAdmin, updateCouponController);

router.delete('/:id', verifyToken, requireAdmin, deleteCouponController);

export default router;
