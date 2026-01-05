import { Router } from 'express';
import { body } from 'express-validator';
import {
  registerController,
  loginController,
  refreshTokenController,
  logoutController,
} from '../controllers/auth.controller';
import { verifyToken } from '../middleware/auth';
import { validateRequest } from '../middleware/validateRequest';

const router = Router();

router.post(
  '/register',
  validateRequest([
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 }),
    body('firstName').optional().trim(),
    body('lastName').optional().trim(),
  ]),
  registerController
);

router.post(
  '/login',
  validateRequest([
    body('email').isEmail().normalizeEmail(),
    body('password').notEmpty(),
  ]),
  loginController
);

router.post(
  '/refresh',
  validateRequest([body('refreshToken').notEmpty()]),
  refreshTokenController
);

router.post('/logout', verifyToken, logoutController);

export default router;
