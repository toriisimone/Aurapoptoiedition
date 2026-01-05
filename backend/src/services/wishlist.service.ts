import prisma from '../config/database';

export const getWishlist = async (userId: string) => {
  const wishlistItems = await prisma.wishlistItem.findMany({
    where: { userId },
    include: {
      product: {
        include: {
          category: true,
          variants: true,
        },
      },
    },
  });

  return wishlistItems;
};

export const addToWishlist = async (userId: string, productId: string) => {
  // Check if already in wishlist
  const existing = await prisma.wishlistItem.findUnique({
    where: {
      userId_productId: {
        userId,
        productId,
      },
    },
  });

  if (existing) {
    return existing;
  }

  return prisma.wishlistItem.create({
    data: {
      userId,
      productId,
    },
    include: {
      product: {
        include: {
          category: true,
          variants: true,
        },
      },
    },
  });
};

export const removeFromWishlist = async (
  userId: string,
  wishlistItemId: string
) => {
  const wishlistItem = await prisma.wishlistItem.findFirst({
    where: { id: wishlistItemId, userId },
  });

  if (!wishlistItem) {
    throw new Error('Wishlist item not found');
  }

  await prisma.wishlistItem.delete({ where: { id: wishlistItemId } });
};
