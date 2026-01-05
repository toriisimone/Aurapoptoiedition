import React from 'react';
import { Link } from 'react-router-dom';
import styles from './HeroCloud.module.css';

const HeroCloud: React.FC = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.title}>Cloud Luxury Beauty</h1>
        <p className={styles.subtitle}>
          Discover dreamy, ethereal beauty products that bring out your inner glow
        </p>
        <Link to="/products" className={styles.cta}>
          Shop Now
        </Link>
      </div>
      <div className={styles.clouds}></div>
    </section>
  );
};

export default HeroCloud;
