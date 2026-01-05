import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
} from '../services/cart.service';

export const getCartController = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const cart = await getCart(req.user.userId);
    res.json(cart);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const addToCartController = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const item = await addToCart(
      req.user.userId,
      req.body.productId,
      req.body.variantId || null,
      req.body.quantity || 1
    );
    res.status(201).json(item);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const updateCartItemController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const item = await updateCartItem(
      req.params.id,
      req.user.userId,
      req.body.quantity
    );
    res.json(item);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const removeFromCartController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    await removeFromCart(req.params.id, req.user.userId);
    res.json({ message: 'Item removed from cart' });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const clearCartController = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    await clearCart(req.user.userId);
    res.json({ message: 'Cart cleared' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
