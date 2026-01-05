import { Request, Response } from 'express';
import { getDashboardStats } from '../services/admin.service';

export const getDashboardStatsController = async (
  req: Request,
  res: Response
) => {
  try {
    const stats = await getDashboardStats();
    res.json(stats);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
