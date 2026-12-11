import { test, expect, request } from '@playwright/test';
import testData from '../../test-data/users.json';

test.describe('API Users Tests', () => {
  let apiContext: any;

  test.beforeAll(async () => {
    apiContext = await request.newContext({
      baseURL: 'https://jsonplaceholder.typicode.com',
      extraHTTPHeaders: {
        Accept: 'application/json',
      },
    });
  });

  test.afterAll(async () => {
    await apiContext.dispose();
  });

  test('should fetch a list of users', async () => {
    const response = await apiContext.get('/users');
    expect(response.ok()).toBeTruthy();

    // Guard: ensure the response is actually JSON before parsing
    const contentType = response.headers()['content-type'] || '';
    expect(contentType).toContain('application/json');

    const users = await response.json();
    expect(Array.isArray(users)).toBeTruthy();
    expect(users.length).toBeGreaterThan(0);
  });

  test('should create a new user', async () => {
    const newUser = testData.newUser;
    const response = await apiContext.post('/users', {
      data: newUser,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    });
    expect(response.ok()).toBeTruthy();

    const contentType = response.headers()['content-type'] || '';
    expect(contentType).toContain('application/json');

    const body = await response.json();
    expect(body.name).toBe(newUser.name);
    expect(body.email).toBe(newUser.email);
  });
});
