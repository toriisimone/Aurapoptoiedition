import { Router } from 'express';
import {
  getUsersController,
  getUserByIdController,
  getCurrentUserController,
  updateUserController,
  deleteUserController,
} from '../controllers/users.controller';
import { verifyToken, requireAdmin } from '../middleware/auth';

const router = Router();

router.get('/', verifyToken, requireAdmin, getUsersController);
router.get('/me', verifyToken, getCurrentUserController);
router.get('/:id', verifyToken, requireAdmin, getUserByIdController);

router.put('/me', verifyToken, updateUserController);
router.put('/:id', verifyToken, requireAdmin, updateUserController);

router.delete('/:id', verifyToken, requireAdmin, deleteUserController);

export default router;
