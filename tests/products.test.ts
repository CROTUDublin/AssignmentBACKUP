//Structure from testing lab, ideas from model
//heck the page loads and shows key content
import { test, expect } from '@jest/globals';

test('products page loads and lists all three brands', async () => {
  const response = await fetch('http://localhost:3000/products');
  const html = await response.text();

  expect(response.status).toBe(200);
  expect(html).toMatch('laptops in stock');
  expect(html).toMatch('Dell');
  expect(html).toMatch('Lenovo');
  expect(html).toMatch('Acer');
});