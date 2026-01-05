import prisma from '../config/database';
import { OrderStatus } from '@prisma/client';
import { validateCoupon } from './coupons.service';

export interface CreateOrderData {
  userId: string;
  items: Array<{
    productId: string;
    variantId?: string;
    quantity: number;
    price: number;
  }>;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  couponCode?: string;
}

export const getOrders = async (userId?: string, filters?: { status?: OrderStatus; page?: number; limit?: number }) => {
  const where: any = {};
  
  if (userId) {
    where.userId = userId;
  }

  if (filters?.status) {
    where.status = filters.status;
  }

  const page = filters?.page || 1;
  const limit = filters?.limit || 20;
  const skip = (page - 1) * limit;

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
        items: {
          include: {
            product: true,
            variant: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
    }),
    prisma.order.count({ where }),
  ]);

  return {
    orders,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getOrderById = async (id: string, userId?: string) => {
  const where: any = { id };
  
  if (userId) {
    where.userId = userId;
  }

  const order = await prisma.order.findFirst({
    where,
    include: {
      user: {
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
        },
      },
      items: {
        include: {
          product: true,
          variant: true,
        },
      },
    },
  });

  if (!order) {
    throw new Error('Order not found');
  }

  return order;
};

export const createOrder = async (data: CreateOrderData) => {
  // Calculate subtotal
  const subtotal = data.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Validate and apply coupon if provided
  let discount = 0;
  let couponCode = null;

  if (data.couponCode) {
    try {
      // Get category IDs from products
      const productIds = data.items.map((item) => item.productId);
      const products = await prisma.product.findMany({
        where: { id: { in: productIds } },
        select: { categoryId: true },
      });
      const categoryIds = products.map((p) => p.categoryId);
      
      const validation = await validateCoupon({
        code: data.couponCode,
        cartTotal: subtotal,
        categoryIds,
      });
      discount = validation.discount;
      couponCode = data.couponCode;
    } catch (error) {
      // Coupon validation failed, continue without coupon
    }
  }

  // Calculate shipping (simple flat rate for now)
  const shippingCost = subtotal > 75 ? 0 : 10;

  // Calculate total
  const total = subtotal - discount + shippingCost;

  // Check inventory and decrement stock
  for (const item of data.items) {
    if (item.variantId) {
      const variant = await prisma.productVariant.findUnique({
        where: { id: item.variantId },
      });

      if (!variant || variant.stock < item.quantity) {
        throw new Error(`Insufficient stock for variant ${item.variantId}`);
      }

      await prisma.productVariant.update({
        where: { id: item.variantId },
        data: { stock: { decrement: item.quantity } },
      });
    } else {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
      });

      if (!product || product.stock < item.quantity) {
        throw new Error(`Insufficient stock for product ${item.productId}`);
      }

      await prisma.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      });
    }
  }

  // Create order
  const order = await prisma.order.create({
    data: {
      userId: data.userId,
      subtotal,
      discount,
      shippingCost,
      total,
      couponCode,
      shippingAddress: data.shippingAddress as any,
      items: {
        create: data.items.map((item) => ({
          productId: item.productId,
          variantId: item.variantId,
          quantity: item.quantity,
          price: item.price,
        })),
      },
    },
    include: {
      items: {
        include: {
          product: true,
          variant: true,
        },
      },
    },
  });

  // Clear user's cart
  await prisma.cartItem.deleteMany({
    where: { userId: data.userId },
  });

  return order;
};

export const updateOrderStatus = async (id: string, status: OrderStatus) => {
  const order = await prisma.order.update({
    where: { id },
    data: { status },
    include: {
      items: {
        include: {
          product: true,
          variant: true,
        },
      },
    },
  });

  return order;
};
