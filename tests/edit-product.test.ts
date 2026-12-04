import { test, expect } from '@jest/globals';

test('edit page loads with the laptop filled in', async () => {
  const products = await (await fetch('http://localhost:3000/api/getProducts')).json();
  const laptop = products[0];

  const response = await fetch(`http://localhost:3000/products/${laptop.id}/edit`);
  const html = await response.text();

  expect(response.status).toBe(200);
  expect(html).toMatch(laptop.model);
  expect(html).toMatch('Save changes');
});

test('editing a laptop that does not exist gives a 404', async () => {
  const response = await fetch('http://localhost:3000/products/doesnotexist123/edit');

  expect(response.status).toBe(404);
});