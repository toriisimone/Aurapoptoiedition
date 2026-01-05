import axiosClient from './axiosClient';
import { Coupon } from '../types/global';

export const getCoupons = async (activeOnly: boolean = true): Promise<Coupon[]> => {
  const response = await axiosClient.get(`/coupons?activeOnly=${activeOnly}`);
  return response.data;
};

export const getCouponById = async (id: string): Promise<Coupon> => {
  const response = await axiosClient.get(`/coupons/${id}`);
  return response.data;
};

export const validateCoupon = async (code: string, cartTotal: number, categoryIds?: string[]): Promise<{ valid: boolean; discount: number; coupon: Coupon }> => {
  const response = await axiosClient.post('/coupons/validate', {
    code,
    cartTotal,
    categoryIds,
  });
  return response.data;
};

export const createCoupon = async (data: Partial<Coupon>): Promise<Coupon> => {
  const response = await axiosClient.post('/coupons', data);
  return response.data;
};

export const updateCoupon = async (id: string, data: Partial<Coupon>): Promise<Coupon> => {
  const response = await axiosClient.put(`/coupons/${id}`, data);
  return response.data;
};

export const deleteCoupon = async (id: string): Promise<void> => {
  await axiosClient.delete(`/coupons/${id}`);
};
