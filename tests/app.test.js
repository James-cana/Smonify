const request = require('supertest');
const app = require('../app');

describe('Smonify App', () => {
  describe('GET /', () => {
    it('should redirect to /login', async () => {
      const response = await request(app).get('/').expect(302);

      expect(response.headers.location).toBe('/login');
    });
  });

  describe('GET /login', () => {
    it('should return login page', async () => {
      const response = await request(app).get('/login').expect(200);

      expect(response.text).toContain('login');
    });
  });

  describe('404 Handler', () => {
    it('should return 404 for non-existent routes', async () => {
      const response = await request(app)
        .get('/non-existent-route')
        .expect(404);

      expect(response.text).toContain('Page Not Found');
    });
  });
});
