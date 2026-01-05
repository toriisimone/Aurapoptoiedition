import prisma from '../config/database';
import { OrderStatus } from '@prisma/client';

export const getDashboardStats = async () => {
  const [
    totalUsers,
    totalProducts,
    totalOrders,
    totalRevenue,
    recentOrders,
    lowStockProducts,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.product.count(),
    prisma.order.count(),
    prisma.order.aggregate({
      _sum: {
        total: true,
      },
      where: {
        status: {
          not: OrderStatus.CANCELLED,
        },
      },
    }),
    prisma.order.findMany({
      take: 10,
      include: {
        user: {
          select: {
            email: true,
            firstName: true,
            lastName: true,
          },
        },
        items: {
          include: {
            product: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    }),
    prisma.product.findMany({
      where: {
        stock: {
          lte: 10,
        },
      },
      take: 10,
      orderBy: { stock: 'asc' },
    }),
  ]);

  return {
    stats: {
      totalUsers,
      totalProducts,
      totalOrders,
      totalRevenue: totalRevenue._sum.total || 0,
    },
    recentOrders,
    lowStockProducts,
  };
};
