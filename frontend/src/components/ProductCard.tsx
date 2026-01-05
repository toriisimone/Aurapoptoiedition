import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types/global';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [adding, setAdding] = React.useState(false);

  const handleQuickAdd = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      return;
    }

    setAdding(true);
    try {
      await addToCart(product.id);
    } catch (error: any) {
      alert(error.message || 'Failed to add to cart');
    } finally {
      setAdding(false);
    }
  };

  const mainImage = product.images[0] || '/placeholder.jpg';
  const price = product.variants?.[0]?.price || product.price;

  return (
    <div className={styles.card}>
      <Link to={`/products/${product.id}`} className={styles.imageLink}>
        <img src={mainImage} alt={product.name} className={styles.image} />
        {product.featured && <span className={styles.badge}>Featured</span>}
      </Link>
      <div className={styles.content}>
        <Link to={`/products/${product.id}`}>
          <h3 className={styles.name}>{product.name}</h3>
        </Link>
        <p className={styles.price}>${price.toFixed(2)}</p>
        <button
          onClick={handleQuickAdd}
          disabled={adding || product.stock === 0}
          className={styles.quickAdd}
        >
          {adding ? 'Adding...' : product.stock === 0 ? 'Out of Stock' : 'Quick Add'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
