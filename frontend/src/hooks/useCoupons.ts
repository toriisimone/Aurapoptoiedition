import { useState, useEffect } from 'react';
import { Coupon } from '../types/global';
import { getCoupons, validateCoupon } from '../api/couponsApi';

export const useCoupons = (activeOnly: boolean = true) => {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCoupons = async () => {
      setLoading(true);
      try {
        const data = await getCoupons(activeOnly);
        setCoupons(data);
      } catch (error) {
        console.error('Failed to fetch coupons:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCoupons();
  }, [activeOnly]);

  const validate = async (code: string, cartTotal: number, categoryIds?: string[]) => {
    try {
      const result = await validateCoupon(code, cartTotal, categoryIds);
      return result;
    } catch (error: any) {
      throw new Error(error.response?.data?.error || 'Invalid coupon');
    }
  };

  return { coupons, loading, validate };
};
