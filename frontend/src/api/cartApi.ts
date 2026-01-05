import axiosClient from './axiosClient';
import { CartItem } from '../types/global';

export const getCart = async (): Promise<CartItem[]> => {
  const response = await axiosClient.get('/cart');
  return response.data;
};

export const addToCart = async (productId: string, variantId?: string, quantity: number = 1): Promise<CartItem> => {
  const response = await axiosClient.post('/cart/items', {
    productId,
    variantId,
    quantity,
  });
  return response.data;
};

export const updateCartItem = async (id: string, quantity: number): Promise<CartItem | null> => {
  const response = await axiosClient.put(`/cart/items/${id}`, { quantity });
  return response.data;
};

export const removeFromCart = async (id: string): Promise<void> => {
  await axiosClient.delete(`/cart/items/${id}`);
};

export const clearCart = async (): Promise<void> => {
  await axiosClient.delete('/cart');
};
