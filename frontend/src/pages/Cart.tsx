import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import Loader from '../components/Loader';
import styles from './Cart.module.css';

const Cart: React.FC = () => {
  const { items, loading, updateQuantity, removeItem, getTotal } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <div className={styles.cart}>
        <div className={styles.container}>
          <p>Please login to view your cart.</p>
          <Link to="/account?login=true" className={styles.btn}>
            Login
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return <Loader />;
  }

  if (items.length === 0) {
    return (
      <div className={styles.cart}>
        <div className={styles.container}>
          <h1 className={styles.title}>Your Cart</h1>
          <p className={styles.empty}>Your cart is empty</p>
          <Link to="/products" className={styles.btn}>
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  const total = getTotal();

  return (
    <div className={styles.cart}>
      <div className={styles.container}>
        <h1 className={styles.title}>Your Cart</h1>

        <div className={styles.content}>
          <div className={styles.items}>
            {items.map((item) => {
              const price = item.variant?.price || item.product.price;
              return (
                <div key={item.id} className={styles.item}>
                  <img
                    src={item.product.images[0] || '/placeholder.jpg'}
                    alt={item.product.name}
                    className={styles.itemImage}
                  />
                  <div className={styles.itemInfo}>
                    <h3 className={styles.itemName}>{item.product.name}</h3>
                    {item.variant && (
                      <p className={styles.variant}>{item.variant.value}</p>
                    )}
                    <p className={styles.itemPrice}>${price.toFixed(2)}</p>
                  </div>
                  <div className={styles.itemControls}>
                    <div className={styles.quantity}>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className={styles.quantityBtn}
                      >
                        -
                      </button>
                      <span className={styles.quantityValue}>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className={styles.quantityBtn}
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className={styles.removeBtn}
                    >
                      Remove
                    </button>
                  </div>
                  <div className={styles.itemTotal}>
                    ${(price * item.quantity).toFixed(2)}
                  </div>
                </div>
              );
            })}
          </div>

          <div className={styles.summary}>
            <h2 className={styles.summaryTitle}>Order Summary</h2>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span>{total > 75 ? 'Free' : '$10.00'}</span>
            </div>
            <div className={styles.summaryTotal}>
              <span>Total</span>
              <span>${(total + (total > 75 ? 0 : 10)).toFixed(2)}</span>
            </div>
            <button
              onClick={() => navigate('/checkout')}
              className={styles.checkoutBtn}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
