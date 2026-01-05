import request from 'supertest';
import app from '../src/app';

describe('Categories Routes', () => {
  describe('GET /api/categories', () => {
    it('should get all categories', async () => {
      const response = await request(app).get('/api/categories');

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });
  });
});
