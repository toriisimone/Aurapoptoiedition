import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import { getCategories, getCategoryById } from '../api/categoriesApi';
import { getProducts } from '../api/productsApi';
import { Category, Product } from '../types/global';
import styles from './Categories.module.css';

const Categories: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [categories, setCategories] = useState<Category[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (id) {
          const [categoryData, productsData] = await Promise.all([
            getCategoryById(id),
            getProducts({ category: id }),
          ]);
          setCategory(categoryData);
          setProducts(productsData.products);
        } else {
          const categoriesData = await getCategories();
          setCategories(categoriesData);
        }
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return <Loader />;
  }

  if (id && category) {
    return (
      <div className={styles.categories}>
        <div className={styles.container}>
          <h1 className={styles.title}>{category.name}</h1>
          {category.description && (
            <p className={styles.description}>{category.description}</p>
          )}
          <div className={styles.productGrid}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.categories}>
      <div className={styles.container}>
        <h1 className={styles.title}>All Categories</h1>
        <div className={styles.categoryGrid}>
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
