import axiosClient from './axiosClient';
import { WishlistItem } from '../types/global';

export const getWishlist = async (): Promise<WishlistItem[]> => {
  const response = await axiosClient.get('/wishlist');
  return response.data;
};

export const addToWishlist = async (productId: string): Promise<WishlistItem> => {
  const response = await axiosClient.post('/wishlist/items', { productId });
  return response.data;
};

export const removeFromWishlist = async (id: string): Promise<void> => {
  await axiosClient.delete(`/wishlist/items/${id}`);
};
