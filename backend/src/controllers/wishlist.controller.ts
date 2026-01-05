import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} from '../services/wishlist.service';

export const getWishlistController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const wishlist = await getWishlist(req.user.userId);
    res.json(wishlist);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const addToWishlistController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const item = await addToWishlist(req.user.userId, req.body.productId);
    res.status(201).json(item);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const removeFromWishlistController = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    await removeFromWishlist(req.user.userId, req.params.id);
    res.json({ message: 'Item removed from wishlist' });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};
