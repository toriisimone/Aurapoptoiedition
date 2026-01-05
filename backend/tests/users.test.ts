import request from 'supertest';
import app from '../src/app';

describe('Users Routes', () => {
  describe('GET /api/users/me', () => {
    it('should require authentication', async () => {
      const response = await request(app).get('/api/users/me');

      expect(response.status).toBe(401);
    });
  });
});
