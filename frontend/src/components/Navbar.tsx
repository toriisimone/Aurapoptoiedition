import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import styles from './Navbar.module.css';

const Navbar: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { getItemCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          CLOUD LUXURY
        </Link>

        <div className={styles.menu}>
          <Link to="/products" className={styles.link}>Products</Link>
          <Link to="/categories" className={styles.link}>Categories</Link>
          {isAuthenticated && (
            <>
              <Link to="/account" className={styles.link}>Account</Link>
              {user?.role === 'ADMIN' && (
                <Link to="/admin" className={styles.link}>Admin</Link>
              )}
            </>
          )}
        </div>

        <div className={styles.actions}>
          {isAuthenticated ? (
            <>
              <Link to="/cart" className={styles.cartLink}>
                Cart ({getItemCount()})
              </Link>
              <button onClick={handleLogout} className={styles.btn}>Logout</button>
            </>
          ) : (
            <Link to="/account?login=true" className={styles.btn}>Login</Link>
          )}
        </div>

        <button
          className={styles.mobileMenuBtn}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          <Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link>
          <Link to="/categories" onClick={() => setMenuOpen(false)}>Categories</Link>
          {isAuthenticated && (
            <>
              <Link to="/account" onClick={() => setMenuOpen(false)}>Account</Link>
              <Link to="/cart" onClick={() => setMenuOpen(false)}>Cart ({getItemCount()})</Link>
              {user?.role === 'ADMIN' && (
                <Link to="/admin" onClick={() => setMenuOpen(false)}>Admin</Link>
              )}
              <button onClick={handleLogout}>Logout</button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
