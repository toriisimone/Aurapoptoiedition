import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import CouponCard from '../components/CouponCard';
import Loader from '../components/Loader';
import { useCoupons } from '../hooks/useCoupons';
import styles from './Coupons.module.css';

const Coupons: React.FC = () => {
  const { user } = useAuth();
  const { coupons, loading } = useCoupons(true);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className={styles.coupons}>
      <div className={styles.container}>
        <h1 className={styles.title}>Available Coupons</h1>
        {coupons.length === 0 ? (
          <p className={styles.empty}>No active coupons available</p>
        ) : (
          <div className={styles.couponGrid}>
            {coupons.map((coupon) => (
              <CouponCard key={coupon.id} coupon={coupon} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Coupons;
