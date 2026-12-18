import { test, expect } from '@playwright/test';
import { apiAdmin } from '../../data/users';

test.describe('Auth API', () => {
  test('returns a token for valid credentials', async ({ request }) => {
    const response = await request.post('/auth', { data: apiAdmin });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.token).toEqual(expect.any(String));
  });

  test('rejects invalid credentials', async ({ request }) => {
    const response = await request.post('/auth', {
      data: { username: 'admin', password: 'wrong-password' },
    });

    // This API answers 200 with a reason instead of 401
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual({ reason: 'Bad credentials' });
  });
});
