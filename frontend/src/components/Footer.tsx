import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.section}>
          <h3 className={styles.title}>CLOUD LUXURY</h3>
          <p className={styles.description}>
            Your destination for luxury beauty products with a dreamy, cloud-inspired aesthetic.
          </p>
        </div>

        <div className={styles.section}>
          <h4 className={styles.heading}>Shop</h4>
          <Link to="/products">All Products</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/coupons">Coupons</Link>
        </div>

        <div className={styles.section}>
          <h4 className={styles.heading}>Account</h4>
          <Link to="/account">My Account</Link>
          <Link to="/cart">Shopping Cart</Link>
        </div>

        <div className={styles.section}>
          <h4 className={styles.heading}>Support</h4>
          <Link to="/contact">Contact Us</Link>
          <Link to="/shipping">Shipping Info</Link>
          <Link to="/returns">Returns</Link>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>&copy; 2024 Cloud Luxury Beauty. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
