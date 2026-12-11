# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api/ecommerceApi.spec.ts >> Automation Exercise API Tests >> POST /api/searchProduct with search_product: top returns matching products
- Location: tests/api/ecommerceApi.spec.ts:26:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 400
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import testData from '../../test-data/users.json';
  3  | 
  4  | const API_BASE_URL = 'https://automationexercise.com/api';
  5  | 
  6  | test.describe('Automation Exercise API Tests', () => {
  7  |   test('GET /api/productsList returns 200 with product array', async ({
  8  |     page,
  9  |   }) => {
  10 |     const response = await page.request.fetch(`${API_BASE_URL}/productsList`, {
  11 |       method: 'GET',
  12 |       headers: {
  13 |         Accept: 'application/json',
  14 |       },
  15 |     });
  16 | 
  17 |     expect(response.ok()).toBeTruthy();
  18 |     expect(response.status()).toBe(200);
  19 | 
  20 |     const body = await response.json();
  21 |     expect(body.responseCode).toBe(200);
  22 |     expect(Array.isArray(body.products)).toBeTruthy();
  23 |     expect(body.products.length).toBeGreaterThan(0);
  24 |   });
  25 | 
  26 |   test('POST /api/searchProduct with search_product: top returns matching products', async ({
  27 |     page,
  28 |   }) => {
  29 |     const response = await page.request.fetch(`${API_BASE_URL}/searchProduct?search_product=top`, {
  30 |       method: 'POST',
  31 |       headers: {
  32 |         'Content-Type': 'application/json',
  33 |         Accept: 'application/json',
  34 |       },
  35 |       body: JSON.stringify({}),
  36 |     });
  37 | 
  38 |     // API returns 200 when search_product is in query string
  39 |     expect(response.ok()).toBeTruthy();
  40 |     expect(response.status()).toBe(200);
  41 | 
  42 |     const body = await response.json();
> 43 |     expect(body.responseCode).toBe(200);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  44 |     expect(Array.isArray(body.products)).toBeTruthy();
  45 |     expect(body.products.length).toBeGreaterThan(0);
  46 | 
  47 |     // Verify returned products contain the search term
  48 |     const hasMatchingProduct = body.products.some(
  49 |       (product: any) =>
  50 |         product.name?.toLowerCase().includes('top') ||
  51 |         product.product_name?.toLowerCase().includes('top')
  52 |     );
  53 |     expect(hasMatchingProduct).toBeTruthy();
  54 |   });
  55 | 
  56 |   test('POST /api/verifyLogin with invalid credentials returns error info', async ({
  57 |     page,
  58 |   }) => {
  59 |     const response = await page.request.fetch(`${API_BASE_URL}/verifyLogin`, {
  60 |       method: 'POST',
  61 |       headers: {
  62 |         'Content-Type': 'application/json',
  63 |         Accept: 'application/json',
  64 |       },
  65 |       body: JSON.stringify({
  66 |         email: testData.invalidUser.email,
  67 |         password: testData.invalidUser.password,
  68 |       }),
  69 |     });
  70 | 
  71 |     // API returns 200 with error info for invalid credentials
  72 |     expect(response.ok()).toBeTruthy();
  73 |     expect(response.status()).toBe(200);
  74 | 
  75 |     const body = await response.json();
  76 |     expect(body.responseCode).toBeGreaterThanOrEqual(400);
  77 |     expect(body.message).toBeDefined();
  78 |   });
  79 | });
  80 | 
```