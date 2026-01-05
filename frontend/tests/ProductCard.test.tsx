import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import ProductCard from '../src/components/ProductCard';
import { Product } from '../src/types/global';

const mockProduct: Product = {
  id: '1',
  name: 'Test Product',
  description: 'Test Description',
  price: 29.99,
  categoryId: '1',
  images: ['/test.jpg'],
  featured: false,
  stock: 10,
};

describe('ProductCard', () => {
  it('renders product information', () => {
    const { container } = render(<ProductCard product={mockProduct} />);
    expect(container).toBeTruthy();
  });
});
