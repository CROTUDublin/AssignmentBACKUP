//Structure from testing lab, ideas from model
//Check page loads, show content, 404 for laptops that dont exist#t
import { test, expect } from '@jest/globals';

test('a laptop page loads and shows that laptop', async () => {
  const products = await (await fetch('http://localhost:3000/api/getProducts')).json();
  const laptop = products[0];

  const response = await fetch(`http://localhost:3000/products/${laptop.id}`);
  const html = await response.text();

  expect(response.status).toBe(200);
  expect(html).toMatch(laptop.model);
  expect(html).toMatch('Delete');
});

test('a laptop that does not exist gives a 404', async () => {
  const response = await fetch('http://localhost:3000/products/doesnotexist123');

  expect(response.status).toBe(404);
});