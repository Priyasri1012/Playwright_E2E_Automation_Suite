
import { test, expect } from '@playwright/test';
import testData from '../../test-data/users.json';

const API_BASE_URL = 'https://automationexercise.com/api';

test.describe('Automation Exercise API Tests', () => {

  test('GET /api/productsList returns 200 with product array', async ({
    request,
  }) => {
    const response = await request.get(`${API_BASE_URL}/productsList`);

    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();

    const body = await response.json();

    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);
  });

  test('POST /api/searchProduct returns matching products', async ({
    request,
  }) => {
    const response = await request.post(
      `${API_BASE_URL}/searchProduct`,
      {
        form: {
          search_product: 'top',
        },
      }
    );

    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();

    const body = await response.json();

    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);

    const hasMatchingProduct = body.products.some(
      (product: { name: string }) =>
        product.name.toLowerCase().includes('top')
    );

    expect(hasMatchingProduct).toBeTruthy();
  });

  test('POST /api/verifyLogin with invalid credentials returns error info', async ({
    request,
  }) => {
    const response = await request.post(
      `${API_BASE_URL}/verifyLogin`,
      {
        form: {
          email: testData.invalidUser.email,
          password: testData.invalidUser.password,
        },
      }
    );

    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();

    const body = await response.json();

    expect(body.responseCode).toBe(404);
    expect(body.message).toBe('User not found!');
  });

});
