import prisma from '../config/database';
import { CouponType } from '@prisma/client';

export interface CreateCouponData {
  code: string;
  type: CouponType;
  value: number;
  minPurchase?: number;
  maxDiscount?: number;
  categoryId?: string;
  expiresAt?: Date;
  active?: boolean;
}

export interface ValidateCouponData {
  code: string;
  cartTotal: number;
  categoryIds?: string[];
}

export const getCoupons = async (activeOnly: boolean = true) => {
  const where: any = {};

  if (activeOnly) {
    where.active = true;
    where.OR = [
      { expiresAt: null },
      { expiresAt: { gt: new Date() } },
    ];
  }

  return prisma.coupon.findMany({
    where,
    include: {
      category: true,
    },
    orderBy: { createdAt: 'desc' },
  });
};

export const getCouponById = async (id: string) => {
  const coupon = await prisma.coupon.findUnique({
    where: { id },
    include: {
      category: true,
    },
  });

  if (!coupon) {
    throw new Error('Coupon not found');
  }

  return coupon;
};

export const getCouponByCode = async (code: string) => {
  const coupon = await prisma.coupon.findUnique({
    where: { code },
    include: {
      category: true,
    },
  });

  return coupon;
};

export const createCoupon = async (data: CreateCouponData) => {
  const existingCoupon = await prisma.coupon.findUnique({
    where: { code: data.code },
  });

  if (existingCoupon) {
    throw new Error('Coupon code already exists');
  }

  const coupon = await prisma.coupon.create({
    data,
    include: {
      category: true,
    },
  });

  return coupon;
};

export const updateCoupon = async (
  id: string,
  data: Partial<CreateCouponData>
) => {
  const coupon = await prisma.coupon.update({
    where: { id },
    data,
    include: {
      category: true,
    },
  });

  return coupon;
};

export const deleteCoupon = async (id: string) => {
  await prisma.coupon.delete({
    where: { id },
  });
};

export const validateCoupon = async (data: ValidateCouponData) => {
  const coupon = await getCouponByCode(data.code);

  if (!coupon) {
    throw new Error('Invalid coupon code');
  }

  if (!coupon.active) {
    throw new Error('Coupon is not active');
  }

  if (coupon.expiresAt && coupon.expiresAt < new Date()) {
    throw new Error('Coupon has expired');
  }

  if (coupon.minPurchase && data.cartTotal < coupon.minPurchase) {
    throw new Error(
      `Minimum purchase of $${coupon.minPurchase} required`
    );
  }

  if (coupon.categoryId && data.categoryIds) {
    if (!data.categoryIds.includes(coupon.categoryId)) {
      throw new Error('Coupon is not valid for this category');
    }
  }

  let discount = 0;

  if (coupon.type === CouponType.PERCENTAGE) {
    discount = (data.cartTotal * coupon.value) / 100;
    if (coupon.maxDiscount) {
      discount = Math.min(discount, coupon.maxDiscount);
    }
  } else if (coupon.type === CouponType.FIXED) {
    discount = coupon.value;
  }

  return {
    valid: true,
    discount,
    coupon,
  };
};
