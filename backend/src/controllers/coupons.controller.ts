import { Request, Response } from 'express';
import {
  getCoupons,
  getCouponById,
  createCoupon,
  updateCoupon,
  deleteCoupon,
  validateCoupon,
} from '../services/coupons.service';

export const getCouponsController = async (req: Request, res: Response) => {
  try {
    const activeOnly = req.query.activeOnly !== 'false';
    const coupons = await getCoupons(activeOnly);
    res.json(coupons);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getCouponByIdController = async (
  req: Request,
  res: Response
) => {
  try {
    const coupon = await getCouponById(req.params.id);
    res.json(coupon);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
};

export const createCouponController = async (req: Request, res: Response) => {
  try {
    const coupon = await createCoupon({
      ...req.body,
      expiresAt: req.body.expiresAt
        ? new Date(req.body.expiresAt)
        : undefined,
    });
    res.status(201).json(coupon);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const updateCouponController = async (req: Request, res: Response) => {
  try {
    const coupon = await updateCoupon(req.params.id, {
      ...req.body,
      expiresAt: req.body.expiresAt
        ? new Date(req.body.expiresAt)
        : undefined,
    });
    res.json(coupon);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const deleteCouponController = async (req: Request, res: Response) => {
  try {
    await deleteCoupon(req.params.id);
    res.json({ message: 'Coupon deleted successfully' });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const validateCouponController = async (
  req: Request,
  res: Response
) => {
  try {
    const result = await validateCoupon(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
