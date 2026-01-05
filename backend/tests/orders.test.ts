import request from 'supertest';
import app from '../src/app';

describe('Orders Routes', () => {
  describe('GET /api/orders', () => {
    it('should require authentication', async () => {
      const response = await request(app).get('/api/orders');

      expect(response.status).toBe(401);
    });
  });
});
