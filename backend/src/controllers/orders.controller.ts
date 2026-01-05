import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import {
  getOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
} from '../services/orders.service';
import { OrderStatus } from '@prisma/client';

export const getOrdersController = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?.role === 'ADMIN' ? undefined : req.user?.userId;
    const filters = {
      status: req.query.status as OrderStatus,
      page: req.query.page ? parseInt(req.query.page as string) : undefined,
      limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
    };

    const result = await getOrders(userId, filters);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getOrderByIdController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = req.user?.role === 'ADMIN' ? undefined : req.user?.userId;
    const order = await getOrderById(req.params.id, userId);
    res.json(order);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
};

export const createOrderController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const order = await createOrder({
      userId: req.user.userId,
      items: req.body.items,
      shippingAddress: req.body.shippingAddress,
      couponCode: req.body.couponCode,
    });

    res.status(201).json(order);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const updateOrderStatusController = async (
  req: Request,
  res: Response
) => {
  try {
    const order = await updateOrderStatus(
      req.params.id,
      req.body.status as OrderStatus
    );
    res.json(order);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
