import React from 'react';
import { Coupon } from '../types/global';
import styles from './CouponCard.module.css';

interface CouponCardProps {
  coupon: Coupon;
  onApply?: (coupon: Coupon) => void;
}

const CouponCard: React.FC<CouponCardProps> = ({ coupon, onApply }) => {
  const formatDiscount = () => {
    if (coupon.type === 'PERCENTAGE') {
      return `${coupon.value}% OFF`;
    } else if (coupon.type === 'FIXED') {
      return `$${coupon.value} OFF`;
    } else {
      return 'BOGO';
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.content}>
        <div className={styles.code}>{coupon.code}</div>
        <div className={styles.discount}>{formatDiscount()}</div>
        {coupon.minPurchase && (
          <div className={styles.condition}>
            Min. purchase: ${coupon.minPurchase}
          </div>
        )}
        {coupon.expiresAt && (
          <div className={styles.expiry}>
            Expires: {new Date(coupon.expiresAt).toLocaleDateString()}
          </div>
        )}
      </div>
      {onApply && (
        <button onClick={() => onApply(coupon)} className={styles.applyBtn}>
          Apply
        </button>
      )}
    </div>
  );
};

export default CouponCard;
