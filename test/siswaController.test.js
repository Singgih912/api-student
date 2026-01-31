const request = require('supertest');
const app = require('../index');

describe('GET /siswa', () => {
  it('should return status 200', async () => {
    const res = await request(app).get('/siswa');
    expect(res.statusCode).toBe(200);
  });
});
