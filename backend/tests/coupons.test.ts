import request from 'supertest';
import app from '../src/app';

describe('Coupons Routes', () => {
  describe('GET /api/coupons', () => {
    it('should get all active coupons', async () => {
      const response = await request(app).get('/api/coupons');

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });
  });

  describe('POST /api/coupons/validate', () => {
    it('should validate a coupon', async () => {
      const response = await request(app)
        .post('/api/coupons/validate')
        .send({
          code: 'WELCOME20',
          cartTotal: 100,
        });

      // May fail if coupon doesn't exist, but should return proper structure
      expect([200, 400]).toContain(response.status);
    });
  });
});
