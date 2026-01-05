import axiosClient from './axiosClient';
import { Order } from '../types/global';

export interface OrdersResponse {
  orders: Order[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface CreateOrderData {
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

export const getOrders = async (filters?: { status?: string; page?: number; limit?: number }): Promise<OrdersResponse> => {
  const params = new URLSearchParams();
  if (filters) {
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, String(value));
      }
    });
  }
  const response = await axiosClient.get(`/orders?${params.toString()}`);
  return response.data;
};

export const getOrderById = async (id: string): Promise<Order> => {
  const response = await axiosClient.get(`/orders/${id}`);
  return response.data;
};

export const createOrder = async (data: CreateOrderData): Promise<Order> => {
  const response = await axiosClient.post('/orders', data);
  return response.data;
};

export const updateOrderStatus = async (id: string, status: string): Promise<Order> => {
  const response = await axiosClient.put(`/orders/${id}/status`, { status });
  return response.data;
};
