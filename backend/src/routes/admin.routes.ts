import { Router } from 'express';
import { getDashboardStatsController } from '../controllers/admin.controller';
import { verifyToken, requireAdmin } from '../middleware/auth';

const router = Router();

router.get('/stats', verifyToken, requireAdmin, getDashboardStatsController);

export default router;
