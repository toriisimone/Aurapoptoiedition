import request from 'supertest';
import app from '../src/app';

describe('Products Routes', () => {
  describe('GET /api/products', () => {
    it('should get all products', async () => {
      const response = await request(app).get('/api/products');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('products');
      expect(response.body).toHaveProperty('pagination');
    });

    it('should filter products by category', async () => {
      const response = await request(app).get(
        '/api/products?category=test-category-id'
      );

      expect(response.status).toBe(200);
    });
  });

  describe('GET /api/products/:id', () => {
    it('should return 404 for non-existent product', async () => {
      const response = await request(app).get(
        '/api/products/non-existent-id'
      );

      expect(response.status).toBe(404);
    });
  });
});
