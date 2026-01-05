import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import axiosClient from '../api/axiosClient';
import Loader from '../components/Loader';
import styles from './AdminDashboard.module.css';

interface DashboardStats {
  stats: {
    totalUsers: number;
    totalProducts: number;
    totalOrders: number;
    totalRevenue: number;
  };
  recentOrders: any[];
  lowStockProducts: any[];
}

const AdminDashboard: React.FC = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'ADMIN') {
      navigate('/');
      return;
    }

    const fetchStats = async () => {
      try {
        const response = await axiosClient.get('/admin/stats');
        setStats(response.data);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [isAuthenticated, user, navigate]);

  if (loading) {
    return <Loader />;
  }

  if (!stats) {
    return <div className={styles.dashboard}>Failed to load dashboard</div>;
  }

  return (
    <div className={styles.dashboard}>
      <div className={styles.container}>
        <h1 className={styles.title}>Admin Dashboard</h1>

        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <h3 className={styles.statLabel}>Total Users</h3>
            <p className={styles.statValue}>{stats.stats.totalUsers}</p>
          </div>
          <div className={styles.statCard}>
            <h3 className={styles.statLabel}>Total Products</h3>
            <p className={styles.statValue}>{stats.stats.totalProducts}</p>
          </div>
          <div className={styles.statCard}>
            <h3 className={styles.statLabel}>Total Orders</h3>
            <p className={styles.statValue}>{stats.stats.totalOrders}</p>
          </div>
          <div className={styles.statCard}>
            <h3 className={styles.statLabel}>Total Revenue</h3>
            <p className={styles.statValue}>${stats.stats.totalRevenue.toFixed(2)}</p>
          </div>
        </div>

        <div className={styles.content}>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Recent Orders</h2>
            <div className={styles.table}>
              <div className={styles.tableHeader}>
                <div>Order ID</div>
                <div>Customer</div>
                <div>Total</div>
                <div>Status</div>
              </div>
              {stats.recentOrders.map((order) => (
                <div key={order.id} className={styles.tableRow}>
                  <div>#{order.id.slice(0, 8)}</div>
                  <div>{order.user?.email || 'N/A'}</div>
                  <div>${order.total.toFixed(2)}</div>
                  <div className={styles[order.status.toLowerCase()]}>{order.status}</div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Low Stock Products</h2>
            <div className={styles.table}>
              <div className={styles.tableHeader}>
                <div>Product</div>
                <div>Stock</div>
              </div>
              {stats.lowStockProducts.map((product) => (
                <div key={product.id} className={styles.tableRow}>
                  <div>{product.name}</div>
                  <div className={styles.lowStock}>{product.stock}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
