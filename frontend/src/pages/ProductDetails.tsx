import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { Product } from '../types/global';
import Loader from '../components/Loader';
import styles from './ProductDetails.module.css';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      try {
        const data = await getProductById(id);
        setProduct(data);
        if (data.variants && data.variants.length > 0) {
          setSelectedVariant(data.variants[0].id);
        }
      } catch (error) {
        console.error('Failed to fetch product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      navigate('/account?login=true');
      return;
    }

    if (!product) return;

    setAdding(true);
    try {
      await addToCart(product.id, selectedVariant || undefined, quantity);
      alert('Added to cart!');
    } catch (error: any) {
      alert(error.message || 'Failed to add to cart');
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!product) {
    return <div className={styles.container}>Product not found</div>;
  }

  const currentVariant = product.variants?.find((v) => v.id === selectedVariant);
  const price = currentVariant?.price || product.price;
  const stock = currentVariant?.stock || product.stock;

  return (
    <div className={styles.productDetails}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.imageSection}>
            <img
              src={product.images[0] || '/placeholder.jpg'}
              alt={product.name}
              className={styles.image}
            />
          </div>

          <div className={styles.infoSection}>
            <h1 className={styles.name}>{product.name}</h1>
            <p className={styles.price}>${price.toFixed(2)}</p>
            {product.description && (
              <p className={styles.description}>{product.description}</p>
            )}

            {product.variants && product.variants.length > 0 && (
              <div className={styles.variants}>
                <label className={styles.label}>Select Variant:</label>
                <div className={styles.variantOptions}>
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant.id)}
                      className={`${styles.variantBtn} ${
                        selectedVariant === variant.id ? styles.active : ''
                      }`}
                    >
                      {variant.value}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className={styles.quantity}>
              <label className={styles.label}>Quantity:</label>
              <div className={styles.quantityControls}>
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className={styles.quantityBtn}
                >
                  -
                </button>
                <span className={styles.quantityValue}>{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(stock, q + 1))}
                  className={styles.quantityBtn}
                >
                  +
                </button>
              </div>
            </div>

            <div className={styles.stock}>
              {stock > 0 ? (
                <span className={styles.inStock}>In Stock ({stock} available)</span>
              ) : (
                <span className={styles.outOfStock}>Out of Stock</span>
              )}
            </div>

            <button
              onClick={handleAddToCart}
              disabled={adding || stock === 0}
              className={styles.addToCartBtn}
            >
              {adding ? 'Adding...' : stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
