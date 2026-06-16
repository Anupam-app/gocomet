import { test, expect } from '../../framework/fixtures/fixtures.js';

/**
 * Hand-written API tests demonstrating the reusable ApiClient directly.
 * The data-driven counterpart lives in data-driven.spec.ts.
 */
test.describe('Reqres Users API', () => {
  test('GET /api/users/2 returns the expected user', async ({ apiClient }) => {
    const res = await apiClient.get('/api/users/2');
    expect(res.status()).toBe(200);

    const body = await res.json();
    expect(body.data.id).toBe(2);
    expect(body.data).toHaveProperty('email');
  });

  test('POST /api/users creates a resource', async ({ apiClient }) => {
    const res = await apiClient.post('/api/users', { name: 'morpheus', job: 'leader' });
    expect(res.status()).toBe(201);

    const body = await res.json();
    expect(body).toMatchObject({ name: 'morpheus', job: 'leader' });
    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('createdAt');
  });

  test('GET unknown user returns 404', async ({ apiClient }) => {
    const res = await apiClient.get('/api/users/23');
    expect(res.status()).toBe(404);
  });
});
