import React from 'react';
import { Link } from 'react-router-dom';
import { Category } from '../types/global';
import styles from './CategoryCard.module.css';

interface CategoryCardProps {
  category: Category;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link to={`/categories/${category.id}`} className={styles.card}>
      <div className={styles.imageContainer}>
        {category.image ? (
          <img src={category.image} alt={category.name} className={styles.image} />
        ) : (
          <div className={styles.placeholder}></div>
        )}
      </div>
      <div className={styles.content}>
        <h3 className={styles.name}>{category.name}</h3>
        {category.description && (
          <p className={styles.description}>{category.description}</p>
        )}
      </div>
    </Link>
  );
};

export default CategoryCard;
