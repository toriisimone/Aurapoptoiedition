import prisma from '../config/database';

export const getCart = async (userId: string) => {
  const cartItems = await prisma.cartItem.findMany({
    where: { userId },
    include: {
      product: {
        include: {
          category: true,
          variants: true,
        },
      },
      variant: true,
    },
  });

  return cartItems;
};

export const addToCart = async (
  userId: string,
  productId: string,
  variantId: string | null,
  quantity: number
) => {
  // Check if item already exists in cart
  const existingItem = await prisma.cartItem.findUnique({
    where: {
      userId_productId_variantId: {
        userId,
        productId,
        variantId: variantId || '',
      },
    },
  });

  if (existingItem) {
    // Update quantity
    return prisma.cartItem.update({
      where: { id: existingItem.id },
      data: { quantity: existingItem.quantity + quantity },
      include: {
        product: {
          include: {
            category: true,
            variants: true,
          },
        },
        variant: true,
      },
    });
  }

  // Create new cart item
  return prisma.cartItem.create({
    data: {
      userId,
      productId,
      variantId: variantId || null,
      quantity,
    },
    include: {
      product: {
        include: {
          category: true,
          variants: true,
        },
      },
      variant: true,
    },
  });
};

export const updateCartItem = async (
  cartItemId: string,
  userId: string,
  quantity: number
) => {
  // Verify ownership
  const cartItem = await prisma.cartItem.findFirst({
    where: { id: cartItemId, userId },
  });

  if (!cartItem) {
    throw new Error('Cart item not found');
  }

  if (quantity <= 0) {
    await prisma.cartItem.delete({ where: { id: cartItemId } });
    return null;
  }

  return prisma.cartItem.update({
    where: { id: cartItemId },
    data: { quantity },
    include: {
      product: {
        include: {
          category: true,
          variants: true,
        },
      },
      variant: true,
    },
  });
};

export const removeFromCart = async (cartItemId: string, userId: string) => {
  const cartItem = await prisma.cartItem.findFirst({
    where: { id: cartItemId, userId },
  });

  if (!cartItem) {
    throw new Error('Cart item not found');
  }

  await prisma.cartItem.delete({ where: { id: cartItemId } });
};

export const clearCart = async (userId: string) => {
  await prisma.cartItem.deleteMany({ where: { userId } });
};
